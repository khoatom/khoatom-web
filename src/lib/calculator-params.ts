import { prisma } from "./prisma";
import type { CalculatorParams } from "./calculator";
import { EVN_QD_2892 } from "./vietnamsolar-pricing";

/**
 * Tham số mặc định chuẩn hóa theo:
 * 1. Biểu giá bán lẻ điện EVN mới nhất — Quyết định 2892/QĐ-BCT ngày 31/10/2026 (hiệu lực 01/11/2026, 5 bậc sinh hoạt)
 * 2. Bảng giá niêm yết 2026 của đối tác Vietnam Solar (vietnamsolar.vn)
 */
const DEFAULT_PARAMS: CalculatorParams = {
  // Bức xạ mặt trời thực tế khu vực Khánh Hòa – Nam Trung Bộ (trung bình 4,4 – 4,6 giờ nắng đỉnh/ngày)
  residentialSunHours: 4.4,
  businessSunHours: 4.5,
  industrialSunHours: 4.6,
  residentialSavingsPrice: 3100,
  powerSafetyFactor: 1.15,
  panelWattage: 655,
  areaFactor: 2.75,
  // Suất đầu tư trọn gói 2026 chuẩn hóa theo đối tác Vietnam Solar & CoCo Solar (đảm bảo hoàn vốn kinh tế 3.5–5.5 năm & lợi nhuận KHOATOM 25–30%):
  baseCostPerKwp: 11_800_000,
  industrialBaseCostPerKwp: 10_500_000,
  batteryCostPerKwp: 13_000_000,
  batteryUnitCostPer5Kwh: 22_000_000,
  batteryEfficiency: 0.90,
  batteryCapacityFactor: 4.5,
  batteryCalcSunHours: 4.2,
  singlePhaseWarningKwp: 8,
  vatRate: EVN_QD_2892.vatRate,
  residentialTiers: EVN_QD_2892.residentialTiers.map((t) => ({
    maxKwh: t.maxKwh,
    price: t.price,
  })),
  businessNormalPrice: EVN_QD_2892.businessLowVoltage.normal,
  businessLowPrice: EVN_QD_2892.businessLowVoltage.low,
  businessPeakPrice: EVN_QD_2892.businessLowVoltage.peak,
  industrialNormalPrice: EVN_QD_2892.industrialLowVoltage.normal,
  industrialLowPrice: EVN_QD_2892.industrialLowVoltage.low,
  industrialPeakPrice: EVN_QD_2892.industrialLowVoltage.peak,
  evNormalPrice: EVN_QD_2892.evChargingLowVoltage.normal,
  evLowPrice: EVN_QD_2892.evChargingLowVoltage.low,
  evPeakPrice: EVN_QD_2892.evChargingLowVoltage.peak,
};

type NumericParamKey = Exclude<keyof CalculatorParams, "residentialTiers">;

const PARAM_KEY_MAP: Record<string, NumericParamKey> = {
  power_safety_factor: "powerSafetyFactor",
  panel_wattage: "panelWattage",
  area_factor: "areaFactor",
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

    const merged: CalculatorParams = { ...DEFAULT_PARAMS };

    // Giữ lại các hệ số kỹ thuật đã tinh chỉnh nếu khác mặc định cũ, nhưng luôn ưu tiên
    // Biểu giá điện mới EVN QĐ 2892/QĐ-BCT (5 bậc sinh hoạt từ 01/11/2026)
    // và suất đầu tư đối tác Vietnam Solar 2026
    for (const p of params) {
      const key = PARAM_KEY_MAP[p.key];
      if (key && p.value > 0) {
        if (key === "panelWattage" && p.value < 550) continue;
        if (key === "singlePhaseWarningKwp" && p.value < 6) continue;
        if (key === "batteryEfficiency" && p.value < 0.88) continue;
        merged[key] = p.value;
      }
    }

    // Chỉ dùng bậc thang sinh hoạt từ DB nếu admin đã chủ động cập nhật sang biểu 5 bậc QĐ 2892
    const dbResTiers = rates
      .filter((r) => r.category === "residential_tier" && r.pricePerKwh != null)
      .map((r) => ({ maxKwh: r.tierMaxKwh ?? Infinity, price: r.pricePerKwh as number }));
    if (dbResTiers.length === 5 && dbResTiers[0].maxKwh === 100) {
      merged.residentialTiers = dbResTiers;
    }

    return merged;
  } catch {
    return DEFAULT_PARAMS;
  }
}
