"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calculator, Film, ImageIcon, MapPin, Phone, Play, X, Zap } from "lucide-react";
import type { Project } from "@prisma/client";
import { projectImageAlt } from "@/lib/imageAlt";

type CategoryKey = "all" | "solar" | "scada" | "infra";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "Tất cả dự án" },
  { key: "solar", label: "Điện mặt trời & O&M" },
  { key: "scada", label: "SCADA & Trạm sạc" },
  { key: "infra", label: "Hạ tầng & Nhà máy điện" },
];

function inferCategory(p: Project): Exclude<CategoryKey, "all"> {
  const hay = `${p.title} ${p.capacity || ""}`.toLowerCase();
  if (hay.includes("scada") || hay.includes("trạm sạc") || hay.includes("vinfast") || hay.includes("trà co")) {
    return "scada";
  }
  if (
    hay.includes("muối") ||
    hay.includes("cải tạo") ||
    hay.includes("xây") ||
    hay.includes("vĩnh tân") ||
    hay.includes("cc1")
  ) {
    return "infra";
  }
  return "solar";
}

function resolveProjectImage(p: Project): string {
  if (p.imageUrl) return p.imageUrl;
  const hay = `${p.title} ${p.location || ""}`.toLowerCase();
  if (hay.includes("trà co") || hay.includes("trà cổ") || hay.includes("bác ái")) {
    return "/images/projects/solar-farm-myson.jpg";
  }
  if (hay.includes("trạm sạc") || hay.includes("vinfast")) {
    return "/images/sketchup/sketchup-solar-canopy.png";
  }
  if (hay.includes("vt4") || hay.includes("vĩnh tân") || hay.includes("cc1") || hay.includes("nhiệt điện")) {
    return "/images/projects/vinh-tan-4.jpg";
  }
  if (hay.includes("quán thẻ") || hay.includes("muối") || hay.includes("thiên tân")) {
    return "/images/projects/muoi-bim-quan-the.jpg";
  }
  if (hay.includes("hybrid") || hay.includes("hộ gia đình") || hay.includes("áp mái") || hay.includes("cà ná")) {
    return "/images/projects/chu-xuan-ca-na.jpg";
  }
  if (hay.includes("scada") || hay.includes("chatbot")) {
    return "/images/sectors/sector-scada-om.jpg";
  }
  if (hay.includes("vệ sinh") || hay.includes("o&m") || hay.includes("bảo trì")) {
    return "/images/sectors/sector-nmdmt.jpg";
  }
  return "/images/projects/rooftop-commercial-done.jpg";
}

function resolveProjectVideo(p: Project): string | null {
  const hay = `${p.title} ${p.location || ""}`.toLowerCase();
  if (hay.includes("vinfast") || hay.includes("trạm sạc")) {
    return "/videos/tram-sac-vinfast.mp4";
  }
  if (hay.includes("hybrid") || hay.includes("áp mái") || hay.includes("cà ná") || hay.includes("nha trang")) {
    return "/videos/chu-xuan-ca-na.mp4";
  }
  return null;
}

function resolveProjectScopeText(p: Project, brandName: string): string {
  const hay = `${p.title} ${p.location || ""}`.toLowerCase();
  if (hay.includes("trà co") || hay.includes("trà cổ") || hay.includes("bác ái")) {
    return "Quản lý vận hành (O&M), bảo dưỡng thiết bị và nâng cấp hệ thống SCADA giám sát tập trung 6 trạm thuộc Cụm ĐMT Trà Co – Tăng Trưởng Xanh (OAC, Sunvital, Agrisol, Greentech, Biofer, Nitatech) tại Bác Ái, Khánh Hòa.";
  }
  if (hay.includes("vĩnh tân") || hay.includes("cc1") || hay.includes("vt4")) {
    return "Thực hiện hạng mục lắp đặt, kiểm định công tơ đo đếm điện năng, bảo trì hệ thống điện – cơ phụ trợ tại Chung cư CC1 – Nhà máy Nhiệt điện Vĩnh Tân 4 (phường Đông Hải, tỉnh Khánh Hòa), tuân thủ nghiêm ngặt quy trình an toàn HSE.";
  }
  if (hay.includes("sơn mỹ") || hay.includes("sm3.1")) {
    return "Triển khai vệ sinh công nghiệp tấm pin PV định kỳ, kiểm tra quét nhiệt phát hiện điểm nóng (Hotspot) và hỗ trợ công tác bảo trì O&M tại Nhà máy Điện Mặt Trời Sơn Mỹ 3.1 (50 MWp).";
  }
  if (hay.includes("vinfast") || hay.includes("trạm sạc")) {
    return "Khảo sát phụ tải, thiết kế – thi công hạ tầng nguồn điện 3 pha, hệ thống tiếp địa an toàn, mái che Solar Carport và lắp đặt trạm sạc nhanh ô tô điện VinFast tại Bảo An, Khánh Hòa.";
  }
  if (hay.includes("muối") || hay.includes("quán thẻ") || hay.includes("thiên tân")) {
    return "Thi công cải tạo hạ tầng kỹ thuật tại Tổ hợp Cánh đồng Muối BIM – Quán Thẻ và xử lý chống xói mòn, bảo trì hạ tầng công trường Nhà máy Điện Mặt Trời Thiên Tân 1.4.";
  }
  if (hay.includes("hybrid") || hay.includes("áp mái") || hay.includes("cà ná")) {
    return "Tư vấn thiết kế 3D SketchUp, thi công lắp đặt trọn gói các hệ thống điện mặt trời áp mái & lưu trữ Lithium Hybrid (Lumentree / Deye / Solis) cho hộ gia đình và cơ sở kinh doanh tại Khánh Hòa.";
  }
  return `Dự án được thiết kế, thi công và nghiệm thu vận hành bởi đội ngũ kỹ sư ${brandName}, đảm bảo tiêu chuẩn an toàn điện IEC/TCVN, độ bền kết cấu chống ăn mòn và hiệu suất vận hành ổn định lâu dài.`;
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
  const [modalMode, setModalMode] = useState<"image" | "video">("image");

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

  function openProject(p: Project, initialMode: "image" | "video" = "image") {
    setSelected(p);
    setModalMode(initialMode);
  }

  const selectedVideo = selected ? resolveProjectVideo(selected) : null;

  return (
    <section
      id="du-an"
      aria-labelledby="projects-heading"
      className="section-auto scroll-mt-24 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <span className="section-eyebrow">Năng lực triển khai thực tế theo hợp đồng</span>
          <h2 id="projects-heading" className="section-title">
            Dự án tiêu biểu của {brandName}
          </h2>
          <p className="section-subtitle">
            Nhấn vào từng công trình để xem chi tiết phạm vi hợp đồng, ảnh hiện trường và video thực tế đã triển khai.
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
            const imgSrc = resolveProjectImage(p);
            const videoSrc = resolveProjectVideo(p);
            return (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => openProject(p, videoSrc ? "video" : "image")}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-khoatom-blue"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={imgSrc}
                      alt={projectImageAlt(p.title, p.location, brandName)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                    />
                    {videoSrc && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-khoatom-red/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur">
                        <Play className="h-3 w-3 fill-white" aria-hidden />
                        Video thực tế
                      </span>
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
                        {videoSrc ? "Xem video" : "Chi tiết"}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/du-an#video-thuc-te"
            className="inline-flex items-center gap-2 rounded-xl border border-khoatom-blue/25 bg-blue-50/70 px-5 py-2.5 text-sm font-bold text-khoatom-blue transition hover:bg-khoatom-blue hover:text-white"
          >
            <Film className="h-4 w-4" aria-hidden />
            Xem trọn bộ Dự án &amp; Video thi công thực tế KHOATOM
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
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
              className="absolute top-3 right-3 z-20 rounded-full bg-slate-950/75 p-2 text-white transition hover:bg-slate-950"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <div className="relative aspect-video w-full bg-slate-950">
              {selectedVideo && modalMode === "video" ? (
                <video
                  key={selectedVideo}
                  src={selectedVideo}
                  poster={resolveProjectImage(selected)}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={resolveProjectImage(selected)}
                  alt={projectImageAlt(selected.title, selected.location, brandName)}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              )}

              {selectedVideo && (
                <div className="absolute bottom-3 left-3 z-10 flex gap-1.5 rounded-full bg-slate-950/75 p-1 backdrop-blur">
                  <button
                    type="button"
                    onClick={() => setModalMode("video")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition ${
                      modalMode === "video" ? "bg-khoatom-red text-white" : "text-slate-200 hover:bg-white/15"
                    }`}
                  >
                    <Play className="h-3 w-3" /> Video thực tế
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode("image")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition ${
                      modalMode === "image" ? "bg-khoatom-blue text-white" : "text-slate-200 hover:bg-white/15"
                    }`}
                  >
                    <ImageIcon className="h-3 w-3" /> Ảnh công trình
                  </button>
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
                      Quy mô: {selected.capacity}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                {resolveProjectScopeText(selected, brandName)}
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
