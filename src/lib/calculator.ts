export type ElectricityType = "residential" | "business" | "industrial";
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
  residentialTiers: { maxKwh: number; price: number }[];
  businessNormalPrice: number;
  businessLowPrice: number;
  businessPeakPrice: number;
  industrialNormalPrice?: number;
  industrialLowPrice?: number;
  industrialPeakPrice?: number;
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

export type PlanResult = {
  batteryKwh: number;
  storageCapacity: number;
  suggestedKwp: number;
  areaM2: number;
  monthlySavings: number | null;
  investmentCost: number | null;
  paybackYears: number | null;
  phaseNote: string;
  selected: boolean;
};

export type EstimateResult = {
  monthlyKwh: number | null;
  suggestedKwp: number | null;
  areaM2: number | null;
  monthlySavings: number | null;
  yearlySavings: number | null;
  lifetime30Savings: number | null;
  investmentCost: number | null;
  paybackYears: number | null;
  paybackYearsEscalated: number | null;
  co2TonsPerYear: number | null;
  yearlyProjection: YearlyProjectionRow[];
  phaseNote: string;
  plans: PlanResult[];
  error?: string;
};

export const BATTERY_OPTIONS = [0, 5, 10, 15, 30, 60] as const;

export type InvestmentGoal = "max_savings" | "fast_payback" | "with_battery";

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

export function residentialKwhFromBill(bill: number, tiers: { maxKwh: number; price: number }[]) {
  let remaining = bill;
  let total = 0;
  for (let i = 0; i < tiers.length; i++) {
    const { maxKwh, price } = tiers[i];
    const tierKwh = i < tiers.length - 1 ? Math.min(Math.max(remaining / price, 0), maxKwh) : Math.max(remaining / price, 0);
    total += tierKwh;
    remaining -= tierKwh * price;
  }
  return total;
}

export function businessKwhFromBill(
  bill: number,
  daytimeRatio: number,
  prices: { normal: number; low: number; peak: number },
) {
  const offDay = 1 - daytimeRatio;
  return bill * (daytimeRatio / prices.normal) + (bill * offDay) / 2 / prices.low + (bill * offDay) / 2 / prices.peak;
}

export function monthlyKwhFromBill(input: EstimateInput, params: CalculatorParams): number | null {
  if (input.monthlyBill <= 0) return null;
  if (input.electricityType === "residential") {
    return residentialKwhFromBill(input.monthlyBill, params.residentialTiers);
  }
  if (input.electricityType === "industrial") {
    return businessKwhFromBill(input.monthlyBill, input.daytimeRatio, {
      normal: params.industrialNormalPrice ?? 1833,
      low: params.industrialLowPrice ?? 1190,
      peak: params.industrialPeakPrice ?? 3398,
    });
  }
  return businessKwhFromBill(input.monthlyBill, input.daytimeRatio, {
    normal: params.businessNormalPrice,
    low: params.businessLowPrice,
    peak: params.businessPeakPrice,
  });
}

function sunHours(type: ElectricityType, params: CalculatorParams) {
  if (type === "industrial") return params.industrialSunHours ?? 4.0;
  if (type === "business") return params.businessSunHours;
  return params.residentialSunHours;
}

function suggestedKwp(monthlyKwh: number, type: ElectricityType, params: CalculatorParams) {
  const hours = sunHours(type, params);
  if (!hours) return null;
  return round1(round1(monthlyKwh / 30 / hours) * params.powerSafetyFactor);
}

function areaFromKwp(kwp: number, params: CalculatorParams) {
  return round1(((kwp * 1000) / params.panelWattage) * params.areaFactor);
}

function storageCapacity(monthlyKwh: number, batteryKwh: number, daytimeRatio: number, params: CalculatorParams) {
  if (batteryKwh <= 0) return 0;
  return (
    round1((monthlyKwh / 30 / params.batteryCalcSunHours) * params.powerSafetyFactor * params.batteryCapacityFactor * (1 - daytimeRatio)) /
    batteryKwh /
    params.batteryEfficiency
  );
}

function monthlySavingsForPlan(
  monthlyKwh: number,
  kwp: number,
  batteryKwh: number,
  storage: number,
  input: EstimateInput,
  params: CalculatorParams,
): number | null {
  if (input.electricityType === "industrial") {
    const indNormal = params.industrialNormalPrice ?? 1833;
    const indPeak = params.industrialPeakPrice ?? 3398;
    const indSun = params.industrialSunHours ?? 4.0;
    // Giờ phát điện mặt trời trùng giờ bình thường (~75%) và cao điểm (~25%)
    const weightedIndPrice = indNormal * 0.75 + indPeak * 0.25;
    const usableDailyKwh = kwp * indSun * Math.max(0.25, input.daytimeRatio) + batteryKwh * params.batteryEfficiency;
    const cappedMonthlyKwh = Math.min(monthlyKwh * 0.92, usableDailyKwh * 30);
    return cappedMonthlyKwh * weightedIndPrice;
  }

  if (input.electricityType === "residential") {
    if (storage > 1) {
      return (batteryKwh * params.batteryEfficiency + kwp * 2 * input.daytimeRatio) * 30 * params.residentialSavingsPrice;
    }
    if (storage === 0) {
      return kwp * 2 * input.daytimeRatio * 30 * params.residentialSavingsPrice;
    }
    return null;
  }

  const avgBusinessPrice = (params.businessNormalPrice + params.businessLowPrice + params.businessPeakPrice) / 3;
  if (storage > 1) {
    return (batteryKwh * params.batteryEfficiency + kwp * 2 * input.daytimeRatio) * 30 * avgBusinessPrice;
  }
  if (storage === 0) {
    return kwp * 2 * input.daytimeRatio * 30 * params.businessNormalPrice;
  }
  return null;
}

function investmentCost(kwp: number, batteryKwh: number, type: ElectricityType, params: CalculatorParams) {
  if (type === "industrial") {
    const unitKwp = params.industrialBaseCostPerKwp ?? 7_500_000;
    return kwp * unitKwp + (batteryKwh / 5) * params.batteryUnitCostPer5Kwh;
  }
  if (batteryKwh <= 0) return kwp * params.baseCostPerKwp;
  return kwp * params.batteryCostPerKwp + (batteryKwh / 5) * params.batteryUnitCostPer5Kwh;
}

function phaseNote(kwp: number | null, phase: PhaseType, type: ElectricityType, params: CalculatorParams) {
  if (kwp == null) return "Chưa có dữ liệu";
  if (type === "industrial") {
    return "Khuyến nghị hệ thống hòa lưới / bám tải 3 pha công nghiệp";
  }
  if (phase === "single") {
    return kwp > params.singlePhaseWarningKwp ? "Nên kiểm tra phương án 3 pha" : "Phù hợp 1 pha";
  }
  return "Phù hợp 3 pha";
}

function planPhaseNote(kwp: number | null, phase: PhaseType, type: ElectricityType, params: CalculatorParams, selected: boolean) {
  if (selected) return "Đang chọn";
  if (kwp == null) return "Chưa có dữ liệu";
  if (type === "industrial") return "Phương án 3 pha công nghiệp";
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
  const savings = monthlySavingsForPlan(monthlyKwh, kwp, batteryKwh, storage, input, params);
  const cost = investmentCost(kwp, batteryKwh, input.electricityType, params);
  const payback = savings && cost && savings > 0 ? round1(cost / savings / 12) : null;

  return {
    batteryKwh,
    storageCapacity: storage,
    suggestedKwp: kwp,
    areaM2: area,
    monthlySavings: savings,
    investmentCost: cost,
    paybackYears: payback,
    phaseNote: planPhaseNote(kwp, input.phase, input.electricityType, params, selected),
    selected,
  };
}

function computeProjection(yearlySavings: number | null, investment: number | null, escalationRate: number) {
  if (!yearlySavings || !investment || yearlySavings <= 0 || investment <= 0) {
    return { rows: [] as YearlyProjectionRow[], paybackEscalated: null as number | null, lifetime30: null as number | null };
  }
  const rows: YearlyProjectionRow[] = [];
  let cumulative = 0;
  let paybackEscalated: number | null = null;
  let lifetime30 = 0;

  for (let year = 1; year <= 30; year++) {
    // Suy giảm nhẹ tấm pin 0.5%/năm, tăng giá điện EVN theo escalationRate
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
      monthlySavings: null,
      yearlySavings: null,
      lifetime30Savings: null,
      investmentCost: null,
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

  const plans = BATTERY_OPTIONS.map((batteryKwh) =>
    buildPlan(monthlyKwh, kwp ?? 0, area ?? 0, batteryKwh, input, params, batteryKwh === input.batteryKwh),
  );

  const selected = plans.find((p) => p.selected) ?? plans[0];
  const monthlySavings = selected?.monthlySavings ?? null;
  const yearlySavings = monthlySavings != null ? monthlySavings * 12 : null;
  const escalation = input.annualEscalationRate ?? 0.04;
  const proj = computeProjection(yearlySavings, selected?.investmentCost ?? null, escalation);
  const annualKwhProduced = kwp != null ? kwp * sunHours(input.electricityType, params) * 365 : null;
  // Hệ số phát thải lưới điện Việt Nam ~ 0.6766 kg CO2/kWh
  const co2TonsPerYear = annualKwhProduced != null ? round1((annualKwhProduced * 0.6766) / 1000) : null;

  return {
    monthlyKwh: round1(monthlyKwh),
    suggestedKwp: kwp,
    areaM2: area,
    monthlySavings,
    yearlySavings,
    lifetime30Savings: proj.lifetime30 ?? (yearlySavings != null ? yearlySavings * 30 : null),
    investmentCost: selected?.investmentCost ?? null,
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
