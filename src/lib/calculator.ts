export type ElectricityType = "residential" | "business" | "industrial" | "ev_charging";
export type PhaseType = "single" | "three";

export type CalculatorParams = {
  residentialSunHours: number;
  businessSunHours: number;
  industrialSunHours?: number;
  residentialSavingsPrice: number;
  powerSafetyFactor: number;
  panelWattage: number;
  areaFactor: number;
  baseCostPerKwp: number;
  industrialBaseCostPerKwp?: number;
  batteryCostPerKwp: number;
  batteryUnitCostPer5Kwh: number;
  batteryEfficiency: number;
  batteryCapacityFactor: number;
  batteryCalcSunHours: number;
  singlePhaseWarningKwp: number;
  vatRate?: number;
  residentialTiers: { maxKwh: number; price: number }[];
  businessNormalPrice: number;
  businessLowPrice: number;
  businessPeakPrice: number;
  industrialNormalPrice?: number;
  industrialLowPrice?: number;
  industrialPeakPrice?: number;
  evNormalPrice?: number;
  evLowPrice?: number;
  evPeakPrice?: number;
};

export type EstimateInput = {
  monthlyBill: number;
  daytimeRatio: number;
  electricityType: ElectricityType;
  phase: PhaseType;
  batteryKwh: number;
  annualEscalationRate?: number;
};

export type YearlyProjectionRow = {
  year: number;
  annualSavings: number;
  cumulativeSavings: number;
  netProfit: number;
};

export type CostBreakdown = {
  pvSystemCost: number; // Tấm pin + khung giàn + vật tư AC/DC + Inverter hòa lưới + thi công trọn gói
  hybridUpgradeCost: number; // Phụ phí nâng cấp Inverter Hybrid + tủ chuyển mạch ATS chống mất điện
  batteryStorageCost: number; // Pin lưu trữ Lithium theo dung lượng (kWh) + cáp BMS + lắp đặt
  totalInvestment: number;
  unitCostPerKwp: number;
};

export type PlanResult = {
  batteryKwh: number;
  storageCapacity: number;
  autonomyPct: number;
  suggestedKwp: number;
  areaM2: number;
  monthlySavings: number | null;
  investmentCost: number | null;
  costBreakdown: CostBreakdown;
  paybackYears: number | null;
  phaseNote: string;
  selected: boolean;
};

export type EstimateResult = {
  monthlyKwh: number | null;
  suggestedKwp: number | null;
  areaM2: number | null;
  selectedBatteryKwh: number;
  autonomyPct: number | null;
  monthlySavings: number | null;
  yearlySavings: number | null;
  lifetime30Savings: number | null;
  investmentCost: number | null;
  costBreakdown: CostBreakdown | null;
  paybackYears: number | null;
  paybackYearsEscalated: number | null;
  co2TonsPerYear: number | null;
  yearlyProjection: YearlyProjectionRow[];
  phaseNote: string;
  plans: PlanResult[];
  error?: string;
};

export const BATTERY_OPTIONS = [0, 5, 10, 15, 20, 30, 45, 60] as const;

export type InvestmentGoal = "max_savings" | "fast_payback" | "with_battery";

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

/** Tính tiền điện sinh hoạt (đã gồm VAT 8%) từ sản lượng kWh theo biểu giá 5 bậc QĐ 2892/QĐ-BCT */
export function residentialBillFromKwh(
  kwh: number,
  tiers: { maxKwh: number; price: number }[],
  vatRate = 0.08,
): number {
  let remaining = Math.max(0, kwh);
  let subtotal = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (remaining <= 0) break;
    const { maxKwh, price } = tiers[i];
    const used = i < tiers.length - 1 ? Math.min(remaining, maxKwh) : remaining;
    subtotal += used * price;
    remaining -= used;
  }
  return subtotal * (1 + vatRate);
}

/** Suy ngược tổng kWh/tháng từ hóa đơn tiền điện sinh hoạt (đã gồm VAT 8%) */
export function residentialKwhFromBill(
  billWithVat: number,
  tiers: { maxKwh: number; price: number }[],
  vatRate = 0.08,
): number {
  let remaining = Math.max(0, billWithVat / (1 + vatRate));
  let total = 0;
  for (let i = 0; i < tiers.length; i++) {
    const { maxKwh, price } = tiers[i];
    const tierKwh =
      i < tiers.length - 1
        ? Math.min(Math.max(remaining / price, 0), maxKwh)
        : Math.max(remaining / price, 0);
    total += tierKwh;
    remaining -= tierKwh * price;
  }
  return total;
}

export function businessKwhFromBill(
  billWithVat: number,
  daytimeRatio: number,
  prices: { normal: number; low: number; peak: number },
  vatRate = 0.08,
) {
  const billExVat = billWithVat / (1 + vatRate);
  const offDay = 1 - daytimeRatio;
  // Ban ngày gồm ~75% giờ bình thường + ~25% giờ cao điểm; ban đêm chia đều thấp điểm & cao điểm tối
  const dayBlended = prices.normal * 0.75 + prices.peak * 0.25;
  const nightBlended = prices.low * 0.6 + prices.peak * 0.4;
  const avgPrice = daytimeRatio * dayBlended + offDay * nightBlended;
  return avgPrice > 0 ? billExVat / avgPrice : 0;
}

export function monthlyKwhFromBill(input: EstimateInput, params: CalculatorParams): number | null {
  if (input.monthlyBill <= 0) return null;
  const vat = params.vatRate ?? 0.08;
  if (input.electricityType === "residential") {
    return residentialKwhFromBill(input.monthlyBill, params.residentialTiers, vat);
  }
  if (input.electricityType === "industrial") {
    return businessKwhFromBill(
      input.monthlyBill,
      input.daytimeRatio,
      {
        normal: params.industrialNormalPrice ?? 1966,
        low: params.industrialLowPrice ?? 1274,
        peak: params.industrialPeakPrice ?? 3586,
      },
      vat,
    );
  }
  if (input.electricityType === "ev_charging") {
    return businessKwhFromBill(
      input.monthlyBill,
      input.daytimeRatio,
      {
        normal: params.evNormalPrice ?? 2700,
        low: params.evLowPrice ?? 1620,
        peak: params.evPeakPrice ?? 4212,
      },
      vat,
    );
  }
  return businessKwhFromBill(
    input.monthlyBill,
    input.daytimeRatio,
    {
      normal: params.businessNormalPrice,
      low: params.businessLowPrice,
      peak: params.businessPeakPrice,
    },
    vat,
  );
}

function sunHours(type: ElectricityType, params: CalculatorParams) {
  if (type === "industrial" || type === "ev_charging") return params.industrialSunHours ?? 4.3;
  if (type === "business") return params.businessSunHours;
  return params.residentialSunHours;
}

function suggestedKwp(monthlyKwh: number, type: ElectricityType, params: CalculatorParams) {
  const hours = sunHours(type, params);
  if (!hours) return null;
  const raw = (monthlyKwh / 30 / hours) * params.powerSafetyFactor;
  return Math.max(3, round1(raw));
}

function areaFromKwp(kwp: number, params: CalculatorParams) {
  return round1(((kwp * 1000) / params.panelWattage) * params.areaFactor);
}

function storageCapacity(monthlyKwh: number, batteryKwh: number, daytimeRatio: number, params: CalculatorParams) {
  if (batteryKwh <= 0) return 0;
  const dailyNightKwh = (monthlyKwh / 30) * (1 - daytimeRatio);
  return round1((batteryKwh * params.batteryEfficiency) / Math.max(dailyNightKwh, 0.5));
}

/**
 * Đơn giá pin lưu trữ Lithium trọn gói 2026 (đã gồm VAT, cáp BMS, giá đỡ, công lắp & biên lợi nhuận KHOATOM ~25–30%).
 * Tham chiếu trực tiếp thị trường đối tác CoCo Solar (cocosolar.vn) & Vietnam Solar (vietnamsolar.vn):
 * - Giá vật tư gốc chưa VAT: 5kWh ~17–22tr, 10kWh ~35–41tr, 15kWh ~44–54tr
 * - Giá bán trọn gói có lợi nhuận KHOATOM: 5kWh = 28tr | 10kWh = 52tr | 15kWh = 72tr | 20kWh = 94tr | 30kWh = 138tr
 */
export function batteryStoragePrice(batteryKwh: number, unitCostPer5Kwh = 28_000_000): number {
  if (batteryKwh <= 0) return 0;
  const scale = unitCostPer5Kwh / 28_000_000;
  const tiered: Record<number, number> = {
    5: 28_000_000,
    10: 52_000_000,
    15: 72_000_000,
    20: 94_000_000,
    30: 138_000_000,
    45: 202_000_000,
    60: 265_000_000,
  };
  if (tiered[batteryKwh] != null) {
    return Math.round(tiered[batteryKwh] * scale);
  }
  const perKwh = batteryKwh <= 10 ? 5_200_000 : batteryKwh <= 20 ? 4_700_000 : 4_500_000;
  return Math.round(batteryKwh * perKwh * scale);
}

/**
 * Phụ phí nâng cấp Biến tần Hòa lưới -> Biến tần Hybrid + Tủ điện chuyển mạch ATS chống mất điện (<10ms).
 * Tham chiếu chênh lệch biến tần Hybrid trên CoCo Solar (+12 đến +19tr chưa VAT) cộng tủ ATS & lợi nhuận thi công.
 */
export function hybridInverterUpgradePrice(kwp: number): number {
  if (kwp <= 6) return 15_000_000;
  if (kwp <= 12) return 20_000_000;
  if (kwp <= 25) return 28_000_000;
  return 42_000_000;
}

/**
 * Tính bóc tách chi phí đầu tư trọn gói có biên lợi nhuận hợp lý cho KHOATOM (~25–32% lợi nhuận gộp),
 * cân bằng cạnh tranh giữa báo giá Vietnam Solar (vietnamsolar.vn) và CoCo Solar (cocosolar.vn).
 */
export function computeCostBreakdown(
  kwp: number,
  batteryKwh: number,
  type: ElectricityType,
  params: CalculatorParams,
): CostBreakdown {
  let unitKwp: number;
  if (type === "industrial" || type === "ev_charging" || kwp >= 30) {
    unitKwp = params.industrialBaseCostPerKwp ?? 11_500_000;
  } else if (kwp <= 6) {
    unitKwp = 14_000_000;
  } else if (kwp <= 12) {
    unitKwp = params.baseCostPerKwp || 13_000_000;
  } else {
    unitKwp = 12_000_000;
  }

  const pvSystemCost = Math.round(kwp * unitKwp);
  const hybridUpgradeCost = batteryKwh > 0 ? hybridInverterUpgradePrice(kwp) : 0;
  const batteryStorageCost = batteryStoragePrice(batteryKwh, params.batteryUnitCostPer5Kwh || 28_000_000);
  const totalInvestment = pvSystemCost + hybridUpgradeCost + batteryStorageCost;

  return {
    pvSystemCost,
    hybridUpgradeCost,
    batteryStorageCost,
    totalInvestment,
    unitCostPerKwp: unitKwp,
  };
}

function monthlySavingsForPlan(
  monthlyKwh: number,
  kwp: number,
  batteryKwh: number,
  input: EstimateInput,
  params: CalculatorParams,
): { savings: number | null; autonomyPct: number } {
  const vat = params.vatRate ?? 0.08;
  const hours = sunHours(input.electricityType, params);
  const dailySolarGen = kwp * hours;
  const dailyLoad = monthlyKwh / 30;
  const dailyDayLoad = dailyLoad * input.daytimeRatio;
  const dailyNightLoad = dailyLoad * (1 - input.daytimeRatio);

  // Điện mặt trời tự dùng trực tiếp ban ngày + phần nạp pin để dùng ban đêm
  const directDayUsed = Math.min(dailySolarGen, dailyDayLoad);
  const surplusSolar = Math.max(0, dailySolarGen - directDayUsed);
  // Dung lượng khả dụng của pin Lithium (DoD 90% * hiệu suất 85–90%)
  const usableBatteryKwh = batteryKwh * params.batteryEfficiency;
  const batteryUsable = Math.min(surplusSolar * 0.95, usableBatteryKwh, dailyNightLoad);
  const totalOffsetMonthlyKwh = Math.min(monthlyKwh * 0.96, (directDayUsed + batteryUsable) * 30);
  const autonomyPct = monthlyKwh > 0 ? Math.min(98, Math.round((totalOffsetMonthlyKwh / monthlyKwh) * 100)) : 0;

  if (totalOffsetMonthlyKwh <= 0) return { savings: null, autonomyPct: 0 };

  if (input.electricityType === "residential") {
    // Tính chính xác tiền tiết kiệm bằng cách cắt từ các bậc giá cao nhất (Bậc 5 -> 4 -> 3...) theo QĐ 2892/QĐ-BCT
    const currentBill = residentialBillFromKwh(monthlyKwh, params.residentialTiers, vat);
    const remainingBill = residentialBillFromKwh(
      Math.max(0, monthlyKwh - totalOffsetMonthlyKwh),
      params.residentialTiers,
      vat,
    );
    return { savings: Math.max(0, currentBill - remainingBill), autonomyPct };
  }

  // Nhóm 3 giá (Kinh doanh / Sản xuất / Sạc xe điện): PV ưu tiên cắt giờ bình thường + cao điểm
  let normal = params.businessNormalPrice;
  let peak = params.businessPeakPrice;
  if (input.electricityType === "industrial") {
    normal = params.industrialNormalPrice ?? 1966;
    peak = params.industrialPeakPrice ?? 3586;
  } else if (input.electricityType === "ev_charging") {
    normal = params.evNormalPrice ?? 2700;
    peak = params.evPeakPrice ?? 4212;
  }

  // Pin lưu trữ lớn hơn giúp xả tối ưu vào giờ cao điểm tối (17h–20h) tốt hơn
  const peakShare = batteryKwh >= 15 ? 0.55 : batteryKwh > 0 ? 0.45 : 0.25;
  const weightedExVat = normal * (1 - peakShare) + peak * peakShare;
  return { savings: totalOffsetMonthlyKwh * weightedExVat * (1 + vat), autonomyPct };
}

function phaseNote(kwp: number | null, phase: PhaseType, type: ElectricityType, params: CalculatorParams) {
  if (kwp == null) return "Chưa có dữ liệu";
  if (type === "industrial") {
    return "Khuyến nghị hệ thống hòa lưới / bám tải 3 pha công nghiệp";
  }
  if (type === "ev_charging") {
    return "Khuyến nghị 3 pha kết hợp mái che Solar + lưu trữ cắt giờ cao điểm";
  }
  if (phase === "single") {
    return kwp > params.singlePhaseWarningKwp ? "Nên kiểm tra phương án 3 pha" : "Phù hợp điện 1 pha";
  }
  return "Phù hợp điện 3 pha";
}

function planPhaseNote(kwp: number | null, phase: PhaseType, type: ElectricityType, params: CalculatorParams, selected: boolean) {
  if (selected) return "Đang chọn";
  if (kwp == null) return "Chưa có dữ liệu";
  if (type === "industrial" || type === "ev_charging") return "Phương án 3 pha";
  if (phase === "single") {
    return kwp > params.singlePhaseWarningKwp ? "Cân nhắc 3 pha" : "Phương án 1 pha";
  }
  return "Phương án 3 pha";
}

export function buildPlan(
  monthlyKwh: number,
  kwp: number,
  area: number,
  batteryKwh: number,
  input: EstimateInput,
  params: CalculatorParams,
  selected: boolean,
): PlanResult {
  const storage = storageCapacity(monthlyKwh, batteryKwh, input.daytimeRatio, params);
  const { savings, autonomyPct } = monthlySavingsForPlan(monthlyKwh, kwp, batteryKwh, input, params);
  const breakdown = computeCostBreakdown(kwp, batteryKwh, input.electricityType, params);
  const cost = breakdown.totalInvestment;
  const payback = savings && cost && savings > 0 ? round1(cost / savings / 12) : null;

  return {
    batteryKwh,
    storageCapacity: storage,
    autonomyPct,
    suggestedKwp: kwp,
    areaM2: area,
    monthlySavings: savings,
    investmentCost: cost,
    costBreakdown: breakdown,
    paybackYears: payback,
    phaseNote: planPhaseNote(kwp, input.phase, input.electricityType, params, selected),
    selected,
  };
}

function computeProjection(yearlySavings: number | null, investment: number | null, escalationRate: number) {
  if (!yearlySavings || !investment || yearlySavings <= 0 || investment <= 0) {
    return {
      rows: [] as YearlyProjectionRow[],
      paybackEscalated: null as number | null,
      lifetime30: null as number | null,
    };
  }
  const rows: YearlyProjectionRow[] = [];
  let cumulative = 0;
  let paybackEscalated: number | null = null;
  let lifetime30 = 0;

  for (let year = 1; year <= 30; year++) {
    const degradation = Math.pow(0.995, year - 1);
    const tariffGrowth = Math.pow(1 + escalationRate, year - 1);
    const annual = yearlySavings * degradation * tariffGrowth;
    const prevCum = cumulative;
    cumulative += annual;
    lifetime30 = cumulative;

    if (paybackEscalated === null && cumulative >= investment) {
      const frac = (investment - prevCum) / annual;
      paybackEscalated = round1(year - 1 + Math.max(0, Math.min(1, frac)));
    }
    if (year <= 10) {
      rows.push({
        year,
        annualSavings: Math.round(annual),
        cumulativeSavings: Math.round(cumulative),
        netProfit: Math.round(cumulative - investment),
      });
    }
  }
  return { rows, paybackEscalated, lifetime30: Math.round(lifetime30) };
}

export function estimateSolar(input: EstimateInput, params: CalculatorParams): EstimateResult {
  const monthlyKwh = monthlyKwhFromBill(input, params);
  if (monthlyKwh == null) {
    return {
      monthlyKwh: null,
      suggestedKwp: null,
      areaM2: null,
      selectedBatteryKwh: 0,
      autonomyPct: null,
      monthlySavings: null,
      yearlySavings: null,
      lifetime30Savings: null,
      investmentCost: null,
      costBreakdown: null,
      paybackYears: null,
      paybackYearsEscalated: null,
      co2TonsPerYear: null,
      yearlyProjection: [],
      phaseNote: "Vui lòng nhập hóa đơn điện > 0 VNĐ",
      plans: [],
      error: "Vui lòng nhập hóa đơn tiền điện hàng tháng lớn hơn 0 VNĐ.",
    };
  }

  const kwp = suggestedKwp(monthlyKwh, input.electricityType, params);
  const area = kwp != null ? areaFromKwp(kwp, params) : null;

  const optionList: number[] = Array.from(BATTERY_OPTIONS);
  if (input.batteryKwh > 0 && !optionList.includes(input.batteryKwh)) {
    optionList.push(input.batteryKwh);
    optionList.sort((a, b) => a - b);
  }

  const plans = optionList.map((batteryKwh) =>
    buildPlan(monthlyKwh, kwp ?? 0, area ?? 0, batteryKwh, input, params, batteryKwh === input.batteryKwh),
  );

  const selected = plans.find((p) => p.selected) ?? plans[0];
  const monthlySavings = selected?.monthlySavings ?? null;
  const yearlySavings = monthlySavings != null ? monthlySavings * 12 : null;
  const escalation = input.annualEscalationRate ?? 0.04;
  const proj = computeProjection(yearlySavings, selected?.investmentCost ?? null, escalation);
  const annualKwhProduced = kwp != null ? kwp * sunHours(input.electricityType, params) * 365 : null;
  const co2TonsPerYear = annualKwhProduced != null ? round1((annualKwhProduced * 0.6766) / 1000) : null;

  return {
    monthlyKwh: round1(monthlyKwh),
    suggestedKwp: kwp,
    areaM2: area,
    selectedBatteryKwh: selected?.batteryKwh ?? 0,
    autonomyPct: selected?.autonomyPct ?? null,
    monthlySavings,
    yearlySavings,
    lifetime30Savings: proj.lifetime30 ?? (yearlySavings != null ? yearlySavings * 30 : null),
    investmentCost: selected?.investmentCost ?? null,
    costBreakdown: selected?.costBreakdown ?? null,
    paybackYears: selected?.paybackYears ?? null,
    paybackYearsEscalated: proj.paybackEscalated,
    co2TonsPerYear,
    yearlyProjection: proj.rows,
    phaseNote: phaseNote(kwp, input.phase, input.electricityType, params),
    plans,
  };
}

export function batteryForGoal(goal: InvestmentGoal, result: EstimateResult): number {
  const valid = result.plans.filter((p) => p.monthlySavings != null && p.investmentCost != null);
  if (valid.length === 0) return 0;

  if (goal === "with_battery") {
    return valid.find((p) => p.batteryKwh >= 10)?.batteryKwh ?? valid.find((p) => p.batteryKwh > 0)?.batteryKwh ?? 10;
  }
  if (goal === "fast_payback") {
    const sorted = [...valid].sort((a, b) => (a.paybackYears ?? 999) - (b.paybackYears ?? 999));
    return sorted[0]?.batteryKwh ?? 0;
  }
  const sorted = [...valid].sort((a, b) => (b.monthlySavings ?? 0) - (a.monthlySavings ?? 0));
  return sorted[0]?.batteryKwh ?? 0;
}
