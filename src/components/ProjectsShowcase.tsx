"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calculator, MapPin, Phone, X, Zap } from "lucide-react";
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

  const filtered = useMemo(() => {
    if (activeCat === "all") return projects;
    return projects.filter((p) => inferCategory(p) === activeCat);
  }, [projects, activeCat]);

  const phoneClean = phone.replace(/[^\d+]/g, "");

  return (
    <section id="du-an" className="scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="section-title mb-3">DỰ ÁN TIÊU BIỂU</h2>
        <p className="mb-6 text-center text-sm text-gray-500">
          Nhấn vào từng dự án để xem chi tiết hạng mục thi công thực tế của {brandName}
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => {
            const count = c.key === "all" ? projects.length : projects.filter((p) => inferCategory(p) === c.key).length;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setActiveCat(c.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition md:text-sm ${
                  activeCat === c.key
                    ? "bg-khoatom-blue text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-khoatom-blue hover:text-khoatom-blue"
                }`}
              >
                {c.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:border-khoatom-blue hover:shadow-md"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-100">
                {p.imageUrl ? (
                  <Image
                    src={p.imageUrl}
                    alt={projectImageAlt(p.title, p.location, brandName)}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-slate-200 to-slate-300" />
                )}
                {p.capacity && (
                  <span className="absolute top-2 right-2 rounded-full bg-khoatom-navy/85 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">
                    {p.capacity}
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="line-clamp-2 text-xs font-bold text-khoatom-dark group-hover:text-khoatom-blue md:text-sm">
                  {p.title}
                </p>
                {p.location && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="h-3 w-3 shrink-0 text-khoatom-red" />
                    <span className="truncate">{p.location}</span>
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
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
              className="absolute top-3 right-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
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
                <div className="h-full w-full bg-gradient-to-br from-blue-100 to-slate-200" />
              )}
            </div>
            <div className="space-y-4 p-6">
              <div>
                <h3 className="text-xl font-black text-khoatom-blue">{selected.title}</h3>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {selected.location && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 font-semibold text-khoatom-blue">
                      <MapPin className="h-3.5 w-3.5" />
                      {selected.location}
                    </span>
                  )}
                  {selected.capacity && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 font-semibold text-khoatom-green">
                      <Zap className="h-3.5 w-3.5" />
                      Công suất: {selected.capacity}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-600">
                Dự án được thiết kế, thi công và nghiệm thu vận hành bởi đội ngũ kỹ sư{" "}
                <strong>{brandName}</strong>, đảm bảo tiêu chuẩn an toàn điện, độ bền kết cấu và hiệu suất vận hành lâu dài.
              </p>
              <div className="flex flex-wrap gap-3 border-t pt-4">
                <Link
                  href="/bao-gia#uoc-tinh-nhanh"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-khoatom-blue px-4 py-2.5 text-sm font-bold text-white hover:bg-khoatom-navy"
                >
                  <Calculator className="h-4 w-4" />
                  Ước tính dự án tương tự
                </Link>
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-4 py-2.5 text-sm font-bold text-white hover:bg-green-700"
                >
                  <Phone className="h-4 w-4" />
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
