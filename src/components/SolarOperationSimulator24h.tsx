"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BatteryCharging,
  Calculator,
  Clock,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sun,
  Unplug,
  Zap,
  ZapOff,
} from "lucide-react";
import {
  SIM_BATTERY_PRESETS,
  simulateSolar24h,
  type BlackoutWindow,
  type HourlyState,
  type SystemMode,
} from "@/lib/solar-simulation";

const PV_KWP_PRESETS = [3, 5, 8, 10, 15, 20, 30] as const;
const DAYTIME_PCT_PRESETS = [30, 40, 50, 60, 75] as const;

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

export function SolarOperationSimulator24h({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<SystemMode>("hybrid");
  const [pvKwp, setPvKwp] = useState<number>(5);
  const [batteryCap, setBatteryCap] = useState<number>(10);
  const [daytimePct, setDaytimePct] = useState<number>(40);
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
    () =>
      simulateSolar24h({
        mode,
        pvKwp,
        batteryKwh: mode === "ongrid" ? 0 : batteryCap,
        daytimePct,
        blackoutWindow,
      }),
    [mode, pvKwp, batteryCap, daytimePct, blackoutWindow],
  );

  const current = sim.hours[selectedHour] ?? sim.hours[12];
  const modeMeta = SYSTEM_MODE_INFO[mode];

  // Tọa độ biểu đồ SVG 24h (viewBox 760 x 315)
  const W = 760;
  const H = 315;
  const padL = 46;
  const padR = 24;
  const padT = 50;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxY = Math.max(4, Math.ceil(sim.peakKw * 1.18));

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

  const linePath = (getter: (pt: HourlyState) => number) =>
    sim.hours.map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(getter(pt)).toFixed(1)}`).join(" ");

  const areaPath = (getter: (pt: HourlyState) => number) =>
    `M ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} ` +
    sim.hours.map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(getter(pt)).toFixed(1)}`).join(" ") +
    ` L ${xAt(23).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

  // 4 đường đồ thị tách biệt màu sắc (PV 🟠, Pin lưu trữ 🟢, Lưới EVN 🟣, Tải sử dụng 🔵)
  const pvLinePath = linePath((pt) => pt.pvPotentialKw);
  const directPvAreaPath = areaPath((pt) => pt.directPvToLoadKw);
  const pvSurplusAreaPath =
    sim.hours
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(Math.max(pt.pvPotentialKw, pt.directPvToLoadKw)).toFixed(1)}`)
      .join(" ") +
    " " +
    [...sim.hours]
      .reverse()
      .map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(pt.directPvToLoadKw).toFixed(1)}`)
      .join(" ") +
    " Z";

  const batteryLinePath = linePath((pt) => pt.batteryDischargeKw);
  const batteryAreaPath = areaPath((pt) => pt.batteryDischargeKw);

  const gridLinePath = linePath((pt) => pt.gridImportKw);
  const gridAreaPath = areaPath((pt) => pt.gridImportKw);

  const loadLinePath = linePath((pt) => pt.loadDemandKw);

  // Tỷ lệ cơ cấu nguồn cấp tải trong ngày (Biểu đồ thanh ngang đi kèm)
  const totalLoad = Math.max(sim.totalLoadDemand, 0.1);
  const pvDirectPct = Math.round((sim.totalDirectPvKwh / totalLoad) * 100);
  const battPct = Math.round((sim.totalBatteryDischargeKwh / totalLoad) * 100);
  const gridPct = Math.round((sim.totalGridImportKwh / totalLoad) * 100);
  const unmetPct = Math.max(0, 100 - pvDirectPct - battPct - gridPct);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Number((maxY * f).toFixed(1)));
  const blackoutActive = blackoutWindow !== "none" && mode !== "offgrid";
  const scrubX = xAt(selectedHour);
  const pillX = Math.min(W - padR - 54, Math.max(padL + 54, scrubX));

  // Luồng điện động Lumentree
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
          ? "border-y border-white/20 bg-transparent py-12 lg:py-14"
          : "bg-white py-10 lg:py-14"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Tiêu đề */}
        <div
          className={`mb-6 text-center ${
            compact
              ? "rounded-3xl border border-white/75 bg-white/90 p-5 shadow-lg backdrop-blur-md sm:p-6"
              : ""
          }`}
        >
          <span className="section-eyebrow">
            <Sun className="h-3.5 w-3.5 text-amber-500" aria-hidden />
            Mô phỏng 24 giờ • 4 Đường đồ thị công suất &amp; Luồng điện động Lumentree
          </span>
          <h2 id="sim24h-heading" className="section-title">
            Cách hệ thống Điện Mặt Trời vận hành theo từng loại hình lắp đặt
          </h2>
          <p className="section-subtitle">
            Tùy chỉnh trực tiếp <strong>Công suất Pin mặt trời (kWp)</strong>,{" "}
            <strong>Dung lượng Pin lưu trữ (kWh)</strong> và <strong>% dùng điện ban ngày</strong>, kéo thanh thời gian
            ngay trên biểu đồ để quan sát 4 đường công suất &amp; kịch bản mất điện lưới EVN.
          </p>
        </div>

        {/* Hàng 1: Chọn 3 kiểu hệ thống lắp đặt */}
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
                className={`flex flex-col rounded-2xl border-2 p-3.5 text-left transition ${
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
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{info.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Hàng 2: 03 TÙY CHỌN TƯƠNG TÁC (Công suất kWp • Pin lưu trữ kWh • % Dùng điện ban ngày) + Mô phỏng mất điện */}
        <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/85 p-4 lg:grid-cols-12">
          {/* Tùy chọn 1: Công suất pin mặt trời lắp đặt */}
          <div className="rounded-xl border border-amber-200/80 bg-white p-3 lg:col-span-4">
            <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-amber-800">
              <span className="inline-flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                1. Công suất Pin mặt trời
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-900 tabular-nums">{pvKwp} kWp</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PV_KWP_PRESETS.map((kwp) => (
                <button
                  key={kwp}
                  type="button"
                  onClick={() => {
                    setPvKwp(kwp);
                    if (mode !== "ongrid" && batteryCap < kwp) {
                      const nextBatt = SIM_BATTERY_PRESETS.find((b) => b >= kwp * 1.4) ?? 30;
                      setBatteryCap(nextBatt);
                    }
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    pvKwp === kwp
                      ? "bg-amber-500 text-white shadow-xs"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400"
                  }`}
                >
                  {kwp} kWp
                </button>
              ))}
            </div>
          </div>

          {/* Tùy chọn 2: Dung lượng Pin lưu trữ */}
          <div className="rounded-xl border border-emerald-200/80 bg-white p-3 lg:col-span-4">
            <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-emerald-800">
              <span className="inline-flex items-center gap-1.5">
                <BatteryCharging className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
                2. Dung lượng Pin lưu trữ
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-900 tabular-nums">
                {mode === "ongrid" ? "0 kWh (Hòa lưới)" : `${batteryCap} kWh`}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setMode("ongrid")}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                  mode === "ongrid"
                    ? "bg-khoatom-blue text-white shadow-xs"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-blue"
                }`}
              >
                0 kWh
              </button>
              {SIM_BATTERY_PRESETS.map((kwh) => (
                <button
                  key={kwh}
                  type="button"
                  onClick={() => {
                    setBatteryCap(kwh);
                    if (mode === "ongrid") setMode("hybrid");
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    mode !== "ongrid" && batteryCap === kwh
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500"
                  }`}
                >
                  {kwh} kWh
                </button>
              ))}
            </div>
          </div>

          {/* Tùy chọn 3: % Sử dụng điện ban ngày */}
          <div className="rounded-xl border border-blue-200/80 bg-white p-3 lg:col-span-4">
            <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-khoatom-blue">
              <span className="inline-flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5" aria-hidden />
                3. Tỷ lệ dùng ban ngày (6h–18h)
              </span>
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-khoatom-blue tabular-nums">
                {daytimePct}% ngày / {100 - daytimePct}% đêm
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {DAYTIME_PCT_PRESETS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setDaytimePct(pct)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    daytimePct === pct
                      ? "bg-khoatom-blue text-white shadow-xs"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-blue"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {/* Hàng phụ: Mô phỏng MẤT ĐIỆN LƯỚI EVN */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5 lg:col-span-12">
            <span className="text-xs font-semibold text-slate-600">
              Tải ngày đang mô phỏng: <strong className="text-slate-900">~{sim.totalLoadDemand} kWh/ngày</strong> (ban
              đêm ~{sim.nightDemandKwh} kWh) • Sản lượng nắng:{" "}
              <strong className="text-amber-700">~{sim.totalPvPotential} kWh/ngày</strong>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {mode === "offgrid" ? (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                  <Unplug className="h-3.5 w-3.5" aria-hidden />
                  Off-Grid: Không đấu lưới EVN (thử đổi Pin 5–20 kWh để xem kịch bản cạn pin đêm)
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
        </div>

        {/* KHỐI CHÍNH: BIỂU ĐỒ 4 ĐƯỜNG CÔNG SUẤT KÉO TRỰC TIẾP + MÔ HÌNH LUỒNG ĐIỆN ĐỘNG LUMENTREE */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
          {/* Header thời gian */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-900 px-5 py-3 text-white">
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
                className={`khoatom-hide-mobile text-xs font-semibold ${current.powerLost ? "text-red-300" : "text-slate-200"}`}
              >
                {current.scenarioLabel}
              </span>
            </div>

            <div className="khoatom-hide-mobile flex flex-wrap gap-1">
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
            {/* CỘT TRÁI (7/12): ĐỒ THỊ 4 ĐƯỜNG CÔNG SUẤT + BIỂU ĐỒ CƠ CẤU NGUỒN ĐIỆN ĐI KÈM */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-7">
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    <strong className="text-slate-900">Biểu đồ 4 đường công suất (kW)</strong> — kéo trực tiếp thanh{" "}
                    <strong className="text-khoatom-blue">{String(selectedHour).padStart(2, "0")}:00</strong> trên đồ
                    thị:
                  </span>
                  <span className="khoatom-hide-mobile rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                    Đỉnh nắng ~{(pvKwp * 0.82).toFixed(1)} kW (12h)
                  </span>
                </div>

                {/* Biểu đồ SVG 24h tương tác kéo trực tiếp */}
                <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2 sm:p-3">
                  <svg
                    ref={svgRef}
                    viewBox={`0 0 ${W} ${H}`}
                    className={`h-auto w-full touch-none select-none ${isDragging ? "cursor-grabbing" : "cursor-ew-resize"}`}
                    role="img"
                    aria-label="Biểu đồ 4 đường công suất 24 giờ: Pin mặt trời, Pin lưu trữ, Lưới EVN và Tải tiêu thụ"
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
                        id="pvSurplusPatternV2"
                        width="8"
                        height="8"
                        patternUnits="userSpaceOnUse"
                        patternTransform="rotate(45)"
                      >
                        <line x1="0" y1="0" x2="0" y2="8" stroke="#f59e0b" strokeWidth="2" strokeOpacity="0.45" />
                      </pattern>
                      <pattern
                        id="powerOffPatternV2"
                        width="7"
                        height="7"
                        patternUnits="userSpaceOnUse"
                        patternTransform="rotate(-45)"
                      >
                        <rect width="7" height="7" fill="#fee2e2" fillOpacity="0.85" />
                        <line x1="0" y1="0" x2="0" y2="7" stroke="#dc2626" strokeWidth="2.2" strokeOpacity="0.65" />
                      </pattern>
                    </defs>

                    {/* Vùng nền nhẹ khung giờ cao điểm */}
                    <rect
                      x={daytimePct <= 50 ? xAt(18) : xAt(8)}
                      y={padT}
                      width={daytimePct <= 50 ? xAt(22) - xAt(18) : xAt(17) - xAt(8)}
                      height={plotH}
                      fill="#f8fafc"
                      rx="4"
                    />

                    {/* Lưới ngang Y */}
                    {yTicks.map((kw) => {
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

                    {/* Vùng nền mờ nhẹ cho 3 nguồn điện để dễ quan sát diện tích tiết kiệm */}
                    {mode !== "offgrid" && <path d={gridAreaPath} fill="#8b5cf6" fillOpacity="0.16" />}
                    {mode !== "ongrid" && <path d={batteryAreaPath} fill="#10b981" fillOpacity="0.20" />}
                    <path d={pvSurplusAreaPath} fill="url(#pvSurplusPatternV2)" />
                    <path d={directPvAreaPath} fill="#f59e0b" fillOpacity="0.22" />

                    {/* Vùng cảnh báo đỏ sọc chéo cho các giờ bị OFF */}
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
                          fill="url(#powerOffPatternV2)"
                          stroke="#dc2626"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Khung viền khung giờ mất điện EVN */}
                    {blackoutActive && (blackoutWindow === "evening" || blackoutWindow === "noon") && (
                      <rect
                        x={blackoutWindow === "evening" ? xAt(18) : xAt(11)}
                        y={padT}
                        width={blackoutWindow === "evening" ? xAt(22) - xAt(18) : xAt(15) - xAt(11)}
                        height={plotH}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth="1.5"
                        strokeDasharray="5 3"
                        rx="4"
                      />
                    )}

                    {/* 4 ĐƯỜNG ĐỒ THỊ CÔNG SUẤT RÕ NÉT */}
                    {/* 🟣 Đường 1: Công suất điện lấy từ Lưới EVN */}
                    {mode !== "offgrid" && (
                      <path d={gridLinePath} fill="none" stroke="#7c3aed" strokeWidth="2.4" strokeLinejoin="round" />
                    )}
                    {/* 🟢 Đường 2: Công suất từ Pin lưu trữ xả cấp tải */}
                    {mode !== "ongrid" && (
                      <path d={batteryLinePath} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round" />
                    )}
                    {/* 🟠 Đường 3: Công suất từ Pin mặt trời (PV) */}
                    <path d={pvLinePath} fill="none" stroke="#ea580c" strokeWidth="2.8" strokeLinejoin="round" />
                    {/* 🔵 Đường 4: Công suất Tải tiêu thụ */}
                    <path
                      d={loadLinePath}
                      fill="none"
                      stroke="#1d4ed8"
                      strokeWidth="2.8"
                      strokeDasharray="6 4"
                      strokeLinejoin="round"
                    />

                    {/* Trục X (0h – 24h) */}
                    {[0, 4, 8, 12, 16, 20, 23].map((h) => (
                      <text key={h} x={xAt(h)} y={H - 12} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                        {h === 23 ? "24h" : `${h}h`}
                      </text>
                    ))}

                    {/* THANH KÉO THỜI GIAN TRỰC TIẾP TRÊN ĐỒ THỊ */}
                    <line x1={scrubX} y1={padT - 12} x2={scrubX} y2={H - padB + 4} stroke="#003da5" strokeWidth="2.2" />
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
                    <circle
                      cx={scrubX}
                      cy={H - padB}
                      r="6"
                      fill="#ffffff"
                      stroke={current.powerLost ? "#dc2626" : "#003da5"}
                      strokeWidth="3"
                    />

                    {/* 4 điểm định vị trực tiếp trên 4 đường công suất */}
                    {mode !== "offgrid" && (
                      <circle cx={scrubX} cy={yAt(current.gridImportKw)} r="4.5" fill="#7c3aed" stroke="#fff" strokeWidth="1.8" />
                    )}
                    {mode !== "ongrid" && (
                      <circle cx={scrubX} cy={yAt(current.batteryDischargeKw)} r="4.5" fill="#059669" stroke="#fff" strokeWidth="1.8" />
                    )}
                    <circle cx={scrubX} cy={yAt(current.pvPotentialKw)} r="4.8" fill="#ea580c" stroke="#fff" strokeWidth="1.8" />
                    <circle cx={scrubX} cy={yAt(current.loadDemandKw)} r="4.8" fill="#1d4ed8" stroke="#fff" strokeWidth="1.8" />
                  </svg>

                  {/* Chú giải 4 đường công suất */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 px-2 pt-2 text-[11px] font-semibold text-slate-700">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1 w-4 rounded-full bg-orange-600" /> Pin mặt trời PV ({current.pvActualKw.toFixed(1)} kW)
                    </span>
                    {mode !== "ongrid" && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1 w-4 rounded-full bg-emerald-600" /> Pin lưu trữ ({current.batteryDischargeKw.toFixed(1)} kW xả)
                      </span>
                    )}
                    {mode !== "offgrid" && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1 w-4 rounded-full bg-violet-600" /> Lưới EVN ({current.gridImportKw.toFixed(1)} kW)
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-0.5 w-4 border-t-2 border-dashed border-blue-700" /> Tải sử dụng ({current.loadDemandKw.toFixed(1)} kW)
                    </span>
                    {sim.outageHoursCount > 0 && (
                      <span className="inline-flex items-center gap-1.5 text-red-700">
                        <span className="h-2.5 w-4 rounded-xs border border-red-500 bg-red-200" /> Mất điện (OFF)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* BIỂU ĐỒ ĐI KÈM: CƠ CẤU NGUỒN CẤP TẢI CẢ NGÀY (%) & MỨC PIN SOC 24H */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 text-xs">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-800">
                    Cơ cấu nguồn cấp điện cho tải trong 24 giờ ({sim.totalLoadDemand} kWh/ngày):
                  </span>
                  <span className="font-bold text-emerald-700">Tự chủ năng lượng xanh: {sim.autonomyPct}%</span>
                </div>
                <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                  {pvDirectPct > 0 && (
                    <div
                      style={{ width: `${pvDirectPct}%` }}
                      className="bg-amber-500 transition-all duration-300"
                      title={`PV trực tiếp: ${pvDirectPct}%`}
                    />
                  )}
                  {battPct > 0 && (
                    <div
                      style={{ width: `${battPct}%` }}
                      className="bg-emerald-500 transition-all duration-300"
                      title={`Pin lưu trữ: ${battPct}%`}
                    />
                  )}
                  {gridPct > 0 && (
                    <div
                      style={{ width: `${gridPct}%` }}
                      className="bg-violet-500 transition-all duration-300"
                      title={`Điện lưới EVN: ${gridPct}%`}
                    />
                  )}
                  {unmetPct > 0 && (
                    <div
                      style={{ width: `${unmetPct}%` }}
                      className="bg-red-500 transition-all duration-300"
                      title={`Gián đoạn OFF: ${unmetPct}%`}
                    />
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600">
                  <span className="text-amber-700">● PV trực tiếp: {pvDirectPct}% ({sim.totalDirectPvKwh} kWh)</span>
                  {mode !== "ongrid" && (
                    <span className="text-emerald-700">● Pin lưu trữ: {battPct}% ({sim.totalBatteryDischargeKwh} kWh)</span>
                  )}
                  {mode !== "offgrid" && (
                    <span className="text-violet-700">● Lưới EVN: {gridPct}% ({sim.totalGridImportKwh} kWh)</span>
                  )}
                  {unmetPct > 0 && (
                    <span className="text-red-700">● Mất điện OFF: {unmetPct}% ({sim.totalUnmetKwh} kWh)</span>
                  )}
                </div>
              </div>

              {/* Cảnh báo OFF & đề xuất nâng dung lượng pin */}
              {sim.outageHoursCount > 0 && (
                <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/85 p-3.5 text-xs text-red-950">
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <div>
                      <p className="font-extrabold text-red-800">
                        Có {sim.outageHoursCount} giờ bị ngắt điện (OFF toàn bộ) trong ngày!
                      </p>
                      <p className="mt-0.5 leading-relaxed text-red-900/90">
                        {mode === "ongrid"
                          ? "Hệ Hòa lưới tự ngắt khi lưới EVN mất điện. Chuyển sang Hybrid có Pin lưu trữ để cấp điện liên tục không gián đoạn."
                          : `Tải ban đêm (~${sim.nightDemandKwh} kWh) hoặc tải đỉnh vượt quá nắng + pin ${batteryCap} kWh nên hệ thống ngắt bảo vệ. Đề xuất nâng pin lên tối thiểu ${sim.recommendedBatteryKwh} kWh!`}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {mode === "ongrid" && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode("hybrid");
                          setBatteryCap(sim.recommendedBatteryKwh);
                        }}
                        className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
                      >
                        Chuyển Hybrid {sim.recommendedBatteryKwh} kWh →
                      </button>
                    )}
                    {showBatteryUpgradeCta && (
                      <button
                        type="button"
                        onClick={() => setBatteryCap(sim.recommendedBatteryKwh)}
                        className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
                      >
                        Nâng pin lên {sim.recommendedBatteryKwh} kWh →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* CỘT PHẢI (5/12): MÔ HÌNH LUỒNG ĐIỆN ĐỘNG LUMENTREE + GIẢI THÍCH TÌNH HUỐNG */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/90 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-slate-800 shadow-xs ring-1 ring-slate-200">
                    Luồng điện động lúc {String(selectedHour).padStart(2, "0")}:00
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
                  <path d="M 98 72 L 190 144" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M 362 72 L 270 144" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M 98 216 L 190 144" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M 270 144 L 362 216" stroke="#e2e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />

                  {pvFlowActive && (
                    <path d="M 98 72 L 190 144" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" className="animate-energy-flow" />
                  )}
                  {gridFlowActive && (
                    <path d="M 362 72 L 270 144" stroke="#7c3aed" strokeWidth="5" fill="none" strokeLinecap="round" className="animate-energy-flow" />
                  )}
                  {battCharging && (
                    <path d="M 190 144 L 98 216" stroke="#10b981" strokeWidth="5" fill="none" strokeLinecap="round" className="animate-energy-flow" />
                  )}
                  {battDischarging && (
                    <path d="M 98 216 L 190 144" stroke="#10b981" strokeWidth="5" fill="none" strokeLinecap="round" className="animate-energy-flow" />
                  )}
                  {loadFlowActive && (
                    <path d="M 270 144 L 362 216" stroke="#1d4ed8" strokeWidth="5" fill="none" strokeLinecap="round" className="animate-energy-flow" />
                  )}

                  {current.isBlackout && (
                    <g transform="translate(316, 108)">
                      <circle r="11" fill="#dc2626" />
                      <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                  )}
                  {current.powerLost && (
                    <g transform="translate(316, 180)">
                      <circle r="11" fill="#dc2626" />
                      <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                  )}

                  {/* INVERTER */}
                  <g transform="translate(178, 106)">
                    <rect
                      width="104"
                      height="76"
                      rx="16"
                      fill={current.powerLost ? "#7f1d1d" : "#0c224d"}
                      stroke={current.powerLost ? "#f87171" : "#38bdf8"}
                      strokeWidth="2.5"
                    />
                    <text x="52" y="25" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="700">
                      INVERTER {pvKwp}kW
                    </text>
                    <text x="52" y="45" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">
                      {mode === "ongrid" ? "ON-GRID" : mode === "hybrid" ? "HYBRID" : "OFF-GRID"}
                    </text>
                    <text x="52" y="64" textAnchor="middle" fill={current.powerLost ? "#fca5a5" : "#34d399"} fontSize="9.5" fontWeight="800">
                      {current.powerLost ? "NGẮT BẢO VỆ" : current.isBlackout ? "CHẾ ĐỘ UPS" : "HOẠT ĐỘNG"}
                    </text>
                  </g>

                  {/* 🟠 PIN MẶT TRỜI */}
                  <g transform="translate(10, 20)">
                    <rect width="132" height="82" rx="14" fill="#fffbeb" stroke={pvFlowActive ? "#f59e0b" : "#cbd5e1"} strokeWidth="2.2" />
                    <text x="14" y="24" fill="#b45309" fontSize="10" fontWeight="800">
                      ☀ PIN MẶT TRỜI
                    </text>
                    <text x="14" y="50" fill="#0f172a" fontSize="19" fontWeight="900">
                      {current.pvActualKw.toFixed(1)} kW
                    </text>
                    <text x="14" y="69" fill="#92400e" fontSize="9.6" fontWeight="700">
                      {current.pvCurtailedKw > 0.2
                        ? `Cắt bám tải: ${current.pvCurtailedKw.toFixed(1)} kW`
                        : pvFlowActive
                          ? `Dàn ${pvKwp} kWp đang phát`
                          : "Không có nắng"}
                    </text>
                  </g>

                  {/* 🟣 LƯỚI ĐIỆN EVN */}
                  <g transform="translate(318, 20)">
                    <rect
                      width="132"
                      height="82"
                      rx="14"
                      fill={current.isBlackout ? "#fef2f2" : mode === "offgrid" ? "#f8fafc" : "#f5f3ff"}
                      stroke={current.isBlackout ? "#dc2626" : gridFlowActive ? "#7c3aed" : "#cbd5e1"}
                      strokeWidth="2.2"
                    />
                    <text x="14" y="24" fill={current.isBlackout ? "#b91c1c" : "#6d28d9"} fontSize="10" fontWeight="800">
                      ⚡ LƯỚI ĐIỆN EVN
                    </text>
                    <text
                      x="14"
                      y="50"
                      fill={current.isBlackout ? "#dc2626" : "#0f172a"}
                      fontSize={current.isBlackout ? "15" : "19"}
                      fontWeight="900"
                    >
                      {mode === "offgrid" ? "Không nối" : current.isBlackout ? "MẤT ĐIỆN" : `${current.gridImportKw.toFixed(1)} kW`}
                    </text>
                    <text x="14" y="69" fill={current.isBlackout ? "#b91c1c" : gridFlowActive ? "#6d28d9" : "#15803d"} fontSize="9.6" fontWeight="700">
                      {mode === "offgrid"
                        ? "100% độc lập"
                        : current.isBlackout
                          ? "Sự cố lưới EVN"
                          : gridFlowActive
                            ? "Đang mua lưới"
                            : "0 đ mua lưới"}
                    </text>
                  </g>

                  {/* 🟢 PIN LƯU TRỮ */}
                  <g transform="translate(10, 186)">
                    <rect
                      width="132"
                      height="86"
                      rx="14"
                      fill={mode === "ongrid" ? "#f8fafc" : "#ecfdf5"}
                      stroke={current.offReason === "battery_depleted" ? "#dc2626" : battCharging || battDischarging ? "#10b981" : "#cbd5e1"}
                      strokeWidth="2.2"
                    />
                    <text x="14" y="24" fill="#047857" fontSize="10" fontWeight="800">
                      🔋 PIN LƯU TRỮ
                    </text>
                    <text x="14" y="48" fill="#0f172a" fontSize="18" fontWeight="900">
                      {mode === "ongrid" ? "Không có" : `${current.socPct}%`}
                    </text>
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
                    <text x="14" y="76" fill={current.offReason === "battery_depleted" ? "#dc2626" : "#047857"} fontSize="9.5" fontWeight="700">
                      {mode === "ongrid"
                        ? "Chỉ hòa lưới ban ngày"
                        : current.offReason === "battery_depleted"
                          ? "CẠN PIN (12%)"
                          : battCharging
                            ? `Sạc +${current.pvToBatteryKw.toFixed(1)} kW`
                            : battDischarging
                              ? `Xả -${current.batteryDischargeKw.toFixed(1)} kW`
                              : `${batteryCap} kWh · Chờ`}
                    </text>
                  </g>

                  {/* 🔵 TẢI SỬ DỤNG */}
                  <g transform="translate(318, 186)">
                    <rect
                      width="132"
                      height="86"
                      rx="14"
                      fill={current.powerLost ? "#fef2f2" : "#eff6ff"}
                      stroke={current.powerLost ? "#dc2626" : "#1d4ed8"}
                      strokeWidth="2.2"
                    />
                    <text x="14" y="24" fill={current.powerLost ? "#b91c1c" : "#1d4ed8"} fontSize="10" fontWeight="800">
                      🏠 TẢI SỬ DỤNG
                    </text>
                    <text x="14" y="50" fill={current.powerLost ? "#dc2626" : "#0f172a"} fontSize="19" fontWeight="900">
                      {current.loadServedKw.toFixed(1)} kW
                    </text>
                    <text x="14" y="71" fill={current.powerLost ? "#b91c1c" : "#1e40af"} fontSize="9.5" fontWeight="700">
                      {current.powerLost ? `OFF (Cần ${current.loadDemandKw.toFixed(1)} kW)` : `Đủ 100% (${current.loadDemandKw.toFixed(1)} kW)`}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Giải thích tình huống */}
              <div
                className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                  current.powerLost ? "border-red-200 bg-red-50/70 text-red-950" : "border-blue-100 bg-blue-50/60 text-slate-700"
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
          <div className="border-t border-amber-200/80 bg-gradient-to-r from-amber-50/80 via-white to-emerald-50/80 px-5 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs leading-relaxed text-slate-800 sm:text-sm">
                Cấu hình <strong className="text-khoatom-blue">{pvKwp} kWp</strong>
                {mode !== "ongrid" ? ` + Pin ${batteryCap} kWh` : " Hòa lưới"} ({daytimePct}% ngày) • Sản lượng{" "}
                <strong className="text-amber-700">~{sim.totalPvPotential} kWh/ngày</strong> • Tận dụng{" "}
                <strong className="text-emerald-700">~{sim.utilizationPct}%</strong> ≈{" "}
                <strong className="text-khoatom-red">tiết kiệm ~{sim.dailySavingsVnd.toLocaleString("vi-VN")} đ/ngày</strong>{" "}
                <span className="text-slate-600">(~{((sim.dailySavingsVnd * 30) / 1_000_000).toFixed(2)} triệu/tháng)</span>
              </p>
              <Link
                href="#uoc-tinh-nhanh"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-khoatom-blue px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy"
              >
                <Calculator className="h-3.5 w-3.5" aria-hidden />
                Ước tính riêng cho hóa đơn nhà bạn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
