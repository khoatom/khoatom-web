"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BatteryCharging,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  Home,
  Pause,
  Play,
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
  directPvToLoadKw: number; // PV cấp trực tiếp tải
  pvToBatteryKw: number; // PV sạc vào pin
  pvCurtailedKw: number; // PV bị cắt bám tải (On-grid hoặc pin đầy)
  batteryDischargeKw: number; // Pin xả cấp tải
  gridImportKw: number; // Mua thêm lưới EVN
  socPct: number; // % Pin cuối giờ
  isBlackout: boolean;
  powerLost: boolean; // Mất điện hoàn toàn tại tải
  scenarioLabel: string;
  explanation: string;
};

// Đường cong phát điện mặt trời chuẩn ngày nắng (hệ 5 kWp — đỉnh ~4,4 kW lúc 12h, tổng ~20 kWh/ngày)
const PV_CURVE_24H = [
  0, 0, 0, 0, 0, 0,
  0.15, 0.55, 1.35, 2.35, 3.4, 4.15,
  4.4, 4.25, 3.65, 2.75, 1.55, 0.55,
  0.05, 0, 0, 0, 0, 0,
];

// Hồ sơ tải Hộ gia đình đi làm ban ngày (dùng mạnh 18h–22h, tổng ~21 kWh/ngày — sát Hình 2)
const FAMILY_LOAD_24H = [
  0.55, 0.5, 0.45, 0.45, 0.48, 0.6,
  1.15, 1.35, 0.72, 0.55, 0.52, 0.62,
  0.75, 0.62, 0.52, 0.58, 0.75, 1.55,
  2.85, 3.85, 3.65, 2.75, 1.65, 0.85,
];

// Hồ sơ tải Kinh doanh / Văn phòng / Xưởng (dùng mạnh 08h–17h, tổng ~28 kWh/ngày)
const BUSINESS_LOAD_24H = [
  0.4, 0.4, 0.4, 0.4, 0.4, 0.5,
  0.8, 1.6, 2.9, 3.5, 3.8, 3.9,
  3.4, 3.7, 3.8, 3.5, 2.8, 1.8,
  1.2, 1.0, 0.8, 0.6, 0.5, 0.45,
];

const TIME_PRESETS: { hour: number; label: string; range: string }[] = [
  { hour: 2, label: "Đêm khuya", range: "00h–05h" },
  { hour: 7, label: "Sáng sớm", range: "06h–09h" },
  { hour: 12, label: "Trưa nắng đỉnh", range: "10h–14h" },
  { hour: 16, label: "Chiều muộn", range: "15h–17h" },
  { hour: 20, label: "Tối cao điểm", range: "18h–22h" },
  { hour: 23, label: "Cuối ngày", range: "22h–24h" },
];

const SYSTEM_MODE_INFO: Record<
  SystemMode,
  {
    title: string;
    shortTitle: string;
    subtitle: string;
    badge: string;
    batteryKwh: number;
    accent: string;
  }
> = {
  ongrid: {
    title: "Hòa lưới bám tải (On-Grid)",
    shortTitle: "1. Hòa lưới (On-Grid)",
    subtitle: "Không dùng pin lưu trữ • Tối ưu vốn đầu tư ban đầu",
    badge: "Bám tải Zero-Export",
    batteryKwh: 0,
    accent: "blue",
  },
  hybrid: {
    title: "Có pin lưu trữ (Hybrid + UPS)",
    shortTitle: "2. Hybrid (Pin lưu trữ)",
    subtitle: "Sạc ban ngày – xả ban đêm • Chống cúp điện tức thì <10ms",
    badge: "Tận dụng ~95% PV + UPS",
    batteryKwh: 10.2,
    accent: "emerald",
  },
  offgrid: {
    title: "Hệ thống Độc lập (Off-Grid)",
    shortTitle: "3. Độc lập (Off-Grid)",
    subtitle: "Không cần lưới điện EVN • Tự chủ 100% cho rẫy, đảo, trang trại",
    badge: "0% Lưới EVN · 24/24h",
    batteryKwh: 15.0,
    accent: "amber",
  },
};

function isHourInBlackout(hour: number, window: BlackoutWindow): boolean {
  if (window === "none") return false;
  if (window === "all_day") return true;
  if (window === "noon") return hour >= 11 && hour <= 15;
  if (window === "evening") return hour >= 18 && hour <= 22;
  return false;
}

function simulate24Hours(
  mode: SystemMode,
  profile: UsageProfile,
  blackoutWindow: BlackoutWindow,
): {
  hours: HourlyState[];
  totalPvPotential: number;
  totalPvUsed: number;
  totalLoadDemand: number;
  totalLoadServed: number;
  totalGridImport: number;
  utilizationPct: number;
  dailySavingsVnd: number;
  outageHoursCount: number;
} {
  const loadProfile = profile === "family" ? FAMILY_LOAD_24H : BUSINESS_LOAD_24H;
  // Off-grid có công suất dàn pin lớn hơn 25% để đảm bảo tự chủ 100% không lưới EVN
  const pvScale = mode === "offgrid" ? 1.25 : 1.0;
  const batteryCap = mode === "hybrid" ? 10.2 : mode === "offgrid" ? 16.0 : 0;
  const minSocKwh = batteryCap * 0.12;
  // Bắt đầu ngày mới (00:00) với pin còn dư từ tối hôm trước
  let battKwh = mode === "hybrid" ? batteryCap * 0.42 : mode === "offgrid" ? batteryCap * 0.55 : 0;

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
    let powerLost = false;
    let scenarioLabel = "";
    let explanation = "";

    if (mode === "ongrid") {
      if (blackout) {
        // Tiêu chuẩn an toàn chống phát ngược lưới Anti-Islanding (IEC 62116)
        pvActual = 0;
        pvCurtailed = pvPotential;
        loadServed = 0;
        powerLost = true;
        scenarioLabel = "Mất điện lưới — Inverter ngừng phát an toàn";
        explanation =
          "Hệ Hòa lưới không có pin lưu trữ bắt buộc ngắt theo chuẩn an toàn Anti-Islanding (chống phát ngược lên đường dây EVN khi thợ điện sửa chữa). Toàn bộ thiết bị trong nhà bị mất điện cho tới khi lưới có lại.";
      } else {
        directPvToLoad = Math.min(pvPotential, loadDemand);
        pvActual = directPvToLoad;
        pvCurtailed = Math.max(0, pvPotential - directPvToLoad);
        gridImport = Math.max(0, loadDemand - directPvToLoad);

        if (pvPotential <= 0.05) {
          scenarioLabel = "Ban đêm — Dùng 100% điện lưới EVN";
          explanation =
            "Không có ánh nắng và không có pin lưu trữ, toàn bộ phụ tải ban đêm (điều hòa, chiếu sáng, nấu ăn) mua từ lưới EVN.";
        } else if (pvCurtailed > 0.3) {
          scenarioLabel = "Nắng mạnh — Bám tải cắt giảm điện dư";
          explanation = `Tấm pin có thể phát ${pvPotential.toFixed(1)} kW nhưng nhà chỉ dùng ${loadDemand.toFixed(1)} kW. Biến tần tự động bám tải (Zero-Export) cắt bỏ ${pvCurtailed.toFixed(1)} kW điện dư vì không có pin lưu trữ.`;
        } else {
          scenarioLabel = "Ban ngày — PV tự dùng trực tiếp + bù lưới";
          explanation = `Điện mặt trời cấp trực tiếp ${directPvToLoad.toFixed(1)} kW cho phụ tải, giảm trực tiếp lượng điện mua từ EVN.`;
        }
      }
    } else if (mode === "hybrid") {
      directPvToLoad = Math.min(pvPotential, loadDemand);
      const surplus = Math.max(0, pvPotential - directPvToLoad);
      const deficit = Math.max(0, loadDemand - directPvToLoad);

      // Sạc phần nắng dư vào pin Lithium
      if (surplus > 0 && battKwh < batteryCap) {
        const room = batteryCap - battKwh;
        pvToBattery = Math.min(surplus, room / 0.94, 4.5);
        battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
      }
      pvActual = directPvToLoad + pvToBattery;
      pvCurtailed = Math.max(0, pvPotential - pvActual);

      // Xả pin bù tải thiếu (hoặc dự phòng UPS khi mất điện lưới!)
      if (deficit > 0) {
        const available = Math.max(0, battKwh - minSocKwh);
        const maxDischarge = Math.min(deficit, available * 0.94, 5.0);
        batteryDischarge = maxDischarge;
        battKwh = Math.max(minSocKwh, battKwh - maxDischarge / 0.94);
        const stillNeeded = Math.max(0, deficit - batteryDischarge);

        if (blackout) {
          gridImport = 0;
          loadServed = directPvToLoad + batteryDischarge;
          powerLost = loadServed < loadDemand * 0.25;
        } else {
          gridImport = stillNeeded;
          loadServed = loadDemand;
        }
      }

      if (blackout) {
        scenarioLabel = "Mất điện lưới — UPS Hybrid cấp điện liên tục (<10ms)";
        explanation =
          pvPotential > 0.2
            ? `Lưới EVN đang CÚP ĐIỆN nhưng hệ Hybrid tự cô lập lưới an toàn trong <10ms! Tấm pin (${pvActual.toFixed(1)} kW) kết hợp Pin Lithium tiếp tục cấp điện mượt cho tủ lạnh, Wi-Fi, camera, máy lạnh — KHÔNG GIÁN ĐOẠN.`
            : `Lưới EVN đang CÚP ĐIỆN buổi tối nhưng Pin Lithium (còn ${Math.round((battKwh / batteryCap) * 100)}%) tự động xả ${batteryDischarge.toFixed(1)} kW qua cổng Backup (<10ms), hộ gia đình & kinh doanh sinh hoạt bình thường.`;
      } else if (pvToBattery > 0.2) {
        scenarioLabel = "Nắng đỉnh — Vừa cấp tải vừa SẠC ĐẦY PIN";
        explanation = `Tấm pin phát ${pvActual.toFixed(1)} kW: cấp trực tiếp ${directPvToLoad.toFixed(1)} kW cho tải và nạp ${pvToBattery.toFixed(1)} kW điện dư vào pin Lithium (SOC đạt ${Math.round((battKwh / batteryCap) * 100)}%) để dành xả buổi tối.`;
      } else if (batteryDischarge > 0.15) {
        scenarioLabel = "Chiều tối / Đêm — XẢ PIN LITHIUM dùng điện miễn phí";
        explanation = `Pin Lithium xả ${batteryDischarge.toFixed(1)} kW cấp cho phụ tải giờ cao điểm (còn ${Math.round((battKwh / batteryCap) * 100)}% pin), gần như 0đ mua điện lưới EVN.`;
      } else {
        scenarioLabel = "Ổn định — PV & Lưới phối hợp thông minh";
        explanation = "Hệ Hybrid bám tải tối ưu, bảo vệ ắc-quy ở ngưỡng an toàn (SOC ≥ 12%) và sẵn sàng dự phòng khi mất lưới.";
      }
    } else {
      // Off-grid: 100% độc lập, không có lưới EVN
      directPvToLoad = Math.min(pvPotential, loadDemand);
      const surplus = Math.max(0, pvPotential - directPvToLoad);
      const deficit = Math.max(0, loadDemand - directPvToLoad);

      if (surplus > 0 && battKwh < batteryCap) {
        const room = batteryCap - battKwh;
        pvToBattery = Math.min(surplus, room / 0.94, 5.5);
        battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
      }
      pvActual = directPvToLoad + pvToBattery;
      pvCurtailed = Math.max(0, pvPotential - pvActual);

      if (deficit > 0) {
        const available = Math.max(0, battKwh - minSocKwh);
        batteryDischarge = Math.min(deficit, available * 0.94, 5.5);
        battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
      }
      gridImport = 0;
      loadServed = Math.min(loadDemand, directPvToLoad + batteryDischarge);
      powerLost = loadServed < loadDemand * 0.3;

      if (pvToBattery > 0.2) {
        scenarioLabel = "Độc lập ban ngày — PV cấp tải & nạp đầy Pin lưu trữ";
        explanation = `Hệ Off-Grid hoàn toàn không cần lưới điện EVN: tấm pin cấp tải ${directPvToLoad.toFixed(1)} kW và nạp ${pvToBattery.toFixed(1)} kW vào cụm pin Lithium ${batteryCap} kWh.`;
      } else {
        scenarioLabel = "Độc lập ban đêm — 100% Pin Lithium tự cấp điện";
        explanation = `Không phụ thuộc lưới điện quốc gia: cụm pin Lithium xả ${batteryDischarge.toFixed(1)} kW nuôi toàn bộ trang trại/nhà vườn suốt đêm (SOC còn ${Math.round((battKwh / batteryCap) * 100)}%).`;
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
      socPct: batteryCap > 0 ? Math.round((battKwh / batteryCap) * 100) : 0,
      isBlackout: blackout,
      powerLost,
      scenarioLabel,
      explanation,
    });
  }

  const totalPvPotential = hours.reduce((s, r) => s + r.pvPotentialKw, 0);
  const totalPvUsed = hours.reduce((s, r) => s + r.directPvToLoadKw + r.pvToBatteryKw, 0);
  const totalLoadDemand = hours.reduce((s, r) => s + r.loadDemandKw, 0);
  const totalLoadServed = hours.reduce((s, r) => s + r.loadServedKw, 0);
  const totalGridImport = hours.reduce((s, r) => s + r.gridImportKw, 0);
  const outageHoursCount = hours.filter((r) => r.powerLost).length;
  const utilizationPct = totalPvPotential > 0 ? Math.min(99, Math.round((totalPvUsed / totalPvPotential) * 100)) : 0;

  // Đơn giá điện tiết kiệm bình quân (cắt bậc cao QĐ 2892 + VAT 8%): ~3.350 đ/kWh gia đình, ~3.850 đ/kWh kinh doanh
  const effectiveTariff = profile === "family" ? 3350 : 3850;
  const savedKwh = hours.reduce((s, r) => s + r.directPvToLoadKw + r.batteryDischargeKw, 0);
  const dailySavingsVnd = Math.round(savedKwh * effectiveTariff);

  return {
    hours,
    totalPvPotential: Number(totalPvPotential.toFixed(1)),
    totalPvUsed: Number(totalPvUsed.toFixed(1)),
    totalLoadDemand: Number(totalLoadDemand.toFixed(1)),
    totalLoadServed: Number(totalLoadServed.toFixed(1)),
    totalGridImport: Number(totalGridImport.toFixed(1)),
    utilizationPct,
    dailySavingsVnd,
    outageHoursCount,
  };
}

export function SolarOperationSimulator24h({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<SystemMode>("hybrid");
  const [profile, setProfile] = useState<UsageProfile>("family");
  const [selectedHour, setSelectedHour] = useState<number>(12);
  const [blackoutWindow, setBlackoutWindow] = useState<BlackoutWindow>("none");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedHour((prev) => (prev + 1) % 24);
    }, 850);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const sim = useMemo(() => simulate24Hours(mode, profile, blackoutWindow), [mode, profile, blackoutWindow]);
  const current = sim.hours[selectedHour] ?? sim.hours[12];
  const modeMeta = SYSTEM_MODE_INFO[mode];

  // Tọa độ biểu đồ SVG 24h (viewBox 760 x 290)
  const W = 760;
  const H = 290;
  const padL = 44;
  const padR = 20;
  const padT = 34;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxY = mode === "offgrid" ? 6.0 : 5.0;

  const xAt = (h: number) => padL + (h / 23) * plotW;
  const yAt = (kw: number) => padT + plotH - (Math.min(kw, maxY) / maxY) * plotH;

  // Các đường cong SVG
  const pvLinePath = sim.hours
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(pt.pvPotentialKw).toFixed(1)}`)
    .join(" ");

  const loadLinePath = sim.hours
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(pt.loadDemandKw).toFixed(1)}`)
    .join(" ");

  // Vùng cam đặc: PV tự dùng trực tiếp ban ngày
  const directPvAreaPath =
    `M ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} ` +
    sim.hours.map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw).toFixed(1)}`).join(" ") +
    ` L ${xAt(23).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

  // Vùng sọc chéo cam: Điện PV dư trên đường trực tiếp (sạc pin ở Hybrid/Off-Grid, hoặc cắt bám tải ở On-Grid)
  const surplusPvAreaPath =
    sim.hours
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(pt.pvPotentialKw).toFixed(1)}`)
      .join(" ") +
    " " +
    [...sim.hours]
      .reverse()
      .map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw).toFixed(1)}`)
      .join(" ") +
    " Z";

  // Vùng xanh ngọc: Pin xả ra dùng buổi tối / ban đêm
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

  const blackoutActive = blackoutWindow !== "none" && mode !== "offgrid";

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
            Mô phỏng trực quan hoạt động 24 giờ &amp; Tình huống mất điện
          </span>
          <h2 id="sim24h-heading" className="section-title">
            Cách hệ thống Điện Mặt Trời vận hành &amp; tiết kiệm điện suốt 24h
          </h2>
          <p className="section-subtitle">
            So sánh trực quan 3 mô hình <strong>Hòa lưới bám tải (On-Grid)</strong>,{" "}
            <strong>Có pin lưu trữ (Hybrid)</strong> và <strong>Độc lập (Off-Grid)</strong> — kéo thanh thời gian
            0h–24h hoặc bật chế độ <strong>Mất điện lưới EVN</strong> để kiểm chứng khả năng cấp điện không gián đoạn.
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
                onClick={() => setMode(m)}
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

        {/* Hàng 2: Chọn thói quen dùng điện + Mô phỏng MẤT ĐIỆN LƯỚI */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5">
          {/* Hồ sơ tải */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Kiểu sử dụng điện:</span>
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
              Hộ gia đình (dùng nhiều 18h–22h)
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
              Kinh doanh / Văn phòng (8h–17h)
            </button>
          </div>

          {/* Nút mô phỏng Mất điện lưới */}
          <div className="flex flex-wrap items-center gap-2">
            {mode === "offgrid" ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                <Unplug className="h-3.5 w-3.5" aria-hidden />
                Hệ Độc lập: Không đấu lưới EVN (miễn nhiễm mất điện)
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
                  {blackoutActive ? "Đang mô phỏng: MẤT ĐIỆN LƯỚI EVN" : "Thử mô phỏng: MẤT ĐIỆN LƯỚI EVN"}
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

        {/* Khối chính: Biểu đồ 24h + Luồng năng lượng tại giờ chọn */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
          {/* Thanh điều khiển thời gian 24h */}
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
              <span className="text-xs font-semibold text-slate-200">{current.scenarioLabel}</span>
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
            {/* CỘT TRÁI (7/12): ĐỒ THỊ 24H PHONG CÁCH TRỰC QUAN NHƯ HÌNH 2 */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <p className="mb-2 text-xs leading-relaxed text-slate-600">
                {profile === "family" ? (
                  <>
                    <strong>Kịch bản Hộ gia đình:</strong> Ban ngày cả nhà đi làm dùng ít, điện dồn mạnh lúc{" "}
                    <strong>18h–22h</strong>.{" "}
                    {mode === "hybrid"
                      ? "Ban ngày pin Lithium tự động nạp đầy từ phần nắng dư, tối xả ra chạy thiết bị → tận dụng ~95% sản lượng."
                      : mode === "ongrid"
                        ? "Không có pin lưu trữ nên phần nắng dư buổi trưa bị cắt bám tải (không tích trữ cho buổi tối)."
                        : "Hệ Độc lập tích trữ điện vào cụm pin dung lượng lớn, cấp điện 24/24h không cần dây lưới EVN."}
                  </>
                ) : (
                  <>
                    <strong>Kịch bản Kinh doanh / Văn phòng / Xưởng:</strong> Phụ tải tiêu thụ cao ngay trong khung giờ
                    nắng <strong>08h–17h</strong>. Điện mặt trời cấp thẳng cho máy móc, điều hòa giúp cắt đỉnh giá điện
                    giờ cao điểm EVN.
                  </>
                )}
              </p>

              {/* Biểu đồ SVG 24h tương tác */}
              <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2 sm:p-3">
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Biểu đồ 24 giờ phát điện mặt trời, sạc xả pin lưu trữ và phụ tải tiêu thụ"
                >
                  <defs>
                    <pattern
                      id="pvSurplusHatch"
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <line x1="0" y1="0" x2="0" y2="8" stroke="#fb923c" strokeWidth="2.4" strokeOpacity="0.6" />
                    </pattern>
                    <pattern
                      id="outageHatch"
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(-45)"
                    >
                      <line x1="0" y1="0" x2="0" y2="8" stroke="#ef4444" strokeWidth="2.5" strokeOpacity="0.35" />
                    </pattern>
                  </defs>

                  {/* Vùng nền nhấn khung giờ dùng nhiều */}
                  {profile === "family" ? (
                    <g>
                      <rect
                        x={xAt(18)}
                        y={padT}
                        width={xAt(23) - xAt(18)}
                        height={plotH}
                        fill="#f1f5f9"
                        rx="4"
                      />
                      <text x={xAt(20.5)} y={padT + 16} textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">
                        tối — dùng nhiều
                      </text>
                    </g>
                  ) : (
                    <g>
                      <rect
                        x={xAt(8)}
                        y={padT}
                        width={xAt(17) - xAt(8)}
                        height={plotH}
                        fill="#eff6ff"
                        rx="4"
                      />
                      <text x={xAt(12.5)} y={padT + 16} textAnchor="middle" fill="#1d4ed8" fontSize="11" fontWeight="700">
                        giờ làm việc — dùng nhiều
                      </text>
                    </g>
                  )}

                  {/* Vùng đánh dấu khung giờ đang MẤT ĐIỆN LƯỚI */}
                  {blackoutActive && (
                    <g>
                      {blackoutWindow === "evening" && (
                        <rect
                          x={xAt(18)}
                          y={padT}
                          width={xAt(22) - xAt(18)}
                          height={plotH}
                          fill={mode === "ongrid" ? "url(#outageHatch)" : "#ecfdf5"}
                          stroke={mode === "ongrid" ? "#ef4444" : "#10b981"}
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                          rx="4"
                        />
                      )}
                      {blackoutWindow === "noon" && (
                        <rect
                          x={xAt(11)}
                          y={padT}
                          width={xAt(15) - xAt(11)}
                          height={plotH}
                          fill={mode === "ongrid" ? "url(#outageHatch)" : "#ecfdf5"}
                          stroke={mode === "ongrid" ? "#ef4444" : "#10b981"}
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                          rx="4"
                        />
                      )}
                      {blackoutWindow === "all_day" && (
                        <rect
                          x={padL}
                          y={padT}
                          width={plotW}
                          height={plotH}
                          fill={mode === "ongrid" ? "url(#outageHatch)" : "#ecfdf5"}
                          fillOpacity="0.45"
                        />
                      )}
                    </g>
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
                  <text x={14} y={padT - 12} fill="#64748b" fontSize="11" fontWeight="700">
                    kW
                  </text>

                  {/* Vùng sọc chéo cam: PV dư (Sạc vào pin hoặc Bị cắt bám tải) */}
                  <path d={surplusPvAreaPath} fill="url(#pvSurplusHatch)" />

                  {/* Vùng cam đặc: PV tự dùng trực tiếp ban ngày */}
                  <path d={directPvAreaPath} fill="#f97316" fillOpacity="0.9" />

                  {/* Vùng xanh ngọc: Pin Lithium xả dùng ban đêm (Hybrid / Off-Grid) */}
                  {mode !== "ongrid" && (
                    <path d={batteryDischargeAreaPath} fill="#10b981" fillOpacity="0.28" />
                  )}

                  {/* Đường cong chính: Điện mặt trời phát */}
                  <path d={pvLinePath} fill="none" stroke="#ea580c" strokeWidth="3" strokeLinejoin="round" />

                  {/* Đường nét đứt đỏ: Tải tiêu thụ */}
                  <path
                    d={loadLinePath}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2.6"
                    strokeDasharray="6 5"
                    strokeLinejoin="round"
                  />

                  {/* Chú thích trên biểu đồ giống Hình 2 */}
                  <text x={xAt(12)} y={yAt(PV_CURVE_24H[12] * (mode === "offgrid" ? 1.25 : 1)) - 10} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">
                    đỉnh ~{(PV_CURVE_24H[12] * (mode === "offgrid" ? 1.25 : 1)).toFixed(1)} kW (trưa quang mây)
                  </text>

                  {mode !== "ongrid" && profile === "family" && (
                    <g>
                      {/* Mũi tên cong Sạc vào pin -> Xả ra sử dụng */}
                      <path
                        d={`M ${xAt(13.2)} ${yAt(2.8)} Q ${xAt(16.2)} ${yAt(3.9)} ${xAt(19.5)} ${yAt(2.7)}`}
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth="2"
                        strokeDasharray="5 4"
                      />
                      <rect
                        x={xAt(15.2)}
                        y={yAt(3.85)}
                        width="76"
                        height="22"
                        rx="6"
                        fill="#0f172a"
                      />
                      <text x={xAt(15.2) + 38} y={yAt(3.85) + 14.5} textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="800">
                        🔋 Sạc → Xả
                      </text>
                      <text x={xAt(20.5)} y={yAt(1.3)} textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800">
                        Xả pin sử dụng
                      </text>
                    </g>
                  )}

                  {mode === "ongrid" && profile === "family" && (
                    <text x={xAt(12)} y={yAt(2.3)} textAnchor="middle" fill="#9a3412" fontSize="10.5" fontWeight="800">
                      Nắng dư bị cắt bám tải
                    </text>
                  )}

                  {/* Nhãn trục X (0h, 4h, 8h, 12h, 16h, 20h, 24h) */}
                  {[0, 4, 8, 12, 16, 20, 23].map((h) => (
                    <text key={h} x={xAt(h)} y={H - 10} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                      {h === 23 ? "24h" : `${h}h`}
                    </text>
                  ))}

                  {/* Vạch chỉ giờ đang chọn */}
                  <line
                    x1={xAt(selectedHour)}
                    y1={padT}
                    x2={xAt(selectedHour)}
                    y2={H - padB}
                    stroke="#003da5"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <circle cx={xAt(selectedHour)} cy={yAt(current.pvPotentialKw)} r="5.5" fill="#ea580c" stroke="#ffffff" strokeWidth="2" />
                  <circle cx={xAt(selectedHour)} cy={yAt(current.loadDemandKw)} r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />

                  {/* Vùng click trực tiếp lên từng giờ trên biểu đồ */}
                  {sim.hours.map((pt) => (
                    <rect
                      key={pt.hour}
                      x={xAt(pt.hour) - plotW / 46}
                      y={padT}
                      width={plotW / 23}
                      height={plotH}
                      fill="transparent"
                      className="cursor-pointer"
                      onClick={() => {
                        setIsPlaying(false);
                        setSelectedHour(pt.hour);
                      }}
                    />
                  ))}
                </svg>

                {/* Chú giải màu biểu đồ */}
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 px-2 pt-2 text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-4 rounded-xs bg-orange-500" /> PV tự dùng trực tiếp
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-4 rounded-xs border border-orange-400 bg-orange-100" />{" "}
                    {mode === "ongrid" ? "PV dư (cắt bám tải)" : "PV dư sạc vào Pin"}
                  </span>
                  {mode !== "ongrid" && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-4 rounded-xs bg-emerald-400/50" /> Pin xả dùng buổi tối
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 border-t-2 border-dashed border-red-600" /> Tải tiêu thụ
                  </span>
                </div>
              </div>

              {/* Thanh trượt chọn chính xác 0h – 23h */}
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Kéo để xem từng giờ trong ngày (00:00 – 23:00):</span>
                  <span className="text-khoatom-blue tabular-nums">
                    Đang xem: {String(selectedHour).padStart(2, "0")}:00
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={23}
                  step={1}
                  value={selectedHour}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setSelectedHour(Number(e.target.value));
                  }}
                  aria-label="Chọn giờ trong ngày từ 0 đến 23"
                  className="h-2 w-full cursor-pointer accent-khoatom-blue"
                />
              </div>
            </div>

            {/* CỘT PHẢI (5/12): SƠ ĐỒ TRẠNG THÁI THỜI GIAN THỰC TẠI GIỜ ĐANG CHỌN */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {/* Cảnh báo hoặc xác nhận trạng thái khi mất điện lưới */}
              {current.isBlackout && (
                <div
                  className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs ${
                    current.powerLost
                      ? "border-red-300 bg-red-50 text-red-900"
                      : "border-emerald-300 bg-emerald-50 text-emerald-950"
                  }`}
                >
                  {current.powerLost ? (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  ) : (
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  <div>
                    <p className="font-extrabold uppercase">
                      {current.powerLost
                        ? "Cảnh báo: Nhà bị MẤT ĐIỆN (Hệ On-Grid ngắt an toàn)"
                        : "An toàn tuyệt đối: Hệ Hybrid đang cấp điện UPS <10ms"}
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {current.powerLost
                        ? "Lưới EVN mất điện nên Inverter Hòa lưới bắt buộc ngừng phát. Nâng cấp sang hệ Hybrid có Pin lưu trữ để gia đình & kinh doanh không bị gián đoạn."
                        : "Lưới EVN bên ngoài đang cúp điện, nhưng toàn bộ tủ lạnh, Wi-Fi, camera, điều hòa vẫn chạy êm bằng điện mặt trời & Pin Lithium!"}
                    </p>
                  </div>
                </div>
              )}

              {/* 4 Thẻ thông số tức thời tại giờ selectedHour */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                  <p className="flex items-center gap-1 text-[11px] font-bold text-amber-800">
                    <Sun className="h-3.5 w-3.5" aria-hidden /> Điện mặt trời phát
                  </p>
                  <p className="mt-1 text-xl font-black text-slate-900 tabular-nums">
                    {current.pvActualKw.toFixed(1)} kW
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {current.pvCurtailedKw > 0.2
                      ? `Cắt bám tải: ${current.pvCurtailedKw.toFixed(1)} kW`
                      : current.pvToBatteryKw > 0.1
                        ? `Nạp pin: +${current.pvToBatteryKw.toFixed(1)} kW`
                        : "Tự dùng trực tiếp"}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-3 ${
                    current.powerLost
                      ? "border-red-300 bg-red-50"
                      : "border-blue-200 bg-blue-50/60"
                  }`}
                >
                  <p className="flex items-center gap-1 text-[11px] font-bold text-khoatom-blue">
                    <Zap className="h-3.5 w-3.5" aria-hidden /> Tải sử dụng
                  </p>
                  <p
                    className={`mt-1 text-xl font-black tabular-nums ${
                      current.powerLost ? "text-red-600" : "text-slate-900"
                    }`}
                  >
                    {current.loadServedKw.toFixed(1)} kW
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600">
                    {current.powerLost
                      ? "GIÁN ĐOẠN (Mất điện)"
                      : `Đáp ứng 100% nhu cầu (${current.loadDemandKw.toFixed(1)} kW)`}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                  <p className="flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                    <BatteryCharging className="h-3.5 w-3.5" aria-hidden /> Pin lưu trữ Lithium
                  </p>
                  <p className="mt-1 text-xl font-black text-slate-900 tabular-nums">
                    {mode === "ongrid" ? "Không có" : `${current.socPct}%`}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    {mode === "ongrid"
                      ? "Chỉ hòa lưới ban ngày"
                      : current.pvToBatteryKw > 0.1
                        ? `Đang sạc +${current.pvToBatteryKw.toFixed(1)} kW`
                        : current.batteryDischargeKw > 0.1
                          ? `Đang xả -${current.batteryDischargeKw.toFixed(1)} kW`
                          : `Dung lượng ${modeMeta.batteryKwh} kWh`}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-3 ${
                    mode === "offgrid"
                      ? "border-amber-200 bg-amber-50/60"
                      : current.isBlackout
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="flex items-center gap-1 text-[11px] font-bold text-slate-700">
                    {current.isBlackout ? (
                      <ZapOff className="h-3.5 w-3.5 text-red-600" aria-hidden />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 text-khoatom-green" aria-hidden />
                    )}
                    Lưới điện EVN
                  </p>
                  <p
                    className={`mt-1 text-xl font-black tabular-nums ${
                      current.isBlackout ? "text-red-600" : "text-slate-900"
                    }`}
                  >
                    {mode === "offgrid"
                      ? "0 kW"
                      : current.isBlackout
                        ? "MẤT ĐIỆN"
                        : `${current.gridImportKw.toFixed(1)} kW`}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {mode === "offgrid"
                      ? "Không đấu nối lưới"
                      : current.isBlackout
                        ? "Đường dây EVN gặp sự cố"
                        : current.gridImportKw <= 0.05
                          ? "0 đ mua lưới giờ này"
                          : "Bù tải từ lưới EVN"}
                  </p>
                </div>
              </div>

              {/* Giải thích chi tiết tình huống đang xảy ra */}
              <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 text-xs leading-relaxed text-slate-700">
                <p className="font-extrabold text-khoatom-blue">
                  Tình huống lúc {String(selectedHour).padStart(2, "0")}:00 ({modeMeta.title}):
                </p>
                <p className="mt-1.5">{current.explanation}</p>
              </div>

              {/* So sánh nhanh 3 kiểu hệ thống */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-[11px]">
                <p className="mb-2 font-extrabold text-slate-800 uppercase">So sánh nhanh 3 kiểu hệ thống</p>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-600">• Hòa lưới (On-Grid):</span>
                    <span className="font-bold text-slate-800">Rẻ nhất · Hoàn vốn ~3–4 năm · Mất điện ngừng phát</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-700">• Hybrid (Pin lưu trữ):</span>
                    <span className="font-bold text-emerald-800">Dùng cả đêm · Chống cúp điện &lt;10ms · Phổ biến nhất</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-amber-800">• Độc lập (Off-Grid):</span>
                    <span className="font-bold text-amber-900">100% không lưới EVN · Rẫy, đảo, trạm bơm xa lưới</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BANNER TỔNG KẾT TIẾT KIỆM CẢ NGÀY (Y HỆT KHUNG DƯỚI HÌNH 2) */}
          <div className="border-t border-amber-200/80 bg-gradient-to-r from-amber-50/80 via-white to-emerald-50/80 px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs leading-relaxed text-slate-800 sm:text-sm">
                Sản lượng nắng{" "}
                <strong className="text-khoatom-blue">~{sim.totalPvPotential} kWh/ngày</strong> •{" "}
                {mode === "hybrid"
                  ? "Pin che buổi tối → tận dụng "
                  : mode === "offgrid"
                    ? "Tự chủ độc lập 24/24h → tận dụng "
                    : "Tự dùng trực tiếp ban ngày → tận dụng "}
                <strong className="text-emerald-700">~{sim.utilizationPct}%</strong> sản lượng ≈{" "}
                <strong className="text-khoatom-red">
                  tiết kiệm ~{sim.dailySavingsVnd.toLocaleString("vi-VN")} đ/ngày
                </strong>{" "}
                <span className="text-slate-600">
                  (~{((sim.dailySavingsVnd * 30) / 1_000_000).toFixed(2)} triệu/tháng theo QĐ 2892)
                </span>
                {blackoutActive && (
                  <span
                    className={`ml-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      sim.outageHoursCount > 0 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {sim.outageHoursCount > 0
                      ? `Gián đoạn ${sim.outageHoursCount} giờ khi mất điện`
                      : "0 giờ gián đoạn khi mất điện EVN"}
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
