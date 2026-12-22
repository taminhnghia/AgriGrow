import React, { useEffect, useMemo, useState } from 'react';
import { MessageSquare, Send, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { I18N } from '../../utils/i18n';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  source?: 'gemini-server' | 'faq-local';
}

export const AgriAssistantWidget: React.FC = () => {
  const { branding, faqs, products, crops, serverAIEnabled, locale } = useStore();
  const t = I18N[locale];
  const isEn = locale === 'en';
  const greetingText = t.assistantGreeting.replace('{brand}', branding.brandName);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: greetingText,
      source: 'faq-local',
    },
  ]);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].role === 'assistant'
        ? [{ ...prev[0], content: greetingText }]
        : prev,
    );
  }, [greetingText]);

  const catalogSummary = useMemo(() => {
    const prods = products
      .slice(0, 18)
      .map((p) => `- ${p.sku}: ${p.name}, NPK ${p.npk.n}-${p.npk.p}-${p.npk.k}, hữu cơ ${p.organicContent}%, dạng ${p.form}, cây: ${p.suitableCrops.join(', ')}`)
      .join('\n');
    const cropNames = crops.map((c) => c.name).join(', ');
    return `Danh sách sản phẩm mẫu (DEMO):\n${prods}\nCây trồng hỗ trợ: ${cropNames}`;
  }, [products, crops]);

  if (!branding.featureFlags.aiAssistant) return null;

  const findLocalAnswer = (query: string): string => {
    const q = query.toLowerCase();
    const matchedFaq = faqs.find((f) => f.keywords.some((kw) => q.includes(kw)));
    const matchedProduct = products.find(
      (p) => q.includes(p.sku.toLowerCase()) || q.includes(p.name.toLowerCase().slice(0, 14)),
    );
    const matchedCrop = crops.find((c) => q.includes(c.name.toLowerCase()));

    if (matchedProduct) {
      return isEn
        ? `Sample product info (DEMO): ${matchedProduct.name} (${matchedProduct.sku}). NPK ${matchedProduct.npk.n}-${matchedProduct.npk.p}-${matchedProduct.npk.k}, organic ${matchedProduct.organicContent}%, form ${matchedProduct.form}. Suitable crops: ${matchedProduct.suitableCrops.join(', ')}. Note: ${matchedProduct.dosageNote}`
        : `Thông tin sản phẩm mẫu (DEMO): ${matchedProduct.name} (${matchedProduct.sku}). Hàm lượng NPK ${matchedProduct.npk.n}-${matchedProduct.npk.p}-${matchedProduct.npk.k}, hữu cơ ${matchedProduct.organicContent}%, dạng ${matchedProduct.form}. Phù hợp: ${matchedProduct.suitableCrops.join(', ')}. Lưu ý: ${matchedProduct.dosageNote}`;
    }
    if (matchedCrop) {
      return isEn
        ? `Reference nutrition solution for ${matchedCrop.name} (DEMO): ${matchedCrop.summary} Open Crops → ${matchedCrop.name} to view all 4 growth stages and request agronomy support.`
        : `Giải pháp tham khảo cho cây ${matchedCrop.name} (DEMO): ${matchedCrop.summary} Bạn có thể mở trang Cây trồng → ${matchedCrop.name} để xem 4 giai đoạn dinh dưỡng chi tiết và gửi yêu cầu tư vấn kỹ thuật.`;
    }
    if (matchedFaq) {
      return matchedFaq.answer;
    }
    return isEn
      ? 'No exact match found in our local FAQ library. Try asking with a crop name (e.g., sầu riêng, cà phê, lúa), product SKU, dealer registration, or open the Contact page for direct engineering support.'
      : 'Tôi chưa tìm thấy mục phù hợp chính xác trong thư viện FAQ nội bộ. Bạn có thể hỏi rõ tên cây trồng (ví dụ: sầu riêng, cà phê, lúa), mã SKU sản phẩm, cách đăng ký đại lý hoặc mở trang Liên hệ để chuyên gia hỗ trợ.';
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const nextUserMsg: ChatMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, nextUserMsg]);
    setInput('');
    setLoading(true);

    if (serverAIEnabled) {
      try {
        const res = await fetch('/api/ai/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: isEn ? `[Please reply in English] ${text}` : text,
            history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
            catalogContext: catalogSummary,
            brandName: branding.brandName,
          }),
        });
        const data = await res.json();
        if (res.ok && data.reply) {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: data.reply, source: 'gemini-server' },
          ]);
          setLoading(false);
          return;
        }
      } catch {
        // Fall through to local FAQ fallback explicitly labeled
      }
    }

    const fallbackReply = findLocalAnswer(text);
    setMessages((prev) => [
      ...prev,
      { role: 'assistant', content: fallbackReply, source: 'faq-local' },
    ]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-16 right-4 z-50 md:bottom-6 md:right-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#174D35] px-4 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#103A27]"
          aria-label={t.assistantLabel}
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">{t.assistantLabel}</span>
        </button>
      ) : (
        <div className="flex h-[460px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#DDE2D3] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#174D35] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">{t.assistantTitle} {branding.brandName}</p>
              <p className="text-[11px] text-white/80">
                {serverAIEnabled ? t.assistantSubtitleOnline : t.assistantSubtitleLocal}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
              aria-label={isEn ? 'Minimize assistant' : 'Thu gọn trợ lý'}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F8F2] p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#174D35] text-white'
                      : 'border border-[#DDE2D3] bg-white text-[#17251D]'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'assistant' && m.source && (
                  <span className="mt-1 px-1 text-[11px] text-[#68776D]">
                    {m.source === 'gemini-server' ? t.assistantSourceAi : t.assistantSourceLocal}
                  </span>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[#68776D]">{t.assistantThinking}</div>
            )}
          </div>

          <div className="border-t border-[#DDE2D3] bg-white px-3 pb-2 pt-2">
            <div className="mb-2 flex items-center justify-between text-[11px] text-[#68776D]">
              <span>{t.assistantNeedEngineer}</span>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-medium text-[#174D35] hover:underline"
              >
                {t.assistantContactLink} <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.assistantPlaceholder}
                className="min-h-[40px] flex-1 rounded-lg border border-[#DDE2D3] px-3 text-sm text-[#17251D] focus:border-[#174D35] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#174D35] text-white transition-colors hover:bg-[#103A27] disabled:opacity-40"
                aria-label={isEn ? 'Send message' : 'Gửi câu hỏi'}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
