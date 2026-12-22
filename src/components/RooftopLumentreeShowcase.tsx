"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Box,
  Calculator,
  Clock,
  ExternalLink,
  Home,
  ImageIcon,
  Leaf,
  MapPin,
  Play,
  PlugZap,
  Sun,
  Zap,
} from "lucide-react";
import {
  INDUSTRY_GROUPS,
  INSTALLED_ROOFTOP_SYSTEMS,
  TIME_SLOTS,
  type IndustryGroupKey,
  type TimeSlotKey,
} from "@/lib/rooftop-systems";

export function RooftopLumentreeShowcase({ compact = false }: { compact?: boolean }) {
  const [group, setGroup] = useState<IndustryGroupKey>("all");
  const [selectedId, setSelectedId] = useState(INSTALLED_ROOFTOP_SYSTEMS[0].id);
  const [timeSlot, setTimeSlot] = useState<TimeSlotKey>("noon");
  const [showVideo, setShowVideo] = useState(false);

  const visibleSystems = useMemo(() => {
    if (group === "all") return INSTALLED_ROOFTOP_SYSTEMS;
    return INSTALLED_ROOFTOP_SYSTEMS.filter((s) => s.industryGroup === group);
  }, [group]);

  const system =
    visibleSystems.find((s) => s.id === selectedId) ?? visibleSystems[0] ?? INSTALLED_ROOFTOP_SYSTEMS[0];
  const snap = system.snapshots[timeSlot];
  const hasBattery = system.batteryKwh > 0;
  const maxCurveKw = Math.max(...system.hourlyCurve.map((c) => c.kw), 1);

  const pvActive = snap.pvKw > 0.05;
  const battCharging = hasBattery && snap.batteryKw > 0.05;
  const battDischarging = hasBattery && snap.batteryKw < -0.05;
  const gridImporting = snap.gridKw > 0.05;

  return (
    <section
      id="ap-mai-lumentree"
      aria-labelledby="rooftop-lumentree-heading"
      className={`section-auto scroll-mt-24 ${
        compact
          ? "border-y border-white/20 bg-transparent py-14 lg:py-16"
          : "bg-transparent py-10 lg:py-14"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 rounded-3xl border border-white/75 bg-white/90 p-6 text-center shadow-lg backdrop-blur-md">
          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-800 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            Giám sát trực quan chuẩn Lumentree
          </span>
          <h2 id="rooftop-lumentree-heading" className="section-title">
            Mô phỏng hệ thống Solar đa lĩnh vực (KHOATOM &amp; Thành viên TDC)
          </h2>
          <p className="section-subtitle">
            Tổng hợp hồ sơ thực tế từ <strong>Bệnh viện · Mỏ đá · Nhà xưởng · Trạm sạc EV · Trại tôm · Khách sạn/Homestay · Hộ gia đình</strong>{" "}
            kèm bản vẽ 3D SketchUp và mô phỏng luồng năng lượng chuẩn{" "}
            <a
              href="https://lumentree.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-700 underline decoration-emerald-400 underline-offset-4 hover:text-khoatom-blue"
            >
              lumentree.app
            </a>
            .
          </p>
        </div>

        {/* Bộ lọc theo nhóm ngành nghề (Y tế, Công nghiệp, Trạm sạc, Khách sạn, Hộ gia đình) */}
        <div className="mb-4 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Lọc công trình theo lĩnh vực">
          {INDUSTRY_GROUPS.map((g) => {
            const count =
              g.key === "all"
                ? INSTALLED_ROOFTOP_SYSTEMS.length
                : INSTALLED_ROOFTOP_SYSTEMS.filter((s) => s.industryGroup === g.key).length;
            const active = group === g.key;
            return (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setGroup(g.key);
                  setShowVideo(false);
                  const first =
                    g.key === "all"
                      ? INSTALLED_ROOFTOP_SYSTEMS[0]
                      : INSTALLED_ROOFTOP_SYSTEMS.find((s) => s.industryGroup === g.key);
                  if (first) setSelectedId(first.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-500 hover:text-emerald-700"
                }`}
              >
                {g.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Bộ chọn công trình áp mái & công nghiệp KHOATOM – TV TDC */}
        <div
          className="mb-6 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Chọn hệ thống điện mặt trời"
        >
          {visibleSystems.map((item) => {
            const active = item.id === system.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedId(item.id);
                  setShowVideo(false);
                }}
                className={`rounded-xl px-3.5 py-2 text-left text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-khoatom-blue text-white shadow-md shadow-blue-900/15"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.videoUrl ? (
                    <Play className={`h-3 w-3 shrink-0 ${active ? "fill-amber-300 text-amber-300" : "fill-khoatom-red text-khoatom-red"}`} aria-hidden />
                  ) : item.visualType === "sketchup" ? (
                    <Box className={`h-3.5 w-3.5 shrink-0 ${active ? "text-emerald-300" : "text-khoatom-blue"}`} aria-hidden />
                  ) : null}
                  <span>{item.shortLabel}</span>
                </span>
                <span
                  className={`text-[11px] font-medium ${active ? "text-blue-100" : "text-slate-500"}`}
                >
                  {item.capacityKwp} kWp
                  {item.batteryKwh > 0 ? ` • Pin ${item.batteryKwh} kWh` : ` • ${item.phase}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Khối Dashboard Giám Sát Động */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5">
          {/* Header công trình + Chọn khung giờ mô phỏng trực quan */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-900 px-5 py-4 text-white sm:px-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                  <Activity className="h-3.5 w-3.5" aria-hidden />
                  Đang vận hành ({system.commissionedYear})
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                  {system.customerType} • {system.phase}
                </span>
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                  {system.sourceBadge}
                </span>
              </div>
              <h3 className="mt-1.5 text-lg font-extrabold sm:text-xl">{system.name}</h3>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
                  {system.location}
                </span>
                <span>• {system.inverterModel}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white/10 p-1">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot.key}
                  type="button"
                  onClick={() => setTimeSlot(slot.key)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                    timeSlot === slot.key
                      ? "bg-emerald-500 text-white shadow-xs"
                      : "text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <Clock className="h-3 w-3" aria-hidden />
                  {slot.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
            {/* CỘT TRÁI (7/12): Sơ đồ Luồng Năng Lượng Động chuẩn Lumentree */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px] p-5 lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow-xs ring-1 ring-slate-200">
                  Luồng năng lượng lúc {snap.timeLabel}
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                  {snap.statusText}
                </span>
              </div>

              {/* Animated SVG Energy Flow Diagram */}
              <div className="relative mx-auto my-2 w-full max-w-lg">
                <svg
                  viewBox="0 0 460 280"
                  className="h-auto w-full"
                  role="img"
                  aria-label={`Sơ đồ luồng điện mặt trời ${system.name}: PV ${snap.pvKw} kW, Tải ${snap.loadKw} kW, Lưới ${snap.gridKw} kW`}
                >
                  {/* Đường kết nối tĩnh nền */}
                  <path d="M 95 72 L 195 140" stroke="#e2e8f0" strokeWidth="5" fill="none" strokeLinecap="round" />
                  <path d="M 365 72 L 265 140" stroke="#e2e8f0" strokeWidth="5" fill="none" strokeLinecap="round" />
                  <path d="M 95 208 L 195 140" stroke="#e2e8f0" strokeWidth="5" fill="none" strokeLinecap="round" />
                  <path d="M 265 140 L 365 208" stroke="#e2e8f0" strokeWidth="5" fill="none" strokeLinecap="round" />

                  {/* Luồng động: PV -> Inverter */}
                  {pvActive && (
                    <path
                      d="M 95 72 L 195 140"
                      stroke="#f59e0b"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động: Grid -> Inverter */}
                  {gridImporting && (
                    <path
                      d="M 365 72 L 265 140"
                      stroke="#ef4444"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động: Inverter <-> Battery */}
                  {battCharging && (
                    <path
                      d="M 195 140 L 95 208"
                      stroke="#10b981"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}
                  {battDischarging && (
                    <path
                      d="M 95 208 L 195 140"
                      stroke="#10b981"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Luồng động: Inverter -> Load */}
                  {snap.loadKw > 0.05 && (
                    <path
                      d="M 265 140 L 365 208"
                      stroke="#003da5"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                      className="animate-energy-flow"
                    />
                  )}

                  {/* Nút Trung tâm: INVERTER */}
                  <g transform="translate(182, 102)">
                    <rect
                      width="96"
                      height="76"
                      rx="16"
                      fill="#0c224d"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                    />
                    <text x="48" y="29" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="700">
                      INVERTER
                    </text>
                    <text x="48" y="48" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
                      KHOATOM
                    </text>
                    <text x="48" y="64" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="700">
                      {snap.selfUseRatio}% Tự dùng
                    </text>
                  </g>

                  {/* Góc trên trái: TẤM PIN PV */}
                  <g transform="translate(14, 24)">
                    <rect
                      width="124"
                      height="76"
                      rx="14"
                      fill="#ffffff"
                      stroke={pvActive ? "#f59e0b" : "#cbd5e1"}
                      strokeWidth="2"
                    />
                    <text x="16" y="26" fill="#b45309" fontSize="10" fontWeight="800">
                      ☀ TẤM PIN PV
                    </text>
                    <text x="16" y="50" fill="#0f172a" fontSize="18" fontWeight="900">
                      {snap.pvKw.toFixed(1)} kW
                    </text>
                    <text x="16" y="66" fill="#64748b" fontSize="10" fontWeight="600">
                      Hôm nay: {snap.dailyYieldKwh} kWh
                    </text>
                  </g>

                  {/* Góc trên phải: LƯỚI EVN */}
                  <g transform="translate(322, 24)">
                    <rect
                      width="124"
                      height="76"
                      rx="14"
                      fill="#ffffff"
                      stroke={gridImporting ? "#ef4444" : "#cbd5e1"}
                      strokeWidth="2"
                    />
                    <text x="16" y="26" fill={gridImporting ? "#dc2626" : "#475569"} fontSize="10" fontWeight="800">
                      ⚡ LƯỚI ĐIỆN EVN
                    </text>
                    <text x="16" y="50" fill="#0f172a" fontSize="18" fontWeight="900">
                      {snap.gridKw.toFixed(1)} kW
                    </text>
                    <text x="16" y="66" fill={gridImporting ? "#dc2626" : "#16a34a"} fontSize="10" fontWeight="700">
                      {gridImporting ? "Đang mua lưới" : "0 đ mua lưới"}
                    </text>
                  </g>

                  {/* Góc dưới trái: PIN LƯU TRỮ */}
                  <g transform="translate(14, 180)">
                    <rect
                      width="124"
                      height="76"
                      rx="14"
                      fill="#ffffff"
                      stroke={hasBattery ? "#10b981" : "#cbd5e1"}
                      strokeWidth="2"
                    />
                    <text x="16" y="26" fill="#047857" fontSize="10" fontWeight="800">
                      🔋 PIN LƯU TRỮ
                    </text>
                    <text x="16" y="50" fill="#0f172a" fontSize="18" fontWeight="900">
                      {hasBattery ? `${snap.batterySoc}%` : "Không pin"}
                    </text>
                    <text x="16" y="66" fill="#059669" fontSize="10" fontWeight="700">
                      {!hasBattery
                        ? "Bơm trực tiếp MPPT"
                        : battCharging
                          ? `Đang nạp +${snap.batteryKw.toFixed(1)} kW`
                          : battDischarging
                            ? `Đang xả ${Math.abs(snap.batteryKw).toFixed(1)} kW`
                            : "Trạng thái chờ"}
                    </text>
                  </g>

                  {/* Góc dưới phải: TẢI TIÊU THỤ */}
                  <g transform="translate(322, 180)">
                    <rect
                      width="124"
                      height="76"
                      rx="14"
                      fill="#ffffff"
                      stroke="#003da5"
                      strokeWidth="2"
                    />
                    <text x="16" y="26" fill="#003da5" fontSize="10" fontWeight="800">
                      🏠 TẢI TIÊU THỤ
                    </text>
                    <text x="16" y="50" fill="#0f172a" fontSize="18" fontWeight="900">
                      {snap.loadKw.toFixed(1)} kW
                    </text>
                    <text x="16" y="66" fill="#64748b" fontSize="10" fontWeight="600">
                      Cấp điện liên tục
                    </text>
                  </g>
                </svg>
              </div>

              {/* Biểu đồ công suất phát theo giờ trong ngày */}
              <div className="mt-2 rounded-xl bg-white/95 p-3 ring-1 ring-slate-200/80 sm:p-3.5">
                <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-700">Đường cong phát điện PV tiêu biểu (06h – 18h)</span>
                  <span className="shrink-0 font-bold text-khoatom-blue">
                    Đỉnh {maxCurveKw.toFixed(1)} kW
                  </span>
                </div>
                <div className="khoatom-keep-grid grid grid-cols-7 items-end gap-1 pt-2 sm:gap-2">
                  {system.hourlyCurve.map((pt) => {
                    const heightPct = Math.max(10, Math.round((pt.kw / maxCurveKw) * 100));
                    return (
                      <div key={pt.hour} className="flex flex-col items-center gap-1">
                        <span className="text-[9px] font-bold text-slate-600 tabular-nums sm:text-[10px]">
                          {pt.kw}
                        </span>
                        <div className="flex h-16 w-full items-end rounded-md bg-slate-100 p-0.5">
                          <div
                            className="w-full rounded-sm bg-gradient-to-t from-khoatom-blue to-emerald-400 transition-all duration-500"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-[9px] font-semibold text-slate-500 sm:text-[10px]">{pt.hour}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CỘT PHẢI (5/12): Thông số vận hành + Kết nối trực tiếp Lumentree.app */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div>
                <div
                  className={`relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 ${
                    showVideo && system.videoUrl
                      ? "bg-slate-950"
                      : system.visualType === "sketchup"
                        ? "bg-slate-100"
                        : "bg-slate-900"
                  }`}
                >
                  {showVideo && system.videoUrl ? (
                    <video
                      key={system.videoUrl}
                      src={system.videoUrl}
                      poster={system.imageUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <>
                      <Image
                        src={system.imageUrl}
                        alt={`${system.name} — ${system.visualLabel}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className={
                          system.visualType === "sketchup"
                            ? "object-contain p-2"
                            : "object-cover"
                        }
                      />
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-khoatom-blue/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs backdrop-blur">
                        {system.visualType === "sketchup" && <Box className="h-3 w-3" aria-hidden />}
                        {system.visualLabel}
                      </span>
                      <span className="absolute right-2.5 bottom-2.5 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                        Công suất {system.capacityKwp} kWp
                      </span>
                    </>
                  )}
                </div>

                {system.videoUrl && (
                  <div className="mb-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowVideo((v) => !v)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        showVideo
                          ? "border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
                          : "bg-khoatom-red text-white shadow-xs hover:bg-red-700"
                      }`}
                    >
                      {showVideo ? (
                        <>
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden />
                          Quay lại ảnh / bản vẽ 3D
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-white" aria-hidden />
                          Xem Video quay thực tế công trình
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* 4 thẻ KPI nhanh */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Sun className="h-3.5 w-3.5 text-amber-500" aria-hidden /> Sản lượng tháng
                    </p>
                    <p className="mt-1 text-base font-black text-slate-900 tabular-nums">
                      {system.monthlyYieldKwh.toLocaleString("vi-VN")} kWh
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-emerald-50/70 p-3">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <Zap className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> Tiết kiệm ước tính
                    </p>
                    <p className="mt-1 text-base font-black text-emerald-800">{system.monthlySavingsVnd}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <BatteryCharging className="h-3.5 w-3.5 text-khoatom-blue" aria-hidden /> Lưu trữ
                    </p>
                    <p className="mt-1 text-base font-black text-slate-900">
                      {system.batteryKwh > 0 ? `${system.batteryKwh} kWh Lithium` : "Hòa lưới / Bơm"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Leaf className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> Giảm phát thải
                    </p>
                    <p className="mt-1 text-base font-black text-slate-900 tabular-nums">
                      {system.co2TonsPerYear} tấn CO₂/năm
                    </p>
                  </div>
                </div>

                <p className="mt-3 rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                  <strong>Ghi chú kỹ thuật:</strong> {system.telemetryNote}
                </p>
              </div>

              {/* Khối liên kết trực tiếp Lumentree.app */}
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4">
                <p className="flex items-center gap-2 text-xs font-extrabold text-emerald-900 uppercase">
                  <PlugZap className="h-4 w-4 text-emerald-600" aria-hidden />
                  Xem dữ liệu MQTT trực tiếp trên Lumentree
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Chủ đầu tư đăng nhập tài khoản Google hoặc quét mã QR chia sẻ Inverter để theo dõi
                  công suất thực từng giây, biểu đồ ngày/tháng/năm và đối chiếu hóa đơn điện lực EVN.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={system.lumentreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
                  >
                    Mở Lumentree.app
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <a
                    href="https://lumentree.app/ma-loi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
                    Tra cứu mã lỗi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hàng CTA dưới cùng */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {compact ? (
            <Link
              href="/du-an"
              className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-khoatom-navy"
            >
              <Home className="h-4 w-4" aria-hidden />
              Xem tất cả Dự án &amp; Hệ thống Áp mái Lumentree
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          ) : (
            <Link
              href="/bao-gia#uoc-tinh-nhanh"
              className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-khoatom-navy"
            >
              <Calculator className="h-4 w-4" aria-hidden />
              Ước tính hệ thống tương tự cho nhà bạn
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
