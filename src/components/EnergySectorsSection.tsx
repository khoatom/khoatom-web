"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ACHIEVEMENT_STATS, ENERGY_SECTORS, type EnergySector } from "@/lib/rooftop-systems";

type FilterKey = "all" | EnergySector["category"];

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tất cả lĩnh vực (6)" },
  { key: "power-plants", label: "NMĐMT · NMĐG · NMNĐ · NMTĐ" },
  { key: "rooftop", label: "Áp mái & Lưu trữ Hybrid" },
  { key: "technical", label: "SCADA · Vệ sinh PV · Thí nghiệm" },
];

export function EnergySectorsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const visibleSectors = useMemo(() => {
    if (activeFilter === "all") return ENERGY_SECTORS;
    return ENERGY_SECTORS.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="linh-vuc-nang-luong"
      aria-labelledby="sectors-heading"
      className="section-auto scroll-mt-24 bg-transparent py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Dải thành tựu chạy số động — cảm hứng PECC2 ESE & BIM Energy */}
        <div className="mb-14 overflow-hidden rounded-3xl border border-blue-900/10 bg-gradient-to-r from-[#0a1d42] via-[#0f2f6b] to-[#0a3c4a] p-6 text-white shadow-xl sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-300 uppercase">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Năng lực Quản lý Vận hành &amp; Dịch vụ Kỹ thuật Đa Năng Lượng
            </div>
            <span className="text-xs font-medium text-blue-100/80">
              Tiêu chuẩn EVN · IEC · HSE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {ACHIEVEMENT_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-emerald-400/70 pl-4">
                <p className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </p>
                <p className="mt-1 text-sm font-bold text-blue-50">{stat.label}</p>
                <p className="mt-0.5 text-xs text-blue-200/80">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tiêu đề & bộ lọc lĩnh vực */}
        <div className="mb-8 rounded-3xl border border-white/75 bg-white/90 p-6 text-center shadow-lg backdrop-blur-md">
          <span className="section-eyebrow">
            <Layers className="h-3.5 w-3.5" aria-hidden />
            Hệ sinh thái dịch vụ ngành điện
          </span>
          <h2 id="sectors-heading" className="section-title">
            Quản lý vận hành NMĐMT, NMĐG, NMNĐ, NMTĐ &amp; Điện áp mái
          </h2>
          <p className="section-subtitle">
            Kế thừa kinh nghiệm vận hành thực chiến từ các nhà máy điện quy mô công nghiệp và tổ hợp năng lượng
            tái tạo hàng đầu, KHOATOM cung cấp giải pháp kỹ thuật toàn diện từ nhà máy lớn đến mái nhà dân dụng.
          </p>
        </div>

        <div
          className="mb-9 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Lọc lĩnh vực quản lý vận hành"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition md:text-sm ${
                activeFilter === tab.key
                  ? "bg-khoatom-blue text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Lưới thẻ ảnh minh họa sinh động */}
        <div
          className={`grid gap-6 ${
            visibleSectors.length === 1
              ? "mx-auto max-w-xl"
              : visibleSectors.length === 2
                ? "mx-auto max-w-4xl sm:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleSectors.map((sector) => (
            <article
              key={sector.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <Image
                  src={sector.imageUrl}
                  alt={sector.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-khoatom-blue/95 px-3 py-1 text-[11px] font-black tracking-wide text-white shadow-sm backdrop-blur">
                    {sector.code}
                  </span>
                </div>
                <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 backdrop-blur">
                  {sector.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-extrabold leading-snug text-slate-900 transition group-hover:text-khoatom-blue">
                  {sector.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{sector.summary}</p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-700">
                  {sector.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <Link
                    href={sector.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-khoatom-blue transition hover:text-khoatom-green"
                  >
                    Khám phá hạng mục
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
