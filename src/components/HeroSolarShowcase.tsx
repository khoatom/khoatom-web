"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { HERO_SOLAR_MODELS, type HeroSolarModel } from "@/lib/hero-solar-models";

function AnimatedEnergyOverlay({ model }: { model: HeroSolarModel }) {
  const { pv, inverter, battery, load, grid } = model.flow;
  const pvPath = `M ${pv[0]} ${pv[1]} Q ${(pv[0] + inverter[0]) / 2 + 4} ${pv[1] + 6} ${inverter[0]} ${inverter[1]}`;
  const battPath = `M ${inverter[0]} ${inverter[1]} L ${battery[0]} ${battery[1]}`;
  const loadPath = `M ${inverter[0]} ${inverter[1]} Q ${(inverter[0] + load[0]) / 2} ${inverter[1] + 10} ${load[0]} ${load[1]}`;
  const gridPath = `M ${grid[0]} ${grid[1]} Q ${(grid[0] + inverter[0]) / 2} ${grid[1] + 16} ${inverter[0]} ${inverter[1]}`;

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <filter id={`glow-${model.id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Đường nối mờ lưới EVN (chế độ dự phòng 0 kW) */}
      <path
        d={gridPath}
        fill="none"
        stroke="rgba(56,189,248,0.45)"
        strokeWidth="0.65"
        strokeDasharray="1.8 2.4"
      />

      {/* Dòng DC từ Tấm pin mặt trời → Inverter (vàng cam nắng rực) */}
      <path
        d={pvPath}
        fill="none"
        stroke="rgba(251,191,36,0.35)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d={pvPath}
        fill="none"
        stroke="#fbbf24"
        strokeWidth="0.95"
        strokeLinecap="round"
        className="animate-energy-flow"
        filter={`url(#glow-${model.id})`}
      />

      {/* Dòng sạc từ Inverter → Pin lưu trữ (cam rực) */}
      <path
        d={battPath}
        fill="none"
        stroke="rgba(249,115,22,0.35)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d={battPath}
        fill="none"
        stroke="#fb923c"
        strokeWidth="0.9"
        strokeLinecap="round"
        className="animate-energy-flow"
        filter={`url(#glow-${model.id})`}
      />

      {/* Dòng AC cấp tải sử dụng / xe điện / thiết bị (xanh lá sáng) */}
      <path
        d={loadPath}
        fill="none"
        stroke="rgba(34,197,94,0.35)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d={loadPath}
        fill="none"
        stroke="#4ade80"
        strokeWidth="0.95"
        strokeLinecap="round"
        className="animate-energy-flow"
        filter={`url(#glow-${model.id})`}
      />

      {/* Nút phát sáng tại 4 thiết bị chính */}
      <circle cx={pv[0]} cy={pv[1]} r="1.45" fill="#fbbf24" stroke="#ffffff" strokeWidth="0.45" />
      <circle cx={inverter[0]} cy={inverter[1]} r="1.65" fill="#003da5" stroke="#ffffff" strokeWidth="0.5" />
      <circle cx={battery[0]} cy={battery[1]} r="1.4" fill="#f97316" stroke="#ffffff" strokeWidth="0.45" />
      <circle cx={load[0]} cy={load[1]} r="1.45" fill="#22c55e" stroke="#ffffff" strokeWidth="0.45" />
    </svg>
  );
}

export function HeroSolarShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const total = HERO_SOLAR_MODELS.length;
  const active = HERO_SOLAR_MODELS[index] ?? HERO_SOLAR_MODELS[0];

  useEffect(() => {
    if (!playing || expanded) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [playing, expanded, total]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
      if (e.key === "ArrowRight") setIndex((prev) => (prev + 1) % total);
      if (e.key === "ArrowLeft") setIndex((prev) => (prev - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded, total]);

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <>
      <div className="space-y-2.5">
        {/* Khung hình ảnh động chính 4:3 */}
        <div
          className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-900 shadow-xl shadow-slate-900/15"
          onMouseEnter={() => setPlaying(false)}
          onMouseLeave={() => setPlaying(true)}
        >
          {/* Ảnh mô hình (chuyển mượt crossfade + ken-burns nhẹ) */}
          {HERO_SOLAR_MODELS.map((m, i) => (
            <div
              key={m.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={m.imageUrl}
                alt={m.title}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="animate-ken-burns object-cover"
              />
            </div>
          ))}

          {/* Luồng năng lượng động SVG */}
          {!active.hideSvgFlow && <AnimatedEnergyOverlay model={active} />}

          {/* Lớp phủ gradient nhẹ ở chân ảnh cho chữ sắc nét */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent"
          />

          {/* Góc trên trái: Nhãn mô hình + Công suất PV đang phát */}
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-amber-300 shadow-md backdrop-blur">
              <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden />
              PV {active.pvKw}
              <span className="text-white/60">•</span>
              <span className="text-emerald-300">{active.dailyKwh}</span>
            </span>
          </div>

          {/* Góc trên phải: Giám sát Lumentree 24/7 + Phóng to */}
          <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
            <Link
              href="/du-an#ap-mai-lumentree"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold text-white shadow-lg backdrop-blur transition hover:bg-emerald-700 sm:text-[11px]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Lumentree 24/7
            </Link>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Phóng to xem chi tiết mô hình"
              title="Phóng to xem rõ mô hình"
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/25 bg-slate-950/70 p-1.5 text-white backdrop-blur transition hover:bg-khoatom-blue"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>

          {/* Nút chuyển trái / phải */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Mô hình trước"
            className="absolute top-1/2 left-2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/55 p-1.5 text-white opacity-85 backdrop-blur transition hover:bg-khoatom-blue hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Mô hình tiếp theo"
            className="absolute top-1/2 right-2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/55 p-1.5 text-white opacity-85 backdrop-blur transition hover:bg-khoatom-blue hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>

          {/* Chân ảnh: Thông tin mô hình + thông số động + cam kết bảo hành */}
          <div className="absolute right-2.5 bottom-2.5 left-2.5 z-10 space-y-2 text-white">
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1 rounded bg-khoatom-blue/90 px-2 py-0.5 text-[10px] font-extrabold text-white">
                  Mô hình {index + 1}/{total} • {active.systemBadge}
                </p>
                <h2 className="mt-1 line-clamp-1 text-sm font-black leading-tight text-white drop-shadow sm:text-base">
                  {active.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Tạm dừng trình chiếu" : "Tiếp tục trình chiếu"}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur transition hover:bg-white/25"
              >
                {playing ? <Pause className="h-3 w-3" aria-hidden /> : <Play className="h-3 w-3" aria-hidden />}
                <span>{playing ? "Đang chạy" : "Tạm dừng"}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold sm:text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-emerald-300 backdrop-blur">
                  <Zap className="h-3 w-3" aria-hidden />
                  Tải {active.loadKw}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-orange-300 backdrop-blur">
                  <BatteryCharging className="h-3 w-3" aria-hidden />
                  Pin {active.batteryPct}%
                </span>
                <span className="hidden items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-sky-300 backdrop-blur sm:inline-flex">
                  <MapPin className="h-3 w-3 text-emerald-400" aria-hidden />
                  Khảo sát miễn phí
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-khoatom-green/95 px-2.5 py-0.5 text-white shadow-xs">
                <Award className="h-3 w-3" aria-hidden />
                BH lắp đặt 2 năm · Thiết bị theo NSX
              </span>
            </div>
          </div>
        </div>

        {/* Thanh chọn nhanh 8 mô hình kết hợp điện mặt trời */}
        <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2 shadow-xs backdrop-blur">
          <div className="flex flex-wrap items-center gap-1">
            {HERO_SOLAR_MODELS.map((m, i) => {
              const isCurrent = i === index;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`cursor-pointer rounded-lg px-2 py-1 text-[10px] font-bold transition sm:text-[11px] ${
                    isCurrent
                      ? "bg-khoatom-blue text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-khoatom-blue"
                  }`}
                >
                  {m.shortLabel}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 flex items-center justify-between gap-2 px-1 text-[11px] text-slate-600">
            <span className="line-clamp-1 font-medium">{active.subtitle}</span>
            <span className="shrink-0 font-extrabold text-khoatom-green">{active.savingsNote}</span>
          </p>
        </div>
      </div>

      {/* Hộp xem phóng to toàn màn hình cho 8 mô hình */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Đóng xem phóng to"
              className="absolute top-3 right-3 z-20 cursor-pointer rounded-full bg-slate-950/80 p-2 text-white hover:bg-khoatom-red"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <div className="relative aspect-[4/3] w-full bg-slate-950">
              <Image
                src={active.imageUrl}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              {!active.hideSvgFlow && <AnimatedEnergyOverlay model={active} />}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Mô hình trước"
                className="absolute top-1/2 left-3 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/70 p-2.5 text-white hover:bg-khoatom-blue"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Mô hình tiếp theo"
                className="absolute top-1/2 right-3 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/70 p-2.5 text-white hover:bg-khoatom-blue"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="flex flex-col gap-3 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-extrabold text-khoatom-blue">
                  Mô hình {index + 1}/{total} • {active.systemBadge}
                </p>
                <h3 className="text-base font-black text-slate-900">{active.title}</h3>
                <p className="text-xs text-slate-600">{active.subtitle}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/tu-tay-thiet-ke"
                  onClick={() => setExpanded(false)}
                  className="rounded-xl bg-khoatom-blue px-4 py-2 text-xs font-extrabold text-white hover:bg-khoatom-navy"
                >
                  Tự thiết kế 3D mô hình này
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
