"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BatteryCharging,
  Building2,
  Calculator,
  Clock,
  Home,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Unplug,
  Zap,
  ZapOff,
} from "lucide-react";

type SystemMode = "ongrid" | "hybrid" | "offgrid";
type UsageProfile = "family" | "business";
type BlackoutWindow = "none" | "evening" | "noon" | "all_day";

type HourlyState = {
  hour: number;
  pvPotentialKw: number; // Công suất nắng khả dụng (kW)
  pvActualKw: number; // Công suất PV thực phát (kW)
  loadDemandKw: number; // Nhu cầu tải tiêu thụ (kW)
  loadServedKw: number; // Công suất tải được cấp thực tế (kW)
  directPvToLoadKw: number; // 🟠 PV cấp trực tiếp tải
  pvToBatteryKw: number; // 🟠->🟢 PV dư sạc vào pin
  pvCurtailedKw: number; // PV bị cắt bám tải (On-grid hoặc pin đầy / mất lưới)
  batteryDischargeKw: number; // 🟢 Pin lưu trữ xả cấp tải
  gridImportKw: number; // 🟣 Điện mua từ lưới EVN
  unmetLoadKw: number; // 🔴 Phần tải bị mất điện (OFF toàn bộ)
  socPct: number; // % Pin cuối giờ
  isBlackout: boolean;
  powerLost: boolean;
  offReason: "none" | "ongrid_anti_islanding" | "overload_or_low_solar" | "battery_depleted";
  scenarioLabel: string;
  explanation: string;
};

// Đường cong phát điện mặt trời chuẩn hệ 5 kWp tại Khánh Hòa (đỉnh ~4,2 kW lúc 12h, tổng ~22,6 kWh/ngày)
const PV_CURVE_24H = [
  0, 0, 0, 0, 0, 0,
  0.08, 0.35, 0.9, 1.65, 2.5, 3.35,
  4.15, 3.75, 2.85, 1.85, 0.9, 0.25,
  0, 0, 0, 0, 0, 0,
];

// Hồ sơ tải Hộ gia đình đi làm ban ngày (dùng mạnh 18h–22h, tổng ~22,2 kWh/ngày; đêm ~13,5 kWh)
const FAMILY_LOAD_24H = [
  0.45, 0.4, 0.38, 0.38, 0.42, 0.55,
  0.9, 1.1, 0.65, 0.5, 0.48, 0.55,
  0.65, 0.55, 0.48, 0.52, 0.7, 1.35,
  2.35, 3.1, 2.85, 2.05, 1.2, 0.65,
];

// Hồ sơ tải Kinh doanh / Văn phòng / Xưởng (dùng mạnh 08h–17h, tổng ~27,8 kWh/ngày)
const BUSINESS_LOAD_24H = [
  0.35, 0.35, 0.35, 0.35, 0.35, 0.45,
  0.75, 1.55, 2.9, 3.6, 3.9, 4.1,
  3.5, 3.8, 3.9, 3.5, 2.75, 1.75,
  1.15, 0.95, 0.75, 0.55, 0.45, 0.4,
];

const BATTERY_CHOICES = [5, 10, 15, 20] as const;

const TIME_PRESETS: { hour: number; range: string }[] = [
  { hour: 2, range: "00h–05h" },
  { hour: 8, range: "06h–09h" },
  { hour: 12, range: "10h–14h" },
  { hour: 16, range: "15h–17h" },
  { hour: 20, range: "18h–22h" },
  { hour: 23, range: "22h–24h" },
];

const SYSTEM_MODE_INFO: Record<
  SystemMode,
  { title: string; shortTitle: string; subtitle: string; badge: string }
> = {
  ongrid: {
    title: "Hòa lưới bám tải (On-Grid)",
    shortTitle: "1. Hòa lưới (On-Grid)",
    subtitle: "Không có pin lưu trữ • Tối ưu vốn đầu tư ban đầu",
    badge: "Bám tải Zero-Export",
  },
  hybrid: {
    title: "Có pin lưu trữ (Hybrid + UPS)",
    shortTitle: "2. Hybrid (Pin lưu trữ)",
    subtitle: "Sạc ban ngày – xả ban đêm • Chống mất điện tức thì <10ms",
    badge: "Lưu trữ + UPS <10ms",
  },
  offgrid: {
    title: "Hệ thống Độc lập (Off-Grid)",
    shortTitle: "3. Độc lập (Off-Grid)",
    subtitle: "100% không lưới EVN • Tự chủ cho rẫy, đảo, trang trại",
    badge: "0% Lưới EVN · 24/24h",
  },
};

function isHourInBlackout(hour: number, window: BlackoutWindow): boolean {
  if (window === "none") return false;
  if (window === "all_day") return true;
  if (window === "noon") return hour >= 11 && hour <= 15;
  if (window === "evening") return hour >= 18 && hour <= 22;
  return false;
}

function run24hPass(
  mode: SystemMode,
  profile: UsageProfile,
  blackoutWindow: BlackoutWindow,
  batteryCap: number,
  initialBattKwh: number,
): { hours: HourlyState[]; endBattKwh: number } {
  const loadProfile = profile === "family" ? FAMILY_LOAD_24H : BUSINESS_LOAD_24H;
  const pvScale = mode === "offgrid" ? 1.2 : 1.0;
  const minSocKwh = batteryCap * 0.12;
  // Công suất xả tối đa thực tế theo dung lượng pin (pin 5kWh ~2.5kW, 10kWh ~4.5kW, 15kWh+ ~5.5kW)
  const maxBattPowerKw = batteryCap <= 5 ? 2.5 : batteryCap <= 10 ? 4.5 : 5.5;
  let battKwh = batteryCap > 0 ? Math.max(minSocKwh, Math.min(batteryCap, initialBattKwh)) : 0;

  const hours: HourlyState[] = [];

  for (let h = 0; h < 24; h++) {
    const pvPotential = Number((PV_CURVE_24H[h] * pvScale).toFixed(2));
    const loadDemand = loadProfile[h];
    const blackout = mode === "offgrid" ? false : isHourInBlackout(h, blackoutWindow);

    let pvActual = 0;
    let directPvToLoad = 0;
    let pvToBattery = 0;
    let pvCurtailed = 0;
    let batteryDischarge = 0;
    let gridImport = 0;
    let loadServed = loadDemand;
    let unmetLoad = 0;
    let powerLost = false;
    let offReason: HourlyState["offReason"] = "none";
    let scenarioLabel = "";
    let explanation = "";

    if (mode === "ongrid") {
      if (blackout) {
        pvActual = 0;
        pvCurtailed = pvPotential;
        loadServed = 0;
        unmetLoad = loadDemand;
        powerLost = true;
        offReason = "ongrid_anti_islanding";
        scenarioLabel = "Mất điện lưới — Inverter ngắt an toàn (OFF)";
        explanation =
          "Hệ Hòa lưới không có pin lưu trữ bắt buộc ngắt theo tiêu chuẩn an toàn Anti-Islanding (IEC 62116) để không phát ngược lên đường dây EVN. Toàn bộ thiết bị trong nhà bị OFF hoàn toàn.";
      } else {
        directPvToLoad = Math.min(pvPotential, loadDemand);
        pvActual = directPvToLoad;
        pvCurtailed = Math.max(0, pvPotential - directPvToLoad);
        gridImport = Math.max(0, loadDemand - directPvToLoad);

        if (pvPotential <= 0.05) {
          scenarioLabel = "Ban đêm — Lấy 100% từ Lưới điện EVN";
          explanation =
            "Không có nắng và không có pin lưu trữ, toàn bộ tải ban đêm mua trực tiếp từ lưới EVN (vùng màu tím trên biểu đồ).";
        } else if (pvCurtailed > 0.25) {
          scenarioLabel = "Nắng mạnh — PV cấp tải & cắt bám tải phần dư";
          explanation = `PV phát ${directPvToLoad.toFixed(1)} kW cấp thẳng cho tải; phần nắng dư ${pvCurtailed.toFixed(1)} kW bị biến tần cắt giảm (Zero-Export) vì không có pin lưu trữ.`;
        } else {
          scenarioLabel = "Ban ngày — PV tự dùng trực tiếp + Lưới EVN bù thiếu";
          explanation = `Điện mặt trời cấp trực tiếp ${directPvToLoad.toFixed(1)} kW, lưới EVN tự động bù thêm ${gridImport.toFixed(1)} kW còn thiếu.`;
        }
      }
    } else if (mode === "hybrid") {
      const availableBattKwh = Math.max(0, battKwh - minSocKwh);
      const maxDeliverableFromBatt = Math.min(availableBattKwh * 0.94, maxBattPowerKw);
      const totalOffgridCapability = pvPotential + maxDeliverableFromBatt;

      if (blackout) {
        // KHI MẤT ĐIỆN LƯỚI: Nếu tải gia đình > tổng công suất nắng + pin khả dụng -> NGẮT OFF TOÀN BỘ (bảo vệ quá tải / cạn pin)
        if (loadDemand > totalOffgridCapability + 0.05) {
          pvActual = 0;
          pvCurtailed = pvPotential;
          batteryDischarge = 0;
          directPvToLoad = 0;
          loadServed = 0;
          unmetLoad = loadDemand;
          powerLost = true;
          offReason = availableBattKwh <= 0.15 ? "battery_depleted" : "overload_or_low_solar";
          scenarioLabel =
            offReason === "battery_depleted"
              ? "Mất điện lưới & CẠN PIN — Hệ thống OFF toàn bộ"
              : "Mất điện lưới & QUÁ TẢI — Hệ thống ngắt bảo vệ (OFF)";
          explanation =
            offReason === "battery_depleted"
              ? `Lưới EVN đang mất điện và Pin lưu trữ (${batteryCap} kWh) đã chạm ngưỡng cạn bảo vệ 12% trong khi nắng không đủ (${pvPotential.toFixed(1)} kW < tải ${loadDemand.toFixed(1)} kW). Toàn bộ thiết bị bị OFF — cần giảm bớt tải hoặc nâng dung lượng pin lưu trữ.`
              : `Lưới EVN đang mất điện, tải đang dùng (${loadDemand.toFixed(1)} kW) vượt quá tổng công suất nắng (${pvPotential.toFixed(1)} kW) + công suất xả pin (${maxDeliverableFromBatt.toFixed(1)} kW). Inverter kích hoạt ngắt bảo vệ quá tải (OFF toàn bộ) — cần tắt bớt thiết bị công suất lớn hoặc nâng cấp pin/Inverter.`;
        } else {
          // Đủ công suất -> UPS <10ms hoạt động mượt mà!
          directPvToLoad = Math.min(pvPotential, loadDemand);
          const surplus = Math.max(0, pvPotential - directPvToLoad);
          const deficit = Math.max(0, loadDemand - directPvToLoad);

          if (surplus > 0 && battKwh < batteryCap) {
            const room = batteryCap - battKwh;
            pvToBattery = Math.min(surplus, room / 0.94, maxBattPowerKw);
            battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
          }
          if (deficit > 0) {
            batteryDischarge = deficit;
            battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
          }
          pvActual = directPvToLoad + pvToBattery;
          pvCurtailed = Math.max(0, pvPotential - pvActual);
          gridImport = 0;
          loadServed = loadDemand;
          scenarioLabel = "Mất điện lưới — UPS Hybrid cấp điện liên tục (<10ms)";
          explanation =
            pvPotential > 0.2
              ? `Lưới EVN đang mất điện nhưng hệ Hybrid tự chuyển sang chế độ UPS <10ms: Tấm pin (${pvActual.toFixed(1)} kW) cùng Pin Lithium (${Math.round((battKwh / batteryCap) * 100)}%) nuôi tải êm ái, không gián đoạn.`
              : `Lưới EVN đang mất điện ban đêm: Pin Lithium xả ${batteryDischarge.toFixed(1)} kW (còn ${Math.round((battKwh / batteryCap) * 100)}%) giúp tủ lạnh, Wi-Fi, camera, điều hòa chạy liên tục.`;
        }
      } else {
        // Hybrid có lưới EVN bình thường
        directPvToLoad = Math.min(pvPotential, loadDemand);
        const surplus = Math.max(0, pvPotential - directPvToLoad);
        const deficit = Math.max(0, loadDemand - directPvToLoad);

        if (surplus > 0 && battKwh < batteryCap) {
          const room = batteryCap - battKwh;
          pvToBattery = Math.min(surplus, room / 0.94, maxBattPowerKw);
          battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
        }
        pvActual = directPvToLoad + pvToBattery;
        pvCurtailed = Math.max(0, pvPotential - pvActual);

        if (deficit > 0) {
          const avail = Math.max(0, battKwh - minSocKwh);
          batteryDischarge = Math.min(deficit, avail * 0.94, maxBattPowerKw);
          battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
          gridImport = Math.max(0, deficit - batteryDischarge);
        }
        loadServed = loadDemand;

        if (pvToBattery > 0.15) {
          scenarioLabel = "Ban ngày — PV cấp tải & SẠC PIN lưu trữ";
          explanation = `Tấm pin phát ${pvActual.toFixed(1)} kW: cấp trực tiếp ${directPvToLoad.toFixed(1)} kW cho tải và sạc ${pvToBattery.toFixed(1)} kW điện dư vào Pin Lithium (đạt ${Math.round((battKwh / batteryCap) * 100)}%).`;
        } else if (batteryDischarge > 0.15 && gridImport <= 0.05) {
          scenarioLabel = "Tối cao điểm — XẢ PIN Lithium dùng 0đ điện lưới";
          explanation = `Pin Lithium xả ${batteryDischarge.toFixed(1)} kW nuôi toàn bộ tải gia đình (SOC còn ${Math.round((battKwh / batteryCap) * 100)}%), không phải mua điện EVN.`;
        } else if (batteryDischarge > 0.15 && gridImport > 0.05) {
          scenarioLabel = "Pin đã xả gần cạn — Lưới EVN tự động bù thiếu";
          explanation = `Pin xả hỗ trợ ${batteryDischarge.toFixed(1)} kW, phần còn lại ${gridImport.toFixed(1)} kW được lưới EVN tự bù mượt mà. Nâng dung lượng pin sẽ giảm thêm phần mua lưới màu tím.`;
        } else {
          scenarioLabel = "Ban đêm — Pin chạm ngưỡng dự phòng, lưới EVN cấp tải";
          explanation = `Pin lưu trữ giữ mức bảo vệ ${Math.round((battKwh / batteryCap) * 100)}%, lưới EVN cấp ${gridImport.toFixed(1)} kW cho tải.`;
        }
      }
    } else {
      // OFF-GRID: Không có lưới EVN — nếu tải > nắng + pin HOẶC cạn pin ban đêm -> OFF TOÀN BỘ!
      const availableBattKwh = Math.max(0, battKwh - minSocKwh);
      const maxDeliverableFromBatt = Math.min(availableBattKwh * 0.94, maxBattPowerKw);
      const totalCapability = pvPotential + maxDeliverableFromBatt;

      if (loadDemand > totalCapability + 0.05) {
        // Nếu còn nắng nhưng nắng < tải và pin cạn -> sập tải OFF toàn bộ (vẫn có thể sạc nhẹ pin khi ngắt tải? Giữ trực quan: tải OFF hoàn toàn!)
        directPvToLoad = 0;
        batteryDischarge = 0;
        loadServed = 0;
        unmetLoad = loadDemand;
        powerLost = true;
        // Nếu ban ngày còn nắng, sau khi ngắt tải quá dòng, bộ sạc MPPT vẫn có thể hồi sạc một phần nhỏ
        if (pvPotential > 0.2 && battKwh < batteryCap) {
          const room = batteryCap - battKwh;
          pvToBattery = Math.min(pvPotential * 0.6, room / 0.94, maxBattPowerKw);
          battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
          pvActual = pvToBattery;
          pvCurtailed = Math.max(0, pvPotential - pvActual);
        } else {
          pvActual = 0;
          pvCurtailed = pvPotential;
        }
        offReason = availableBattKwh <= 0.15 ? "battery_depleted" : "overload_or_low_solar";
        scenarioLabel =
          offReason === "battery_depleted"
            ? "Off-Grid CẠN PIN ban đêm — Thiết bị ngừng hoạt động (OFF)"
            : "Off-Grid QUÁ TẢI so với nắng & pin — Ngắt bảo vệ (OFF)";
        explanation =
          offReason === "battery_depleted"
            ? `Hệ Độc lập không có lưới EVN dự phòng: Pin ${batteryCap} kWh đã xả hết về ngưỡng bảo vệ 12% vào ban đêm nên toàn bộ thiết bị trong nhà bị OFF. Đề xuất nâng dung lượng pin lưu trữ theo nhu cầu dùng điện ban đêm!`
            : `Nhu cầu tải (${loadDemand.toFixed(1)} kW) lớn hơn tổng công suất nắng (${pvPotential.toFixed(1)} kW) + công suất xả pin (${maxDeliverableFromBatt.toFixed(1)} kW) nên Inverter Off-Grid tự ngắt bảo vệ (OFF toàn bộ).`;
      } else {
        directPvToLoad = Math.min(pvPotential, loadDemand);
        const surplus = Math.max(0, pvPotential - directPvToLoad);
        const deficit = Math.max(0, loadDemand - directPvToLoad);

        if (surplus > 0 && battKwh < batteryCap) {
          const room = batteryCap - battKwh;
          pvToBattery = Math.min(surplus, room / 0.94, maxBattPowerKw);
          battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
        }
        if (deficit > 0) {
          batteryDischarge = deficit;
          battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
        }
        pvActual = directPvToLoad + pvToBattery;
        pvCurtailed = Math.max(0, pvPotential - pvActual);
        gridImport = 0;
        loadServed = loadDemand;

        scenarioLabel =
          pvToBattery > 0.15
            ? "Độc lập ban ngày — PV cấp tải & nạp đầy Pin lưu trữ"
            : "Độc lập ban đêm — 100% Pin Lithium tự nuôi tải";
        explanation =
          pvToBattery > 0.15
            ? `Hệ Off-Grid tự chủ hoàn toàn: PV cấp tải ${directPvToLoad.toFixed(1)} kW và nạp ${pvToBattery.toFixed(1)} kW vào cụm pin ${batteryCap} kWh (SOC ${Math.round((battKwh / batteryCap) * 100)}%).`
            : `Không cần lưới EVN: Pin Lithium xả ${batteryDischarge.toFixed(1)} kW nuôi toàn bộ nhà/trang trại (còn ${Math.round((battKwh / batteryCap) * 100)}% pin).`;
      }
    }

    hours.push({
      hour: h,
      pvPotentialKw: pvPotential,
      pvActualKw: Number(pvActual.toFixed(2)),
      loadDemandKw: loadDemand,
      loadServedKw: Number(loadServed.toFixed(2)),
      directPvToLoadKw: Number(directPvToLoad.toFixed(2)),
      pvToBatteryKw: Number(pvToBattery.toFixed(2)),
      pvCurtailedKw: Number(pvCurtailed.toFixed(2)),
      batteryDischargeKw: Number(batteryDischarge.toFixed(2)),
      gridImportKw: Number(gridImport.toFixed(2)),
      unmetLoadKw: Number(unmetLoad.toFixed(2)),
      socPct: batteryCap > 0 ? Math.round((battKwh / batteryCap) * 100) : 0,
      isBlackout: blackout,
      powerLost,
      offReason,
      scenarioLabel,
      explanation,
    });
  }

  return { hours, endBattKwh: battKwh };
}

function simulate24Hours(
  mode: SystemMode,
  profile: UsageProfile,
  blackoutWindow: BlackoutWindow,
  batteryCap: number,
) {
  const effectiveCap = mode === "ongrid" ? 0 : batteryCap;
  // Chạy 2 vòng để trạng thái pin lúc 00:00 nối tiếp thực tế từ 23:00 ngày hôm trước
  const warmup = run24hPass(mode, profile, blackoutWindow, effectiveCap, effectiveCap * 0.45);
  const { hours } = run24hPass(mode, profile, blackoutWindow, effectiveCap, warmup.endBattKwh);

  const totalPvPotential = hours.reduce((s, r) => s + r.pvPotentialKw, 0);
  const totalPvUsed = hours.reduce((s, r) => s + r.directPvToLoadKw + r.pvToBatteryKw, 0);
  const totalLoadDemand = hours.reduce((s, r) => s + r.loadDemandKw, 0);
  const nightDemandKwh = hours
    .filter((r) => r.hour >= 18 || r.hour <= 5)
    .reduce((s, r) => s + r.loadDemandKw, 0);
  const outageHoursCount = hours.filter((r) => r.powerLost).length;
  const utilizationPct = totalPvPotential > 0 ? Math.min(99, Math.round((totalPvUsed / totalPvPotential) * 100)) : 0;

  const effectiveTariff = profile === "family" ? 3350 : 3850;
  const savedKwh = hours.reduce((s, r) => s + r.directPvToLoadKw + r.batteryDischargeKw, 0);
  const dailySavingsVnd = Math.round(savedKwh * effectiveTariff);

  // Đề xuất dung lượng pin tối thiểu theo tải ban đêm (tính cả hệ số an toàn 85% DoD)
  const rawRecommended = nightDemandKwh / 0.82;
  const recommendedBatteryKwh =
    BATTERY_CHOICES.find((c) => c >= rawRecommended) ?? 20;

  return {
    hours,
    totalPvPotential: Number(totalPvPotential.toFixed(1)),
    totalLoadDemand: Number(totalLoadDemand.toFixed(1)),
    nightDemandKwh: Number(nightDemandKwh.toFixed(1)),
    utilizationPct,
    dailySavingsVnd,
    outageHoursCount,
    recommendedBatteryKwh,
  };
}

export function SolarOperationSimulator24h({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<SystemMode>("hybrid");
  const [profile, setProfile] = useState<UsageProfile>("family");
  const [batteryCap, setBatteryCap] = useState<number>(10);
  const [selectedHour, setSelectedHour] = useState<number>(12);
  const [blackoutWindow, setBlackoutWindow] = useState<BlackoutWindow>("none");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedHour((prev) => (prev + 1) % 24);
    }, 850);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const sim = useMemo(
    () => simulate24Hours(mode, profile, blackoutWindow, batteryCap),
    [mode, profile, blackoutWindow, batteryCap],
  );
  const current = sim.hours[selectedHour] ?? sim.hours[12];
  const modeMeta = SYSTEM_MODE_INFO[mode];

  // Tọa độ biểu đồ SVG 24h (viewBox 760 x 310 — tăng khoảng trống trên để không bao giờ trùng chữ)
  const W = 760;
  const H = 310;
  const padL = 44;
  const padR = 24;
  const padT = 50;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxY = mode === "offgrid" ? 5.5 : 5.0;

  const xAt = (h: number) => padL + (h / 23) * plotW;
  const yAt = (kw: number) => padT + plotH - (Math.min(Math.max(kw, 0), maxY) / maxY) * plotH;

  function updateHourFromPointer(clientX: number) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * W;
    const ratio = (svgX - padL) / plotW;
    const h = Math.round(Math.min(23, Math.max(0, ratio * 23)));
    setSelectedHour(h);
  }

  // Các lớp vùng màu PHÂN BIỆT RÕ 4 NGUỒN ĐIỆN dưới đường Tải tiêu thụ:
  // Lớp 1 (dưới cùng): 🟠 PV tự dùng trực tiếp (0 -> directPv)
  const directPvAreaPath =
    `M ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} ` +
    sim.hours.map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw).toFixed(1)}`).join(" ") +
    ` L ${xAt(23).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

  // Lớp 2 (xếp chồng trên PV trực tiếp): 🟢 Pin lưu trữ xả cấp tải (directPv -> directPv + batteryDischarge)
  const batteryDischargeAreaPath =
    sim.hours
      .map(
        (pt, i) =>
          `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw + pt.batteryDischargeKw).toFixed(1)}`,
      )
      .join(" ") +
    " " +
    [...sim.hours]
      .reverse()
      .map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw).toFixed(1)}`)
      .join(" ") +
    " Z";

  // Lớp 3 (xếp chồng trên Pin): 🟣 Điện mua từ lưới EVN (directPv + batt -> directPv + batt + grid)
  const gridImportAreaPath =
    sim.hours
      .map(
        (pt, i) =>
          `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(
            pt.directPvToLoadKw + pt.batteryDischargeKw + pt.gridImportKw,
          ).toFixed(1)}`,
      )
      .join(" ") +
    " " +
    [...sim.hours]
      .reverse()
      .map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw + pt.batteryDischargeKw).toFixed(1)}`)
      .join(" ") +
    " Z";

  // Lớp 4 (vùng nắng dư trên tải ban ngày): 🟠 sọc chéo — PV sạc vào Pin (Hybrid/Off-Grid) hoặc cắt bám tải (On-Grid)
  const pvSurplusAreaPath =
    sim.hours
      .map(
        (pt, i) =>
          `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(Math.max(pt.pvPotentialKw, pt.directPvToLoadKw)).toFixed(1)}`,
      )
      .join(" ") +
    " " +
    [...sim.hours]
      .reverse()
      .map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw).toFixed(1)}`)
      .join(" ") +
    " Z";

  // Đường cong nét liền cam (Điện mặt trời) & đường nét đứt xanh dương (Tải tiêu thụ)
  const pvLinePath = sim.hours
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(pt.pvPotentialKw).toFixed(1)}`)
    .join(" ");
  const loadLinePath = sim.hours
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(pt.loadDemandKw).toFixed(1)}`)
    .join(" ");

  const blackoutActive = blackoutWindow !== "none" && mode !== "offgrid";
  const scrubX = xAt(selectedHour);
  const pillX = Math.min(W - padR - 54, Math.max(padL + 54, scrubX));

  // Trạng thái luồng điện động Lumentree tại giờ đang chọn
  const pvFlowActive = current.pvActualKw > 0.05;
  const battCharging = mode !== "ongrid" && current.pvToBatteryKw > 0.05;
  const battDischarging = mode !== "ongrid" && current.batteryDischargeKw > 0.05;
  const gridFlowActive = mode !== "offgrid" && !current.isBlackout && current.gridImportKw > 0.05;
  const loadFlowActive = !current.powerLost && current.loadServedKw > 0.05;

  const showBatteryUpgradeCta =
    mode !== "ongrid" &&
    sim.outageHoursCount > 0 &&
    batteryCap < sim.recommendedBatteryKwh;

  return (
    <section
      id="mo-phong-24h"
      aria-labelledby="sim24h-heading"
      className={`section-auto scroll-mt-24 ${
        compact
          ? "border-y border-slate-200/80 bg-gradient-to-b from-slate-50/70 via-white to-blue-50/40 py-14 lg:py-16"
          : "bg-white py-12 lg:py-16"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Tiêu đề */}
        <div className="mb-7 text-center">
          <span className="section-eyebrow">
            <Sun className="h-3.5 w-3.5 text-amber-500" aria-hidden />
            Mô phỏng trực quan 24 giờ • Luồng điện động chuẩn Lumentree
          </span>
          <h2 id="sim24h-heading" className="section-title">
            Cách hệ thống Điện Mặt Trời vận hành &amp; chống mất điện suốt 24h
          </h2>
          <p className="section-subtitle">
            <strong>Kéo trực tiếp thanh thời gian ngay trên biểu đồ</strong> để quan sát dòng điện di chuyển giữa{" "}
            <span className="font-bold text-amber-600">Pin mặt trời</span>,{" "}
            <span className="font-bold text-emerald-600">Pin lưu trữ</span>,{" "}
            <span className="font-bold text-violet-600">Lưới EVN</span> và{" "}
            <span className="font-bold text-blue-700">Tải tiêu thụ</span> trong cả 3 mô hình{" "}
            <strong>On-Grid / Hybrid / Off-Grid</strong>.
          </p>
        </div>

        {/* Hàng 1: Chọn 3 kiểu hệ thống */}
        <div className="mb-4 grid gap-3 md:grid-cols-3" role="tablist" aria-label="Chọn loại hệ thống điện mặt trời">
          {(["ongrid", "hybrid", "offgrid"] as const).map((m) => {
            const info = SYSTEM_MODE_INFO[m];
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMode(m);
                  if (m === "offgrid" && batteryCap < 10) setBatteryCap(10);
                }}
                className={`flex flex-col rounded-2xl border-2 p-4 text-left transition ${
                  active
                    ? m === "hybrid"
                      ? "border-emerald-500 bg-emerald-50/70 shadow-md shadow-emerald-900/5"
                      : m === "ongrid"
                        ? "border-khoatom-blue bg-blue-50/70 shadow-md shadow-blue-900/5"
                        : "border-amber-500 bg-amber-50/70 shadow-md shadow-amber-900/5"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-slate-900">{info.shortTitle}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      m === "hybrid"
                        ? "bg-emerald-600 text-white"
                        : m === "ongrid"
                          ? "bg-khoatom-blue text-white"
                          : "bg-amber-600 text-white"
                    }`}
                  >
                    {info.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{info.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Hàng 2: Hồ sơ tải + Chọn dung lượng Pin (Hybrid/Off-Grid) + Nút mô phỏng MẤT ĐIỆN LƯỚI */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5">
          {/* Hồ sơ sử dụng điện */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Kiểu dùng điện:</span>
            <button
              type="button"
              onClick={() => setProfile("family")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                profile === "family"
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue"
              }`}
            >
              <Home className="h-3.5 w-3.5" aria-hidden />
              Hộ gia đình (tối 18h–22h)
            </button>
            <button
              type="button"
              onClick={() => setProfile("business")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                profile === "business"
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden />
              Kinh doanh / Xưởng (8h–17h)
            </button>
          </div>

          {/* Chọn dung lượng Pin lưu trữ khi ở Hybrid / Off-Grid để thử kịch bản cạn pin vs đủ pin */}
          {mode !== "ongrid" && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                <BatteryCharging className="h-3.5 w-3.5" aria-hidden />
                Pin lưu trữ:
              </span>
              {BATTERY_CHOICES.map((kwh) => (
                <button
                  key={kwh}
                  type="button"
                  onClick={() => setBatteryCap(kwh)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    batteryCap === kwh
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500"
                  }`}
                >
                  {kwh} kWh
                </button>
              ))}
            </div>
          )}

          {/* Nút mô phỏng Mất điện lưới */}
          <div className="flex flex-wrap items-center gap-2">
            {mode === "offgrid" ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                <Unplug className="h-3.5 w-3.5" aria-hidden />
                Không đấu lưới EVN (thử chọn pin 5–20 kWh)
              </span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (blackoutWindow === "none") {
                      setBlackoutWindow("evening");
                      setSelectedHour(20);
                    } else {
                      setBlackoutWindow("none");
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition ${
                    blackoutActive
                      ? "bg-khoatom-red text-white shadow-sm ring-2 ring-red-200"
                      : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                  }`}
                >
                  <ZapOff className="h-3.5 w-3.5" aria-hidden />
                  {blackoutActive ? "Đang mô phỏng: MẤT ĐIỆN LƯỚI" : "Thử mô phỏng: MẤT ĐIỆN LƯỚI EVN"}
                </button>

                {blackoutActive && (
                  <select
                    aria-label="Chọn khung giờ mất điện lưới"
                    value={blackoutWindow}
                    onChange={(e) => {
                      const v = e.target.value as BlackoutWindow;
                      setBlackoutWindow(v);
                      if (v === "noon") setSelectedHour(12);
                      if (v === "evening") setSelectedHour(20);
                    }}
                    className="rounded-xl border border-red-300 bg-white px-2.5 py-1.5 text-xs font-bold text-red-800 focus:outline-none"
                  >
                    <option value="evening">Cúp điện tối (18h–22h)</option>
                    <option value="noon">Cúp điện trưa nắng (11h–15h)</option>
                    <option value="all_day">Cúp điện cả ngày (24h)</option>
                  </select>
                )}
              </>
            )}
          </div>
        </div>

        {/* KHỐI CHÍNH: BIỂU ĐỒ 24H KÉO TRỰC TIẾP + MÔ HÌNH LUỒNG ĐIỆN ĐỘNG LUMENTREE */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
          {/* Header thanh điều khiển */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-900 px-5 py-3.5 text-white">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-emerald-600"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-white" />}
                {isPlaying ? "Tạm dừng" : "Chạy 24h"}
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-amber-300 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {String(selectedHour).padStart(2, "0")}:00
              </span>
              <span
                className={`text-xs font-semibold ${
                  current.powerLost ? "text-red-300" : "text-slate-200"
                }`}
              >
                {current.scenarioLabel}
              </span>
            </div>

            <div className="flex flex-wrap gap-1">
              {TIME_PRESETS.map((p) => (
                <button
                  key={p.hour}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedHour(p.hour);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                    Math.abs(selectedHour - p.hour) <= 1
                      ? "bg-khoatom-blue text-white ring-1 ring-sky-400"
                      : "bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  {p.range}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
            {/* CỘT TRÁI (7/12): ĐỒ THỊ 24H PHÂN MÀU 4 NGUỒN + KÉO TRỰC TIẾP TRÊN BIỂU ĐỒ */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>
                  <strong className="text-slate-900">Biểu đồ năng lượng 24 giờ</strong> — kéo trực tiếp thanh{" "}
                  <strong className="text-khoatom-blue">{String(selectedHour).padStart(2, "0")}:00</strong> trên biểu đồ
                  để xem từng giờ:
                </span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                  Đỉnh nắng ~{(PV_CURVE_24H[12] * (mode === "offgrid" ? 1.2 : 1)).toFixed(1)} kW (12h)
                </span>
              </div>

              {/* Biểu đồ SVG 24h hỗ trợ kéo trực tiếp bằng chuột & cảm ứng */}
              <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2 sm:p-3">
                <svg
                  ref={svgRef}
                  viewBox={`0 0 ${W} ${H}`}
                  className={`h-auto w-full touch-none select-none ${isDragging ? "cursor-grabbing" : "cursor-ew-resize"}`}
                  role="img"
                  aria-label="Biểu đồ 24 giờ phân màu nguồn điện mặt trời, pin lưu trữ, lưới EVN và phụ tải tiêu thụ"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setIsPlaying(false);
                    setIsDragging(true);
                    updateHourFromPointer(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (!isDragging) return;
                    updateHourFromPointer(e.clientX);
                  }}
                  onPointerUp={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setIsDragging(false);
                  }}
                  onPointerCancel={() => setIsDragging(false)}
                >
                  <defs>
                    <pattern
                      id="pvSurplusPattern"
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <line x1="0" y1="0" x2="0" y2="8" stroke="#f59e0b" strokeWidth="2.2" strokeOpacity="0.55" />
                    </pattern>
                    <pattern
                      id="powerOffPattern"
                      width="7"
                      height="7"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(-45)"
                    >
                      <rect width="7" height="7" fill="#fee2e2" fillOpacity="0.85" />
                      <line x1="0" y1="0" x2="0" y2="7" stroke="#dc2626" strokeWidth="2.2" strokeOpacity="0.65" />
                    </pattern>
                  </defs>

                  {/* Nền nhẹ khung giờ cao điểm */}
                  {profile === "family" ? (
                    <rect
                      x={xAt(18)}
                      y={padT}
                      width={xAt(22) - xAt(18)}
                      height={plotH}
                      fill="#f8fafc"
                      rx="4"
                    />
                  ) : (
                    <rect
                      x={xAt(8)}
                      y={padT}
                      width={xAt(17) - xAt(8)}
                      height={plotH}
                      fill="#f8fafc"
                      rx="4"
                    />
                  )}

                  {/* Đường lưới ngang Y (kW) */}
                  {[0, 1, 2, 3, 4, 5].map((kw) => {
                    if (kw > maxY) return null;
                    const y = yAt(kw);
                    return (
                      <g key={kw}>
                        <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                        <text x={padL - 8} y={y + 4} textAnchor="end" fill="#64748b" fontSize="11">
                          {kw}
                        </text>
                      </g>
                    );
                  })}
                  <text x={14} y={padT - 14} fill="#64748b" fontSize="11" fontWeight="700">
                    kW
                  </text>

                  {/* LỚP 4: 🟠 Sọc chéo — PV dư (Sạc pin ở Hybrid/Off-Grid hoặc Cắt bám tải ở On-Grid) */}
                  <path d={pvSurplusAreaPath} fill="url(#pvSurplusPattern)" />

                  {/* LỚP 1: 🟠 Cam đặc — Điện mặt trời tự dùng trực tiếp */}
                  <path d={directPvAreaPath} fill="#f59e0b" fillOpacity="0.82" />

                  {/* LỚP 2: 🟢 Xanh ngọc — Pin lưu trữ xả cấp tải */}
                  {mode !== "ongrid" && (
                    <path d={batteryDischargeAreaPath} fill="#10b981" fillOpacity="0.72" />
                  )}

                  {/* LỚP 3: 🟣 Tím — Điện mua từ Lưới EVN */}
                  {mode !== "offgrid" && (
                    <path d={gridImportAreaPath} fill="#8b5cf6" fillOpacity="0.45" />
                  )}

                  {/* LỚP CẢNH BÁO 🔴 Đỏ sọc chéo — ĐÚNG NHỮNG GIỜ BỊ MẤT ĐIỆN / QUÁ TẢI / HẾT PIN (OFF) */}
                  {sim.hours.map((pt) => {
                    if (!pt.powerLost) return null;
                    const colW = plotW / 23;
                    const x = Math.max(padL, xAt(pt.hour) - colW / 2);
                    const w = Math.min(W - padR - x, colW);
                    const topY = yAt(pt.loadDemandKw);
                    const h = yAt(0) - topY;
                    return (
                      <rect
                        key={`off-${pt.hour}`}
                        x={x}
                        y={topY}
                        width={w}
                        height={Math.max(h, 6)}
                        fill="url(#powerOffPattern)"
                        stroke="#dc2626"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Khung viền khung giờ đang MẤT ĐIỆN LƯỚI EVN (nếu bật) */}
                  {blackoutActive && (
                    <g>
                      {blackoutWindow === "evening" && (
                        <rect
                          x={xAt(18)}
                          y={padT}
                          width={xAt(22) - xAt(18)}
                          height={plotH}
                          fill="none"
                          stroke="#dc2626"
                          strokeWidth="1.6"
                          strokeDasharray="5 3"
                          rx="4"
                        />
                      )}
                      {blackoutWindow === "noon" && (
                        <rect
                          x={xAt(11)}
                          y={padT}
                          width={xAt(15) - xAt(11)}
                          height={plotH}
                          fill="none"
                          stroke="#dc2626"
                          strokeWidth="1.6"
                          strokeDasharray="5 3"
                          rx="4"
                        />
                      )}
                    </g>
                  )}

                  {/* Đường cong chính: 🟠 Điện mặt trời phát */}
                  <path d={pvLinePath} fill="none" stroke="#ea580c" strokeWidth="2.8" strokeLinejoin="round" />

                  {/* Đường nét đứt 🔵 Tải tiêu thụ */}
                  <path
                    d={loadLinePath}
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="2.8"
                    strokeDasharray="6 4"
                    strokeLinejoin="round"
                  />

                  {/* Nhãn trục X (0h – 24h) */}
                  {[0, 4, 8, 12, 16, 20, 23].map((h) => (
                    <text key={h} x={xAt(h)} y={H - 12} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                      {h === 23 ? "24h" : `${h}h`}
                    </text>
                  ))}

                  {/* THANH KÉO THỜI GIAN TRỰC TIẾP TRÊN BIỂU ĐỒ (KHÔNG TÁCH SLIDER RIÊNG) */}
                  <line
                    x1={scrubX}
                    y1={padT - 12}
                    x2={scrubX}
                    y2={H - padB + 4}
                    stroke="#003da5"
                    strokeWidth="2.4"
                  />
                  {/* Tay nắm kéo giờ ở đỉnh (Pill ◀ 14:00 ▶) — nằm hoàn toàn phía trên vùng vẽ, không trùng bất kỳ chữ nào */}
                  <g transform={`translate(${pillX - 48}, 8)`}>
                    <rect
                      width="96"
                      height="26"
                      rx="13"
                      fill={current.powerLost ? "#dc2626" : "#003da5"}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text x="48" y="17" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
                      ◀ {String(selectedHour).padStart(2, "0")}:00 ▶
                    </text>
                  </g>

                  {/* Nút tròn nắm kéo trên trục X */}
                  <circle
                    cx={scrubX}
                    cy={H - padB}
                    r="6.5"
                    fill="#ffffff"
                    stroke={current.powerLost ? "#dc2626" : "#003da5"}
                    strokeWidth="3"
                  />

                  {/* Điểm sáng trên đường PV & đường Tải tại giờ chọn */}
                  <circle cx={scrubX} cy={yAt(current.pvPotentialKw)} r="5" fill="#ea580c" stroke="#ffffff" strokeWidth="2" />
                  <circle cx={scrubX} cy={yAt(current.loadDemandKw)} r="5" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
                </svg>

                {/* Chú giải 5 màu rõ ràng tách biệt */}
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 px-2 pt-2.5 text-[11px] font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-4 rounded-xs bg-amber-500" /> Pin mặt trời (PV trực tiếp)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-4 rounded-xs border border-amber-400 bg-amber-100" />{" "}
                    {mode === "ongrid" ? "PV dư (cắt bám tải)" : "PV dư sạc vào Pin"}
                  </span>
                  {mode !== "ongrid" && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-4 rounded-xs bg-emerald-500" /> Pin lưu trữ (Xả dùng)
                    </span>
                  )}
                  {mode !== "offgrid" && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-4 rounded-xs bg-violet-500/65" /> Điện lưới EVN
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 border-t-2 border-dashed border-blue-700" /> Tải tiêu thụ
                  </span>
                  {sim.outageHoursCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 text-red-700">
                      <span className="h-2.5 w-4 rounded-xs border border-red-500 bg-red-200" /> Bị ngắt / Mất điện (OFF)
                    </span>
                  )}
                </div>
              </div>

              {/* Thanh cảnh báo nếu có giờ bị OFF (Mất điện lưới / Quá tải / Cạn pin Off-Grid) + Đề xuất nâng dung lượng Pin */}
              {sim.outageHoursCount > 0 && (
                <div className="mt-3 flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/85 p-3.5 text-xs text-red-950">
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <div>
                      <p className="font-extrabold text-red-800">
                        Phát hiện {sim.outageHoursCount} giờ bị ngắt điện (OFF toàn bộ) trong ngày!
                      </p>
                      <p className="mt-0.5 leading-relaxed text-red-900/90">
                        {mode === "ongrid"
                          ? "Hệ Hòa lưới ngắt hoàn toàn khi lưới EVN mất điện. Chuyển sang Hybrid có Pin lưu trữ để cấp điện liên tục không gián đoạn."
                          : `Nhu cầu dùng điện ban đêm (~${sim.nightDemandKwh} kWh) hoặc tải đỉnh vượt quá năng lượng nắng + pin ${batteryCap} kWh nên hệ thống tự ngắt bảo vệ. Đề xuất nâng dung lượng pin lưu trữ lên tối thiểu ${sim.recommendedBatteryKwh} kWh!`}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {mode === "ongrid" && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode("hybrid");
                          setBatteryCap(15);
                        }}
                        className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
                      >
                        Thử chuyển sang Hybrid 15 kWh →
                      </button>
                    )}
                    {showBatteryUpgradeCta && (
                      <button
                        type="button"
                        onClick={() => setBatteryCap(sim.recommendedBatteryKwh)}
                        className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
                      >
                        Nâng pin lên {sim.recommendedBatteryKwh} kWh ngay →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* CỘT PHẢI (5/12): MÔ HÌNH LUỒNG ĐIỆN ĐỘNG CHUẨN LUMENTREE.APP TẠI GIỜ ĐANG CHỌN */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
              {/* Sơ đồ luồng năng lượng động theo màu 4 thiết bị */}
              <div className="rounded-2xl border border-slate-200/90 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-slate-800 shadow-xs ring-1 ring-slate-200">
                    Mô hình luồng điện lúc {String(selectedHour).padStart(2, "0")}:00
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      current.powerLost
                        ? "bg-red-100 text-red-700 ring-1 ring-red-300"
                        : current.isBlackout
                          ? "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300"
                          : "bg-blue-50 text-khoatom-blue ring-1 ring-blue-200"
                    }`}
                  >
                    {current.powerLost ? (
                      <>
                        <AlertTriangle className="h-3 w-3" /> OFF TOÀN BỘ
                      </>
                    ) : current.isBlackout ? (
                      <>
                        <ShieldCheck className="h-3 w-3" /> UPS &lt;10ms
                      </>
                    ) : (
                      <>
                        <Zap className="h-3 w-3" /> Đang cấp tải
                      </>
                    )}
                  </span>
                </div>

                <svg
                  viewBox="0 0 460 288"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Mô hình luồng điện động giữa Tấm pin PV, Inverter, Pin lưu trữ, Lưới EVN và Tải tiêu thụ"
                >
                  {/* Đường ống nền tĩnh */}
                  <path d="M 98 72 L 190 144" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M 362 72 L 270 144" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M 98 216 L 190 144" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M 270 144 L 362 216" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />

                  {/* Luồng động 🟠: PV -> Inverter */}
                  {pvFlowActive && (
                    <path
                      d="M 98 72 L 190 144"
                      stroke="#f59e0b"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động 🟣: Lưới EVN -> Inverter */}
                  {gridFlowActive && (
                    <path
                      d="M 362 72 L 270 144"
                      stroke="#8b5cf6"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động 🟢: Inverter -> Pin (đang SẠC) */}
                  {battCharging && (
                    <path
                      d="M 190 144 L 98 216"
                      stroke="#10b981"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động 🟢: Pin -> Inverter (đang XẢ cấp tải) */}
                  {battDischarging && (
                    <path
                      d="M 98 216 L 190 144"
                      stroke="#10b981"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động 🔵: Inverter -> Tải tiêu thụ */}
                  {loadFlowActive && (
                    <path
                      d="M 270 144 L 362 216"
                      stroke="#1d4ed8"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Dấu X đỏ trên dây lưới nếu MẤT ĐIỆN EVN */}
                  {current.isBlackout && (
                    <g transform="translate(316, 108)">
                      <circle r="11" fill="#dc2626" />
                      <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                  )}

                  {/* Dấu X đỏ trên dây Tải nếu BỊ OFF */}
                  {current.powerLost && (
                    <g transform="translate(316, 180)">
                      <circle r="11" fill="#dc2626" />
                      <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                  )}

                  {/* TRUNG TÂM: INVERTER */}
                  <g transform="translate(178, 106)">
                    <rect
                      width="104"
                      height="76"
                      rx="16"
                      fill={current.powerLost ? "#7f1d1d" : "#0c224d"}
                      stroke={current.powerLost ? "#f87171" : "#38bdf8"}
                      strokeWidth="2.5"
                    />
                    <text x="52" y="26" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="700">
                      INVERTER
                    </text>
                    <text x="52" y="45" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">
                      {mode === "ongrid" ? "ON-GRID" : mode === "hybrid" ? "HYBRID" : "OFF-GRID"}
                    </text>
                    <text
                      x="52"
                      y="64"
                      textAnchor="middle"
                      fill={current.powerLost ? "#fca5a5" : "#34d399"}
                      fontSize="9.5"
                      fontWeight="800"
                    >
                      {current.powerLost ? "NGẮT BẢO VỆ" : current.isBlackout ? "CHẾ ĐỘ UPS" : "HOẠT ĐỘNG"}
                    </text>
                  </g>

                  {/* TRÊN TRÁI: 🟠 PIN MẶT TRỜI (PV) */}
                  <g transform="translate(10, 20)">
                    <rect
                      width="132"
                      height="82"
                      rx="14"
                      fill="#fffbeb"
                      stroke={pvFlowActive ? "#f59e0b" : "#cbd5e1"}
                      strokeWidth="2.2"
                    />
                    <text x="14" y="24" fill="#b45309" fontSize="10" fontWeight="800">
                      ☀ PIN MẶT TRỜI
                    </text>
                    <text x="14" y="50" fill="#0f172a" fontSize="19" fontWeight="900">
                      {current.pvActualKw.toFixed(1)} kW
                    </text>
                    <text x="14" y="69" fill="#92400e" fontSize="9.8" fontWeight="700">
                      {current.pvCurtailedKw > 0.2
                        ? `Cắt bám tải: ${current.pvCurtailedKw.toFixed(1)} kW`
                        : pvFlowActive
                          ? "Đang phát điện"
                          : "Không có nắng"}
                    </text>
                  </g>

                  {/* TRÊN PHẢI: 🟣 LƯỚI ĐIỆN EVN */}
                  <g transform="translate(318, 20)">
                    <rect
                      width="132"
                      height="82"
                      rx="14"
                      fill={current.isBlackout ? "#fef2f2" : mode === "offgrid" ? "#f8fafc" : "#f5f3ff"}
                      stroke={
                        current.isBlackout
                          ? "#dc2626"
                          : gridFlowActive
                            ? "#8b5cf6"
                            : "#cbd5e1"
                      }
                      strokeWidth="2.2"
                    />
                    <text
                      x="14"
                      y="24"
                      fill={current.isBlackout ? "#b91c1c" : "#6d28d9"}
                      fontSize="10"
                      fontWeight="800"
                    >
                      ⚡ LƯỚI ĐIỆN EVN
                    </text>
                    <text
                      x="14"
                      y="50"
                      fill={current.isBlackout ? "#dc2626" : "#0f172a"}
                      fontSize={current.isBlackout ? "15" : "19"}
                      fontWeight="900"
                    >
                      {mode === "offgrid"
                        ? "Không nối"
                        : current.isBlackout
                          ? "MẤT ĐIỆN"
                          : `${current.gridImportKw.toFixed(1)} kW`}
                    </text>
                    <text
                      x="14"
                      y="69"
                      fill={current.isBlackout ? "#b91c1c" : gridFlowActive ? "#6d28d9" : "#15803d"}
                      fontSize="9.8"
                      fontWeight="700"
                    >
                      {mode === "offgrid"
                        ? "100% độc lập"
                        : current.isBlackout
                          ? "Sự cố lưới EVN"
                          : gridFlowActive
                            ? "Đang mua lưới"
                            : "0 đ mua lưới"}
                    </text>
                  </g>

                  {/* DƯỚI TRÁI: 🟢 PIN LƯU TRỮ LITHIUM */}
                  <g transform="translate(10, 186)">
                    <rect
                      width="132"
                      height="86"
                      rx="14"
                      fill={mode === "ongrid" ? "#f8fafc" : "#ecfdf5"}
                      stroke={
                        current.offReason === "battery_depleted"
                          ? "#dc2626"
                          : battCharging || battDischarging
                            ? "#10b981"
                            : "#cbd5e1"
                      }
                      strokeWidth="2.2"
                    />
                    <text x="14" y="24" fill="#047857" fontSize="10" fontWeight="800">
                      🔋 PIN LƯU TRỮ
                    </text>
                    <text x="14" y="48" fill="#0f172a" fontSize="18" fontWeight="900">
                      {mode === "ongrid" ? "Không có" : `${current.socPct}%`}
                    </text>
                    {/* Thanh mức Pin SOC trực quan */}
                    {mode !== "ongrid" && (
                      <g transform="translate(14, 54)">
                        <rect width="104" height="7" rx="3.5" fill="#d1fae5" />
                        <rect
                          width={Math.max(6, Math.round((current.socPct / 100) * 104))}
                          height="7"
                          rx="3.5"
                          fill={current.socPct <= 15 ? "#dc2626" : "#10b981"}
                        />
                      </g>
                    )}
                    <text
                      x="14"
                      y="76"
                      fill={current.offReason === "battery_depleted" ? "#dc2626" : "#047857"}
                      fontSize="9.6"
                      fontWeight="700"
                    >
                      {mode === "ongrid"
                        ? "Chỉ bám tải ban ngày"
                        : current.offReason === "battery_depleted"
                          ? "CẠN PIN (Ngưỡng 12%)"
                          : battCharging
                            ? `Đang sạc +${current.pvToBatteryKw.toFixed(1)} kW`
                            : battDischarging
                              ? `Đang xả -${current.batteryDischargeKw.toFixed(1)} kW`
                              : `Gói ${batteryCap} kWh · Chờ`}
                    </text>
                  </g>

                  {/* DƯỚI PHẢI: 🔵 TẢI TIÊU THỤ */}
                  <g transform="translate(318, 186)">
                    <rect
                      width="132"
                      height="86"
                      rx="14"
                      fill={current.powerLost ? "#fef2f2" : "#eff6ff"}
                      stroke={current.powerLost ? "#dc2626" : "#1d4ed8"}
                      strokeWidth="2.2"
                    />
                    <text
                      x="14"
                      y="24"
                      fill={current.powerLost ? "#b91c1c" : "#1d4ed8"}
                      fontSize="10"
                      fontWeight="800"
                    >
                      🏠 TẢI SỬ DỤNG
                    </text>
                    <text
                      x="14"
                      y="50"
                      fill={current.powerLost ? "#dc2626" : "#0f172a"}
                      fontSize="19"
                      fontWeight="900"
                    >
                      {current.loadServedKw.toFixed(1)} kW
                    </text>
                    <text
                      x="14"
                      y="71"
                      fill={current.powerLost ? "#b91c1c" : "#1e40af"}
                      fontSize="9.6"
                      fontWeight="700"
                    >
                      {current.powerLost
                        ? `OFF (Cần ${current.loadDemandKw.toFixed(1)} kW)`
                        : `Đủ 100% tải (${current.loadDemandKw.toFixed(1)} kW)`}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Giải thích chi tiết tình huống tại giờ đang xem */}
              <div
                className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                  current.powerLost
                    ? "border-red-200 bg-red-50/70 text-red-950"
                    : "border-blue-100 bg-blue-50/60 text-slate-700"
                }`}
              >
                <p className={`font-extrabold ${current.powerLost ? "text-red-800" : "text-khoatom-blue"}`}>
                  Giải thích lúc {String(selectedHour).padStart(2, "0")}:00 ({modeMeta.title}):
                </p>
                <p className="mt-1">{current.explanation}</p>
              </div>
            </div>
          </div>

          {/* BANNER TỔNG KẾT TIẾT KIỆM CẢ NGÀY */}
          <div className="border-t border-amber-200/80 bg-gradient-to-r from-amber-50/80 via-white to-emerald-50/80 px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs leading-relaxed text-slate-800 sm:text-sm">
                Sản lượng nắng{" "}
                <strong className="text-amber-700">~{sim.totalPvPotential} kWh/ngày</strong> • Tận dụng{" "}
                <strong className="text-emerald-700">~{sim.utilizationPct}%</strong> ≈{" "}
                <strong className="text-khoatom-red">
                  tiết kiệm ~{sim.dailySavingsVnd.toLocaleString("vi-VN")} đ/ngày
                </strong>{" "}
                <span className="text-slate-600">
                  (~{((sim.dailySavingsVnd * 30) / 1_000_000).toFixed(2)} triệu/tháng theo QĐ 2892)
                </span>
                {(blackoutActive || mode === "offgrid") && (
                  <span
                    className={`ml-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      sim.outageHoursCount > 0 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {sim.outageHoursCount > 0
                      ? `Gián đoạn ${sim.outageHoursCount} giờ (OFF)`
                      : "0 giờ gián đoạn suốt 24h"}
                  </span>
                )}
              </p>

              <Link
                href="/bao-gia#uoc-tinh-nhanh"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-khoatom-blue px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy"
              >
                <Calculator className="h-3.5 w-3.5" aria-hidden />
                Tính riêng cho hóa đơn nhà bạn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
