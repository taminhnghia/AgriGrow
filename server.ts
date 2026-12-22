import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Initialize Gemini SDK lazily only when key is present
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim().length < 10) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

// Simple in-memory rate limiter for AI endpoints
const rateBucket = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'anon';
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + 60_000 });
    next();
    return;
  }
  if (entry.count >= 25) {
    res.status(429).json({
      error: 'Bạn gửi yêu cầu quá nhanh. Vui lòng chờ một phút trước khi thử lại.',
      code: 'RATE_LIMITED',
    });
    return;
  }
  entry.count += 1;
  next();
}

const assistantRequestSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(2000),
      }),
    )
    .max(12)
    .optional(),
  catalogContext: z.string().max(12000).optional(),
  brandName: z.string().max(120).optional(),
});

const doctorRequestSchema = z.object({
  crop: z.string().trim().min(1).max(120),
  symptoms: z.string().trim().min(5).max(2000),
  soilType: z.string().max(200).optional(),
  weatherContext: z.string().max(300).optional(),
  careHistory: z.string().max(600).optional(),
  imageBase64: z.string().max(7_000_000).optional(),
  imageMimeType: z
    .enum(['image/jpeg', 'image/png', 'image/webp'])
    .optional(),
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '10mb' }));

  // Basic hardening headers (iframe compatible for AI Studio preview)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Health & capability status endpoint (never exposes secrets)
  app.get('/api/health', (_req, res) => {
    const aiAvailable = getGeminiClient() !== null;
    res.json({
      status: 'ok',
      mode: process.env.VITE_APP_MODE === 'production' ? 'production' : 'demo',
      capabilities: {
        geminiAI: aiAvailable,
        supabaseConfigured: Boolean(
          process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY,
        ),
        weatherApiConfigured: Boolean(process.env.WEATHER_API_KEY),
      },
      timestamp: new Date().toISOString(),
    });
  });

  // Server-side AI Assistant endpoint
  app.post('/api/ai/assistant', checkRateLimit, async (req, res) => {
    const parsed = assistantRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Nội dung câu hỏi không hợp lệ.',
        details: parsed.error.flatten(),
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI API chưa được cấu hình trên máy chủ. Đang chuyển sang chế độ tra cứu FAQ và thư viện nội bộ.',
        code: 'AI_NOT_CONFIGURED',
      });
      return;
    }

    const { message, history = [], catalogContext = '', brandName = 'AGRI GROW' } =
      parsed.data;

    const systemInstruction = `Bạn là trợ lý kỹ thuật nông nghiệp của ${brandName} tại Việt Nam.
Quy tắc bắt buộc:
1. Trả lời bằng tiếng Việt rõ ràng, dễ đọc, phù hợp cả nhà nông lớn tuổi lẫn đại lý B2B.
2. Chỉ tư vấn dựa trên thông tin sản phẩm/giải pháp đã cung cấp trong ngữ cảnh nội bộ hoặc kiến thức nông học phổ quát an toàn.
3. KHÔNG tự bịa đặt liều lượng bón phân chưa được phê duyệt, không bịa chứng nhận, không khẳng định kết quả năng suất chưa xác minh.
4. Khi câu hỏi liên quan đến bệnh cây, sâu hại nghiêm trọng hoặc liều lượng cụ thể theo vườn, luôn khuyến nghị trao đổi thêm với chuyên gia kỹ thuật tại hiện trường.
5. Nếu thông tin thuộc dữ liệu mẫu DEMO, hãy nhắc ngắn gọn khi thích hợp.
Ngữ cảnh nội bộ được phép tham chiếu:
${catalogContext}`;

    try {
      const promptInput = [
        ...history.map((h) => ({
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: `${h.role === 'user' ? 'Người dùng' : 'Trợ lý'}: ${h.content}` }],
        })),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: message }],
        },
      ];

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: history.length > 0 ? promptInput : message,
        system_instruction: systemInstruction,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Mô hình AI không trả về nội dung phản hồi.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }

      res.json({
        reply,
        source: 'gemini-server',
      });
    } catch (err: unknown) {
      const messageText = err instanceof Error ? err.message : 'Lỗi kết nối Gemini API';
      console.error('[AGRI GROW /api/ai/assistant]', messageText);
      res.status(502).json({
        error: 'Không thể kết nối dịch vụ AI lúc này. Bạn có thể chuyển sang tra cứu FAQ nội bộ.',
        code: 'AI_UPSTREAM_ERROR',
      });
    }
  });

  // Server-side Agri AI Doctor endpoint (supports image + symptoms)
  app.post('/api/ai/doctor', checkRateLimit, async (req, res) => {
    const parsed = doctorRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Vui lòng nhập đầy đủ loại cây trồng và mô tả triệu chứng (tối thiểu 5 ký tự).',
        details: parsed.error.flatten(),
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Agri AI Doctor (Gemini) chưa được cấu hình khóa API trên máy chủ.',
        code: 'AI_NOT_CONFIGURED',
      });
      return;
    }

    const { crop, symptoms, soilType, weatherContext, careHistory, imageBase64, imageMimeType } =
      parsed.data;

    const systemInstruction = `Bạn là chuyên gia phân tích sơ bộ triệu chứng cây trồng cho nhà nông Việt Nam.
QUY TẮC AN TOÀN BẮT BUỘC:
- TUYỆT ĐỐI KHÔNG khẳng định chẩn đoán chắc chắn chỉ dựa trên hình ảnh hoặc mô tả ngắn.
- Luôn trình bày theo cấu trúc 4 mục ngắn gọn, dễ hiểu:
  1. Các nhóm nguyên nhân có thể xảy ra (dinh dưỡng, sinh lý, đất/pH/nước, hoặc áp lực sâu bệnh cần kiểm tra).
  2. Các dấu hiệu cần kiểm tra bổ sung tại vườn (mặt dưới lá, cổ rễ, pH đất, độ ẩm, lịch bón).
  3. Khuyến nghị tạm thời an toàn (không kê thuốc BVTV cấm hoặc liều phân chưa xác minh).
  4. Lưu ý chuyển yêu cầu cho kỹ sư nông học địa phương.
- Trả lời bằng tiếng Việt súc tích, thực tế.`;

    const promptText = `Cây trồng: ${crop}
Triệu chứng quan sát: ${symptoms}
Thông tin đất: ${soilType || 'Chưa cung cấp'}
Thời tiết gần đây: ${weatherContext || 'Chưa cung cấp'}
Lịch sử chăm sóc/bón phân: ${careHistory || 'Chưa cung cấp'}`;

    try {
      const inputContent = imageBase64 && imageMimeType
        ? [
            {
              type: 'image' as const,
              mime_type: imageMimeType,
              data: imageBase64.replace(/^data:image\/\w+;base64,/, ''),
            },
            { type: 'text' as const, text: promptText },
          ]
        : promptText;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputContent,
        system_instruction: systemInstruction,
        store: false,
      });

      const analysis = interaction.output_text?.trim();
      if (!analysis) {
        res.status(502).json({
          error: 'Không nhận được kết quả phân tích từ dịch vụ AI.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }

      res.json({
        analysis,
        disclaimer:
          'Lưu ý: Kết quả trên chỉ mang tính tham khảo sơ bộ, không thay thế chẩn đoán thực địa hoặc kết quả xét nghiệm đất/mẫu lá.',
        source: 'gemini-server',
      });
    } catch (err: unknown) {
      const messageText = err instanceof Error ? err.message : 'Lỗi kết nối Gemini API';
      console.error('[AGRI GROW /api/ai/doctor]', messageText);
      res.status(502).json({
        error: 'Dịch vụ phân tích AI đang gặp sự cố. Bạn vẫn có thể gửi phiếu yêu cầu trực tiếp cho chuyên gia kỹ thuật.',
        code: 'AI_UPSTREAM_ERROR',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        etag: true,
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`) || filePath.includes(`${path.sep}images${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AGRI GROW] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[AGRI GROW] Fatal server boot error:', err);
  process.exit(1);
});
