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
  pvSystemCost: number;
  hybridUpgradeCost: number;
  batteryStorageCost: number;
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
  paybackYearsEscalated: number | null;
  phaseNote: string;
  selected: boolean;
};

export type EstimateResult = {
  monthlyKwh: number | null;
  dailySolarKwh: number | null;
  dailySavingsVnd: number | null;
  suggestedKwp: number | null;
  areaM2: number | null;
  selectedBatteryKwh: number;
  recommendedBatteryKwh: number;
  autonomyPct: number | null;
  monthlySavings: number | null;
  yearlySavings: number | null;
  lifetime25NetProfit: number | null;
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
  if (type === "industrial" || type === "ev_charging") return params.industrialSunHours ?? 4.6;
  if (type === "business") return params.businessSunHours || 4.5;
  return params.residentialSunHours || 4.4;
}

/**
 * Tính công suất tấm pin lắp đặt VỪA ĐỦ (Right-Sized) để tối ưu chi phí đầu tư,
 * tránh lãng phí tấm pin dư thừa và rút ngắn thời gian hoàn vốn cho chủ đầu tư:
 * - Hòa lưới (không pin): bám sát tải ban ngày (hệ số phủ đỉnh trưa 1.22x, không dư quá 92% tổng tải ngày)
 * - Hybrid (có pin lưu trữ): vừa đủ cấp tải ban ngày + nạp đầy phần pin xả dùng ban đêm (+4% dự phòng)
 */
function suggestedKwpForPlan(
  monthlyKwh: number,
  daytimeRatio: number,
  batteryKwh: number,
  type: ElectricityType,
  params: CalculatorParams,
) {
  const hours = sunHours(type, params);
  if (!hours) return null;
  const dailyLoad = monthlyKwh / 30;
  const dailyDayLoad = dailyLoad * daytimeRatio;
  const dailyNightLoad = dailyLoad * (1 - daytimeRatio);

  if (batteryKwh <= 0) {
    const targetDailyKwh = Math.min(dailyLoad * 0.92, dailyDayLoad * 1.22);
    return Math.max(3, round1(targetDailyKwh / hours));
  }

  const eff = Math.max(params.batteryEfficiency || 0.9, 0.88);
  const storableNightKwh = Math.min(dailyNightLoad, batteryKwh * eff);
  const targetDailyKwh = (dailyDayLoad + storableNightKwh / 0.94) * 1.04;
  return Math.max(3, round1(targetDailyKwh / hours));
}

function areaFromKwp(kwp: number, params: CalculatorParams) {
  return round1(((kwp * 1000) / params.panelWattage) * params.areaFactor);
}

function storageCapacity(monthlyKwh: number, batteryKwh: number, daytimeRatio: number, params: CalculatorParams) {
  if (batteryKwh <= 0) return 0;
  const dailyNightKwh = (monthlyKwh / 30) * (1 - daytimeRatio);
  return round1((batteryKwh * params.batteryEfficiency) / Math.max(dailyNightKwh, 0.5));
}

function recommendOptimalBattery(monthlyKwh: number, daytimeRatio: number, efficiency: number): number {
  const dailyNightKwh = (monthlyKwh / 30) * (1 - daytimeRatio);
  const needed = dailyNightKwh / Math.max(efficiency, 0.85);
  const candidates = [5, 10, 15, 20, 30, 45, 60];
  return candidates.find((c) => c >= needed * 0.85) ?? 60;
}

/**
 * Giá pin lưu trữ nội bộ 2026 (dùng cho phép tính tổng trọn gói, không hiển thị tách rời từng mức giá cố định
 * vì phụ thuộc nhãn hiệu Lumentree/Deye/BYD/Huawei và chính sách bảo hành tại thời điểm báo giá).
 * Bảo đảm biên lợi nhuận gộp 25–30% cho KHOATOM đồng thời giữ thời gian hoàn vốn hấp dẫn (3.5 – 5.8 năm).
 */
export function batteryStoragePrice(batteryKwh: number, unitCostPer5Kwh = 22_000_000): number {
  if (batteryKwh <= 0) return 0;
  const scale = unitCostPer5Kwh / 22_000_000;
  const tiered: Record<number, number> = {
    5: 22_000_000,
    10: 39_000_000,
    15: 52_000_000,
    20: 66_000_000,
    30: 96_000_000,
    45: 140_000_000,
    60: 182_000_000,
  };
  if (tiered[batteryKwh] != null) {
    return Math.round(tiered[batteryKwh] * scale);
  }
  const perKwh = batteryKwh <= 10 ? 3_900_000 : batteryKwh <= 20 ? 3_400_000 : 3_100_000;
  return Math.round(batteryKwh * perKwh * scale);
}

/** Phụ phí chuyển đổi từ Inverter Hòa lưới sang Inverter Hybrid + Tủ chuyển mạch ATS chống cúp điện (<10ms) */
export function hybridInverterUpgradePrice(kwp: number): number {
  if (kwp <= 6) return 11_000_000;
  if (kwp <= 12) return 15_000_000;
  if (kwp <= 25) return 22_000_000;
  return 34_000_000;
}

/**
 * Tổng đầu tư trọn gói dự kiến (cân bằng giữa mặt bằng giá Vietnam Solar & CoCo Solar 2026
 * để khách hàng có thời gian hoàn vốn kinh tế 3–5.5 năm và KHOATOM đạt lợi nhuận bền vững 25–30%).
 */
export function computeCostBreakdown(
  kwp: number,
  batteryKwh: number,
  type: ElectricityType,
  params: CalculatorParams,
): CostBreakdown {
  let unitKwp: number;
  if (type === "industrial" || type === "ev_charging" || kwp >= 30) {
    unitKwp = params.industrialBaseCostPerKwp ?? 10_500_000;
  } else if (kwp <= 6) {
    unitKwp = 12_500_000;
  } else if (kwp <= 12) {
    unitKwp = params.baseCostPerKwp || 11_800_000;
  } else {
    unitKwp = 11_000_000;
  }

  const pvSystemCost = Math.round(kwp * unitKwp);
  const hybridUpgradeCost = batteryKwh > 0 ? hybridInverterUpgradePrice(kwp) : 0;
  const batteryStorageCost = batteryStoragePrice(batteryKwh, params.batteryUnitCostPer5Kwh || 22_000_000);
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

  // Tự dùng ban ngày trực tiếp + phần nắng dư nạp vào pin Lithium xả dùng ban đêm
  const directDayUsed = Math.min(dailySolarGen, dailyDayLoad);
  const surplusSolar = Math.max(0, dailySolarGen - directDayUsed);
  const eff = Math.max(params.batteryEfficiency || 0.9, 0.88);
  const usableBatteryKwh = batteryKwh * eff;
  const batteryUsable = Math.min(surplusSolar * 0.96, usableBatteryKwh, dailyNightLoad);
  const totalOffsetMonthlyKwh = Math.min(monthlyKwh * 0.96, (directDayUsed + batteryUsable) * 30);
  const autonomyPct = monthlyKwh > 0 ? Math.min(97, Math.round((totalOffsetMonthlyKwh / monthlyKwh) * 100)) : 0;

  if (totalOffsetMonthlyKwh <= 0) return { savings: null, autonomyPct: 0 };

  if (input.electricityType === "residential") {
    // Cắt từ các bậc thang cao nhất (Bậc 5 -> 4 -> 3...) theo QĐ 2892/QĐ-BCT
    const currentBill = residentialBillFromKwh(monthlyKwh, params.residentialTiers, vat);
    const remainingBill = residentialBillFromKwh(
      Math.max(0, monthlyKwh - totalOffsetMonthlyKwh),
      params.residentialTiers,
      vat,
    );
    return { savings: Math.max(0, currentBill - remainingBill), autonomyPct };
  }

  let normal = params.businessNormalPrice;
  let peak = params.businessPeakPrice;
  if (input.electricityType === "industrial") {
    normal = params.industrialNormalPrice ?? 1966;
    peak = params.industrialPeakPrice ?? 3586;
  } else if (input.electricityType === "ev_charging") {
    normal = params.evNormalPrice ?? 2700;
    peak = params.evPeakPrice ?? 4212;
  }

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

function computeProjection(yearlySavings: number | null, investment: number | null, escalationRate: number) {
  if (!yearlySavings || !investment || yearlySavings <= 0 || investment <= 0) {
    return {
      rows: [] as YearlyProjectionRow[],
      paybackEscalated: null as number | null,
      lifetime25NetProfit: null as number | null,
      lifetime30: null as number | null,
    };
  }
  const rows: YearlyProjectionRow[] = [];
  let cumulative = 0;
  let paybackEscalated: number | null = null;
  let lifetime25Cum = 0;
  let lifetime30 = 0;

  for (let year = 1; year <= 30; year++) {
    const degradation = Math.pow(0.995, year - 1);
    const tariffGrowth = Math.pow(1 + escalationRate, year - 1);
    const annual = yearlySavings * degradation * tariffGrowth;
    const prevCum = cumulative;
    cumulative += annual;
    if (year === 25) lifetime25Cum = cumulative;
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
  return {
    rows,
    paybackEscalated,
    lifetime25NetProfit: Math.round(lifetime25Cum - investment),
    lifetime30: Math.round(lifetime30),
  };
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
  const escalation = input.annualEscalationRate ?? 0.04;
  const proj = computeProjection(savings ? savings * 12 : null, cost, escalation);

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
    paybackYearsEscalated: proj.paybackEscalated ?? payback,
    phaseNote: planPhaseNote(kwp, input.phase, input.electricityType, params, selected),
    selected,
  };
}

export function estimateSolar(input: EstimateInput, params: CalculatorParams): EstimateResult {
  const monthlyKwh = monthlyKwhFromBill(input, params);
  if (monthlyKwh == null) {
    return {
      monthlyKwh: null,
      dailySolarKwh: null,
      dailySavingsVnd: null,
      suggestedKwp: null,
      areaM2: null,
      selectedBatteryKwh: 0,
      recommendedBatteryKwh: 5,
      autonomyPct: null,
      monthlySavings: null,
      yearlySavings: null,
      lifetime25NetProfit: null,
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

  const recommendedBatteryKwh = recommendOptimalBattery(monthlyKwh, input.daytimeRatio, params.batteryEfficiency || 0.9);

  const optionList: number[] = Array.from(BATTERY_OPTIONS);
  if (input.batteryKwh > 0 && !optionList.includes(input.batteryKwh)) {
    optionList.push(input.batteryKwh);
    optionList.sort((a, b) => a - b);
  }

  const plans = optionList.map((batteryKwh) => {
    const planKwp = suggestedKwpForPlan(monthlyKwh, input.daytimeRatio, batteryKwh, input.electricityType, params) ?? 3;
    const planArea = areaFromKwp(planKwp, params);
    return buildPlan(monthlyKwh, planKwp, planArea, batteryKwh, input, params, batteryKwh === input.batteryKwh);
  });

  const selected = plans.find((p) => p.selected) ?? plans[0];
  const kwp = selected?.suggestedKwp ?? null;
  const area = selected?.areaM2 ?? null;
  const monthlySavings = selected?.monthlySavings ?? null;
  const yearlySavings = monthlySavings != null ? monthlySavings * 12 : null;
  const escalation = input.annualEscalationRate ?? 0.04;
  const proj = computeProjection(yearlySavings, selected?.investmentCost ?? null, escalation);
  const hours = sunHours(input.electricityType, params);
  const dailySolarKwh = kwp != null ? round1(kwp * hours) : null;
  const dailySavingsVnd = monthlySavings != null ? Math.round(monthlySavings / 30) : null;
  const annualKwhProduced = kwp != null ? kwp * hours * 365 : null;
  const co2TonsPerYear = annualKwhProduced != null ? round1((annualKwhProduced * 0.6766) / 1000) : null;

  return {
    monthlyKwh: round1(monthlyKwh),
    dailySolarKwh,
    dailySavingsVnd,
    suggestedKwp: kwp,
    areaM2: area,
    selectedBatteryKwh: selected?.batteryKwh ?? 0,
    recommendedBatteryKwh,
    autonomyPct: selected?.autonomyPct ?? null,
    monthlySavings,
    yearlySavings,
    lifetime25NetProfit: proj.lifetime25NetProfit,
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
    return result.recommendedBatteryKwh || 10;
  }
  if (goal === "fast_payback") {
    const sorted = [...valid].sort((a, b) => (a.paybackYears ?? 999) - (b.paybackYears ?? 999));
    return sorted[0]?.batteryKwh ?? 0;
  }
  const sorted = [...valid].sort((a, b) => (b.monthlySavings ?? 0) - (a.monthlySavings ?? 0));
  return sorted[0]?.batteryKwh ?? 0;
}
