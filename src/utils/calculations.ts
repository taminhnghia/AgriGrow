export const SQM_UNITS = [
  { id: 'ha', label: 'Hecta (ha)', toSqm: 10000 },
  { id: 'm2', label: 'Mét vuông (m²)', toSqm: 1 },
  { id: 'cong_nam_1000', label: 'Công tầm nhỏ (1.000 m²)', toSqm: 1000 },
  { id: 'cong_nam_1296', label: 'Công tầm lớn (1.296 m²)', toSqm: 1296 },
  { id: 'sao_bac', label: 'Sào Bắc Bộ (360 m²)', toSqm: 360 },
  { id: 'sao_trung', label: 'Sào Trung Bộ (500 m²)', toSqm: 500 },
  { id: 'custom', label: 'Tự cấu hình (m²/đơn vị)', toSqm: 1000 },
] as const;

export type AreaUnitId = (typeof SQM_UNITS)[number]['id'];

export function calculateFertilizerNeeds(params: {
  areaValue: number;
  unitId: AreaUnitId;
  customUnitSqm?: number;
  rateKgPerHa: number;
  bagWeightKg: number;
  pricePerBagVnd: number;
}) {
  const unit = SQM_UNITS.find((u) => u.id === params.unitId);
  const sqmPerUnit =
    params.unitId === 'custom'
      ? Math.max(1, params.customUnitSqm || 1000)
      : unit?.toSqm || 10000;

  const safeArea = Math.max(0, params.areaValue);
  const safeRate = Math.max(0, params.rateKgPerHa);
  const safeBagKg = Math.max(0.1, params.bagWeightKg);
  const safePrice = Math.max(0, params.pricePerBagVnd);

  const totalSqm = safeArea * sqmPerUnit;
  const totalHa = totalSqm / 10000;
  const totalKg = totalHa * safeRate;
  const exactBags = totalKg / safeBagKg;
  const recommendedBags = Math.ceil(exactBags);
  const estimatedCostVnd = recommendedBags * safePrice;

  return {
    totalSqm: Math.round(totalSqm * 100) / 100,
    totalHa: Math.round(totalHa * 10000) / 10000,
    totalKg: Math.round(totalKg * 100) / 100,
    exactBags: Math.round(exactBags * 100) / 100,
    recommendedBags,
    estimatedCostVnd: Math.round(estimatedCostVnd),
  };
}

export function calculateNPKNutrients(params: {
  weightKg: number;
  nPct: number;
  pPct: number;
  kPct: number;
}) {
  const w = Math.max(0, params.weightKg);
  const n = (w * Math.max(0, params.nPct)) / 100;
  const p2o5 = (w * Math.max(0, params.pPct)) / 100;
  const k2o = (w * Math.max(0, params.kPct)) / 100;
  return {
    nKg: Math.round(n * 100) / 100,
    p2o5Kg: Math.round(p2o5 * 100) / 100,
    k2oKg: Math.round(k2o * 100) / 100,
    totalPureKg: Math.round((n + p2o5 + k2o) * 100) / 100,
  };
}

export function calculateFarmEconomics(params: {
  areaHa: number;
  fertilizerCost: number;
  laborCost: number;
  irrigationCost: number;
  materialCost: number;
  otherCost: number;
  expectedYieldKgPerHa: number;
  expectedPricePerKg: number;
}) {
  const area = Math.max(0.01, params.areaHa);
  const totalCost =
    Math.max(0, params.fertilizerCost) +
    Math.max(0, params.laborCost) +
    Math.max(0, params.irrigationCost) +
    Math.max(0, params.materialCost) +
    Math.max(0, params.otherCost);
  const totalYieldKg = area * Math.max(0, params.expectedYieldKgPerHa);
  const revenue = totalYieldKg * Math.max(0, params.expectedPricePerKg);
  const profit = revenue - totalCost;
  const costPerHa = totalCost / area;
  const roiPct = totalCost > 0 ? (profit / totalCost) * 100 : 0;

  return {
    totalCost: Math.round(totalCost),
    totalYieldKg: Math.round(totalYieldKg),
    revenue: Math.round(revenue),
    profit: Math.round(profit),
    costPerHa: Math.round(costPerHa),
    roiPct: Math.round(roiPct * 10) / 10,
  };
}

export function interpretSoilMetrics(params: {
  ph: number;
  organicMatterPct: number;
}) {
  let phLevel: string;
  let phGuidance: string;
  if (params.ph < 5.0) {
    phLevel = 'Chua mạnh (pH < 5.0)';
    phGuidance =
      'Đất có độ chua cao, dễ làm giảm hiệu quả hấp thu lân và cố định dinh dưỡng. Nên trao đổi chuyên gia về kế hoạch nâng pH và kiểm tra nhôm di động.';
  } else if (params.ph < 5.8) {
    phLevel = 'Hơi chua (5.0 – 5.7)';
    phGuidance =
      'Phù hợp với một số cây như cà phê, chè; tuy nhiên với sầu riêng, rau màu hoặc lúa cần theo dõi pH định kỳ và bổ sung hữu cơ.';
  } else if (params.ph <= 6.8) {
    phLevel = 'Trung tính lý tưởng (5.8 – 6.8)';
    phGuidance =
      'Khoảng pH thuận lợi cho phần lớn cây trồng hấp thu đa, trung và vi lượng hiệu quả.';
  } else {
    phLevel = 'Hơi kiềm đến kiềm (pH > 6.8)';
    phGuidance =
      'Ở pH cao, một số vi lượng như sắt, kẽm, mangan có thể giảm độ hòa tan. Nên kiểm tra mẫu đất kỹ hơn trước khi điều chỉnh dinh dưỡng.';
  }

  let omLevel: string;
  let omGuidance: string;
  if (params.organicMatterPct < 2.0) {
    omLevel = 'Hữu cơ thấp (< 2.0%)';
    omGuidance =
      'Đất nghèo mùn, khả năng giữ ẩm và giữ phân kém. Khuyến nghị thảo luận kế hoạch cải tạo đất bằng phân hữu cơ và che phủ gốc.';
  } else if (params.organicMatterPct < 4.0) {
    omLevel = 'Hữu cơ trung bình (2.0% – 3.9%)';
    omGuidance =
      'Cần duy trì bổ sung hữu cơ định kỳ theo chu kỳ canh tác để bảo vệ hệ vi sinh vật đất.';
  } else {
    omLevel = 'Hữu cơ khá tốt (≥ 4.0%)';
    omGuidance =
      'Nền đất giàu chất hữu cơ. Nên tiếp tục cân đối phân bón khoáng và luân canh hợp lý.';
  }

  return { phLevel, phGuidance, omLevel, omGuidance };
}

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + ' ₫';
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value);
}

export function exportToCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (cell: string | number) => {
    const str = String(cell ?? '').replace(/"/g, '""');
    // Guard against spreadsheet formula injection
    const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
    return `"${safe}"`;
  };
  const csvContent =
    '\uFEFF' +
    [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join(
      '\r\n',
    );
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
