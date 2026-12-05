"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calculator, Cpu, MapPin, Phone, Sun, X, Zap } from "lucide-react";
import type { Project } from "@prisma/client";
import { projectImageAlt } from "@/lib/imageAlt";

type CategoryKey = "all" | "solar" | "scada" | "infra";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "Tất cả dự án" },
  { key: "solar", label: "Điện mặt trời" },
  { key: "scada", label: "SCADA & Trạm sạc" },
  { key: "infra", label: "Hạ tầng & Xây lắp" },
];

function inferCategory(p: Project): Exclude<CategoryKey, "all"> {
  const hay = `${p.title} ${p.capacity || ""}`.toLowerCase();
  if (hay.includes("scada") || hay.includes("trạm sạc") || hay.includes("vinfast") || hay.includes("chatbot")) {
    return "scada";
  }
  if (hay.includes("muối") || hay.includes("cải tạo") || hay.includes("xây") || hay.includes("vệ sinh")) {
    return "infra";
  }
  return "solar";
}

export function ProjectsShowcase({
  projects,
  brandName,
  phone,
}: {
  projects: Project[];
  brandName: string;
  phone: string;
}) {
  const [activeCat, setActiveCat] = useState<CategoryKey>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const visibleCategories = useMemo(() => {
    return CATEGORIES.map((c) => ({
      ...c,
      count: c.key === "all" ? projects.length : projects.filter((p) => inferCategory(p) === c.key).length,
    })).filter((c) => c.key === "all" || c.count > 0);
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCat === "all") return projects;
    return projects.filter((p) => inferCategory(p) === activeCat);
  }, [projects, activeCat]);

  const phoneClean = phone.replace(/[^\d+]/g, "");
  const gridCols =
    filtered.length <= 6 && filtered.length % 3 === 0
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="du-an"
      aria-labelledby="projects-heading"
      className="section-auto scroll-mt-24 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <span className="section-eyebrow">Năng lực triển khai thực tế</span>
          <h2 id="projects-heading" className="section-title">
            Dự án tiêu biểu của {brandName}
          </h2>
          <p className="section-subtitle">
            Nhấn vào từng công trình để xem chi tiết quy mô, địa điểm và giải pháp kỹ thuật đã triển khai.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Lọc dự án theo hạng mục">
          {visibleCategories.map((c) => (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={activeCat === c.key}
              onClick={() => setActiveCat(c.key)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition md:text-sm ${
                activeCat === c.key
                  ? "bg-khoatom-blue text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue"
              }`}
            >
              {c.label} ({c.count})
            </button>
          ))}
        </div>

        <div className={`grid grid-cols-1 gap-5 ${gridCols}`}>
          {filtered.map((p) => {
            const cat = inferCategory(p);
            const PlaceholderIcon = cat === "scada" ? Cpu : Sun;
            return (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-khoatom-blue"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    {p.imageUrl ? (
                      <Image
                        src={p.imageUrl}
                        alt={projectImageAlt(p.title, p.location, brandName)}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0f2b63] via-[#123d8a] to-[#0d5a4e] p-5 text-white">
                        <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur">
                          <PlaceholderIcon className="h-7 w-7 text-emerald-300" aria-hidden />
                        </div>
                        <span className="text-[11px] font-semibold tracking-wider text-blue-100/90 uppercase">
                          {cat === "scada" ? "SCADA & Trạm sạc" : "Điện mặt trời áp mái"}
                        </span>
                      </div>
                    )}
                    {p.capacity && (
                      <span className="absolute top-3 right-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                        {p.capacity}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="line-clamp-2 text-base font-bold leading-snug text-slate-900 group-hover:text-khoatom-blue">
                      {p.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs text-slate-500">
                      {p.location ? (
                        <span className="inline-flex min-w-0 items-center gap-1.5 font-medium">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-khoatom-red" aria-hidden />
                          <span className="truncate">{p.location}</span>
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex shrink-0 items-center gap-0.5 font-bold text-khoatom-blue">
                        Chi tiết
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Đóng chi tiết dự án"
              className="absolute top-3 right-3 z-10 rounded-full bg-slate-950/70 p-2 text-white transition hover:bg-slate-950"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <div className="relative aspect-video w-full bg-slate-100">
              {selected.imageUrl ? (
                <Image
                  src={selected.imageUrl}
                  alt={projectImageAlt(selected.title, selected.location, brandName)}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f2b63] via-[#123d8a] to-[#0d5a4e] text-white">
                  <Sun className="h-12 w-12 text-emerald-300" aria-hidden />
                  <p className="text-sm font-semibold text-blue-100">
                    Công trình triển khai bởi {brandName}
                  </p>
                </div>
              )}
            </div>
            <div className="space-y-4 p-6">
              <div>
                <h3 id="project-modal-title" className="text-xl font-black text-slate-900">
                  {selected.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  {selected.location && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 font-semibold text-khoatom-blue">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {selected.location}
                    </span>
                  )}
                  {selected.capacity && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-khoatom-green">
                      <Zap className="h-3.5 w-3.5" aria-hidden />
                      Công suất: {selected.capacity}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Dự án được thiết kế, thi công và nghiệm thu vận hành bởi đội ngũ kỹ sư{" "}
                <strong>{brandName}</strong>, đảm bảo tiêu chuẩn an toàn điện IEC/TCVN, độ bền kết cấu chống
                ăn mòn và hiệu suất vận hành ổn định lâu dài.
              </p>
              <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                <Link
                  href="/bao-gia#uoc-tinh-nhanh"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-4 py-2.5 text-sm font-bold text-white transition hover:bg-khoatom-navy"
                >
                  <Calculator className="h-4 w-4" aria-hidden />
                  Ước tính dự án tương tự
                </Link>
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-khoatom-green px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Gọi tư vấn {phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
