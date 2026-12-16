"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { HERO_SOLAR_MODELS } from "@/lib/hero-solar-models";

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
    }, 4800);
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
        {/* Khung hình ảnh thuần đẹp 4:3 — KHÔNG chèn chữ, KHÔNG đường dòng điện che ảnh */}
        <div
          className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-xl shadow-slate-900/12"
          onMouseEnter={() => setPlaying(false)}
          onMouseLeave={() => setPlaying(true)}
        >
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

          {/* Nút phóng to tinh gọn ở góc phải */}
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Phóng to xem trọn vẹn bức ảnh"
            title="Phóng to xem chi tiết"
            className="absolute top-2.5 right-2.5 z-10 inline-flex cursor-pointer items-center justify-center rounded-full bg-slate-950/45 p-2 text-white opacity-75 backdrop-blur transition hover:bg-khoatom-blue hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden />
          </button>

          {/* Mũi tên chuyển trái / phải mảnh nhẹ */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Mô hình trước"
            className="absolute top-1/2 left-2.5 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/40 p-1.5 text-white opacity-75 backdrop-blur transition hover:bg-khoatom-blue hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Mô hình tiếp theo"
            className="absolute top-1/2 right-2.5 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/40 p-1.5 text-white opacity-75 backdrop-blur transition hover:bg-khoatom-blue hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {/* Thẻ tên mô hình & chọn nhanh 14 mô hình nằm gọn bên dưới ảnh */}
        <div className="rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-xs backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-extrabold text-khoatom-blue">
                  Mô hình {index + 1}/{total}
                </span>
                <h2 className="truncate text-xs font-black text-slate-900 sm:text-sm">
                  {active.title}
                </h2>
              </div>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">{active.subtitle}</p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Tạm dừng trình chiếu" : "Tiếp tục trình chiếu"}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-600 transition hover:border-khoatom-blue hover:text-khoatom-blue"
              >
                {playing ? <Pause className="h-3 w-3" aria-hidden /> : <Play className="h-3 w-3" aria-hidden />}
                <span>{playing ? "Dừng" : "Chạy"}</span>
              </button>
              <Link
                href="/#lien-he"
                className="inline-flex items-center gap-1 rounded-lg bg-khoatom-blue px-2.5 py-1 text-[10px] font-extrabold text-white transition hover:bg-khoatom-navy sm:text-[11px]"
              >
                Tư vấn mô hình này
                <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1 border-t border-slate-100 pt-2">
            {HERO_SOLAR_MODELS.map((m, i) => {
              const isCurrent = i === index;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`cursor-pointer rounded-lg px-2 py-1 text-[10px] font-bold transition ${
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
        </div>
      </div>

      {/* Hộp phóng to trọn vẹn bức ảnh không che chữ */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Đóng xem phóng to"
              className="absolute top-3 right-3 z-20 cursor-pointer rounded-full bg-slate-950/75 p-2 text-white hover:bg-khoatom-red"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <div className="relative aspect-[4/3] w-full bg-slate-100">
              <Image
                src={active.imageUrl}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={goPrev}
                aria-label="Mô hình trước"
                className="absolute top-1/2 left-3 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/60 p-2.5 text-white hover:bg-khoatom-blue"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Mô hình tiếp theo"
                className="absolute top-1/2 right-3 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/60 p-2.5 text-white hover:bg-khoatom-blue"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="flex flex-col gap-3 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-extrabold text-khoatom-blue">
                  Mô hình {index + 1}/{total} • Giải pháp Điện mặt trời KHOATOM
                </p>
                <h3 className="text-base font-black text-slate-900">{active.title}</h3>
                <p className="text-xs text-slate-600">{active.subtitle}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/tu-tay-thiet-ke"
                  onClick={() => setExpanded(false)}
                  className="rounded-xl border border-khoatom-blue bg-blue-50 px-3.5 py-2 text-xs font-extrabold text-khoatom-blue hover:bg-khoatom-blue hover:text-white"
                >
                  Tự thiết kế 3D
                </Link>
                <Link
                  href="/#lien-he"
                  onClick={() => setExpanded(false)}
                  className="rounded-xl bg-khoatom-blue px-4 py-2 text-xs font-extrabold text-white hover:bg-khoatom-navy"
                >
                  Liên hệ tư vấn mô hình này
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
