import { prisma } from "./prisma";
import type { CalculatorParams } from "./calculator";

const DEFAULT_PARAMS: CalculatorParams = {
  residentialSunHours: 3,
  businessSunHours: 3.5,
  industrialSunHours: 4.0,
  residentialSavingsPrice: 2000,
  powerSafetyFactor: 1.2,
  panelWattage: 500,
  areaFactor: 3,
  baseCostPerKwp: 8_000_000,
  industrialBaseCostPerKwp: 7_500_000,
  batteryCostPerKwp: 12_000_000,
  batteryUnitCostPer5Kwh: 25_000_000,
  batteryEfficiency: 0.8,
  batteryCapacityFactor: 5,
  batteryCalcSunHours: 4,
  singlePhaseWarningKwp: 5,
  residentialTiers: [
    { maxKwh: 50, price: 1984 },
    { maxKwh: 50, price: 2050 },
    { maxKwh: 100, price: 2380 },
    { maxKwh: 100, price: 2998 },
    { maxKwh: 100, price: 3350 },
    { maxKwh: Infinity, price: 3460 },
  ],
  businessNormalPrice: 3152,
  businessLowPrice: 1918,
  businessPeakPrice: 5422,
  industrialNormalPrice: 1833,
  industrialLowPrice: 1190,
  industrialPeakPrice: 3398,
};

type NumericParamKey = Exclude<
  keyof CalculatorParams,
  "residentialTiers"
>;

const PARAM_KEY_MAP: Record<string, NumericParamKey> = {
  residential_sun_hours: "residentialSunHours",
  business_sun_hours: "businessSunHours",
  industrial_sun_hours: "industrialSunHours",
  residential_savings_price: "residentialSavingsPrice",
  power_safety_factor: "powerSafetyFactor",
  panel_wattage: "panelWattage",
  area_factor: "areaFactor",
  base_cost_per_kwp: "baseCostPerKwp",
  industrial_base_cost_per_kwp: "industrialBaseCostPerKwp",
  battery_cost_per_kwp: "batteryCostPerKwp",
  battery_unit_cost_per_5kwh: "batteryUnitCostPer5Kwh",
  battery_efficiency: "batteryEfficiency",
  battery_capacity_factor: "batteryCapacityFactor",
  single_phase_warning_kwp: "singlePhaseWarningKwp",
  battery_calc_sun_hours: "batteryCalcSunHours",
};

export async function loadCalculatorParams(): Promise<CalculatorParams> {
  try {
    const [params, rates] = await Promise.all([
      prisma.calculatorParam.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.evnElectricityRate.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

    if (params.length === 0 && rates.length === 0) {
      return DEFAULT_PARAMS;
    }

    const merged: CalculatorParams = { ...DEFAULT_PARAMS };
    for (const p of params) {
      const key = PARAM_KEY_MAP[p.key];
      if (key) {
        merged[key] = p.value;
      }
    }

    const residentialTiers = rates
      .filter((r) => r.category === "residential_tier" && r.pricePerKwh != null)
      .map((r) => ({ maxKwh: r.tierMaxKwh ?? Infinity, price: r.pricePerKwh as number }));
    if (residentialTiers.length > 0) {
      merged.residentialTiers = residentialTiers;
    }

    const businessNormal = rates.find((r) => r.category === "business_normal" && r.pricePerKwh != null);
    const businessLow = rates.find((r) => r.category === "business_low" && r.pricePerKwh != null);
    const businessPeak = rates.find((r) => r.category === "business_peak" && r.pricePerKwh != null);
    if (businessNormal?.pricePerKwh != null) merged.businessNormalPrice = businessNormal.pricePerKwh;
    if (businessLow?.pricePerKwh != null) merged.businessLowPrice = businessLow.pricePerKwh;
    if (businessPeak?.pricePerKwh != null) merged.businessPeakPrice = businessPeak.pricePerKwh;

    // Đọc biểu giá điện sản xuất (cấp dưới 6kV hoặc trung bình) từ bảng EVN trong DB nếu có
    const prodRates = rates.filter(
      (r) =>
        r.pricePerKwh != null &&
        (r.segment.toLowerCase().includes("prod") ||
          r.segment.toLowerCase().includes("san") ||
          r.category.toLowerCase().includes("industrial") ||
          r.label.toLowerCase().includes("sản xuất")),
    );
    const prodNormal = prodRates.find((r) => (r.timeSlot || r.label).toLowerCase().includes("bình thường"));
    const prodLow = prodRates.find((r) => (r.timeSlot || r.label).toLowerCase().includes("thấp điểm"));
    const prodPeak = prodRates.find((r) => (r.timeSlot || r.label).toLowerCase().includes("cao điểm"));
    if (prodNormal?.pricePerKwh != null) merged.industrialNormalPrice = prodNormal.pricePerKwh;
    if (prodLow?.pricePerKwh != null) merged.industrialLowPrice = prodLow.pricePerKwh;
    if (prodPeak?.pricePerKwh != null) merged.industrialPeakPrice = prodPeak.pricePerKwh;

    return merged;
  } catch {
    return DEFAULT_PARAMS;
  }
}
