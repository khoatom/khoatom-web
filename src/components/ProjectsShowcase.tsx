"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  MapPin,
  Phone,
  Play,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import type { Project } from "@prisma/client";
import {
  buildUnifiedProjects,
  PROJECT_CATEGORIES,
  type ProjectCategoryKey,
  type UnifiedProject,
} from "@/lib/unified-projects";

function UnifiedProjectCard({
  project,
  cardIndex,
  isFeatured,
  isPausedGlobally,
  onOpenModal,
}: {
  project: UnifiedProject;
  cardIndex: number;
  isFeatured: boolean;
  isPausedGlobally: boolean;
  onOpenModal: (project: UnifiedProject, slideIdx: number, mode: "image" | "video") => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const totalSlides = project.images.length;
  const safeSlideIdx = totalSlides > 0 ? slideIdx % totalSlides : 0;
  const activeSlide = project.images[safeSlideIdx];

  useEffect(() => {
    if (totalSlides <= 1 || hovered || isPausedGlobally) return;
    const intervalMs = 3800 + (cardIndex % 4) * 550;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % totalSlides);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [totalSlides, hovered, isPausedGlobally, cardIndex]);

  const stepSlide = (delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (totalSlides <= 1) return;
    setSlideIdx((prev) => (prev + delta + totalSlides) % totalSlides);
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpenModal(project, safeSlideIdx, "image")}
      className={`group relative cursor-pointer overflow-hidden rounded-none bg-slate-950 shadow-2xl transition-shadow duration-300 hover:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] sm:rounded-2xl ${
        isFeatured
          ? "min-h-[380px] sm:min-h-[470px] lg:col-span-2 lg:min-h-[540px]"
          : "min-h-[320px] sm:min-h-[390px] lg:min-h-[430px]"
      }`}
    >
      {/* Stack nhiều ảnh thực tế tự động crossfade mượt, không viền trắng */}
      {project.images.map((img, idx) => {
        const isActive = idx === safeSlideIdx;
        return (
          <div
            key={`${project.id}-img-${idx}`}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              isActive ? "z-0 scale-100 opacity-100" : "pointer-events-none z-0 scale-[1.04] opacity-0"
            }`}
          >
            <Image
              src={img.url}
              alt={`${project.title} — ${img.caption}`}
              fill
              priority={cardIndex < 2 && idx === 0}
              sizes={isFeatured ? "100vw" : "(max-width: 1024px) 100vw, 50vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        );
      })}

      {/* Scrim hướng PECC2 ESE từ dưới lên: phần trên ảnh giữ nguyên độ sắc nét 100% */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-slate-950/92 via-slate-950/38 to-slate-950/15"
      />

      {/* Thanh thông tin trên cùng */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/65 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-amber-300" />
            {project.categoryLabel}
          </span>
          {project.capacity && (
            <span className="inline-flex items-center gap-1 rounded-full bg-khoatom-green/90 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
              <Zap className="h-3 w-3" />
              {project.capacity}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {project.videoUrl && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal(project, safeSlideIdx, "video");
              }}
              className="inline-flex items-center gap-1 rounded-full bg-red-600/95 px-3 py-1 text-[11px] font-bold text-white shadow-md transition hover:bg-red-500"
            >
              <Play className="h-3 w-3 fill-white" />
              Video
            </button>
          )}
          <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/65 px-2.5 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-md">
            <Images className="h-3 w-3 text-sky-300" />
            {safeSlideIdx + 1}/{totalSlides}
          </span>
        </div>
      </div>

      {/* Nút chuyển ảnh trái/phải trực tiếp trên thẻ (hiển thị rõ khi hover) */}
      {totalSlides > 1 && (
        <>
          <button
            type="button"
            aria-label="Ảnh trước"
            onClick={(e) => stepSlide(-1, e)}
            className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-slate-950/60 text-white opacity-75 backdrop-blur-md transition hover:bg-slate-900 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Ảnh tiếp theo"
            onClick={(e) => stepSlide(1, e)}
            className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-slate-950/60 text-white opacity-75 backdrop-blur-md transition hover:bg-slate-900 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Nội dung dự án neo sát đáy + thanh tiến trình slide */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2.5 p-4 sm:p-6 lg:p-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-sky-200/95">
          {project.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              {project.location}
            </span>
          )}
          {activeSlide?.caption && (
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-sm">
              Ảnh {safeSlideIdx + 1}: {activeSlide.caption}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div className="max-w-3xl">
            <h3
              className={`font-black leading-snug text-white drop-shadow-sm ${
                isFeatured ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200/90 sm:text-sm">
              {project.scope}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-khoatom-blue sm:self-end">
            Xem album ({totalSlides} ảnh)
          </span>
        </div>

        {/* Thanh slide progress indicator cho phép bấm chọn ảnh bất kỳ */}
        {totalSlides > 1 && (
          <div className="mt-1 flex items-center gap-1.5">
            {project.images.map((_, idx) => (
              <button
                key={`${project.id}-bar-${idx}`}
                type="button"
                aria-label={`Xem ảnh ${idx + 1} của ${project.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  idx === safeSlideIdx
                    ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)]"
                    : "bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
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
  const unifiedProjects = useMemo(() => buildUnifiedProjects(projects), [projects]);

  const [activeCat, setActiveCat] = useState<ProjectCategoryKey>("all");
  const [selectedProject, setSelectedProject] = useState<UnifiedProject | null>(null);
  const [modalSlideIdx, setModalSlideIdx] = useState(0);
  const [modalMode, setModalMode] = useState<"image" | "video">("image");

  const filtered = useMemo(() => {
    if (activeCat === "all") return unifiedProjects;
    return unifiedProjects.filter((p) => p.category === activeCat);
  }, [unifiedProjects, activeCat]);

  const categoryCounts = useMemo(() => {
    const map: Record<ProjectCategoryKey, number> = {
      all: unifiedProjects.length,
      solar: 0,
      wind: 0,
      "rooftop-ci": 0,
      "rooftop-home": 0,
    };
    for (const item of unifiedProjects) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [unifiedProjects]);

  const totalPhotosCount = useMemo(
    () => unifiedProjects.reduce((acc, p) => acc + p.images.length, 0),
    [unifiedProjects]
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight" && modalMode === "image") {
        setModalSlideIdx((prev) => (prev + 1) % selectedProject.images.length);
      } else if (e.key === "ArrowLeft" && modalMode === "image") {
        setModalSlideIdx(
          (prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, modalMode]);

  const openModal = (project: UnifiedProject, slideIdx: number, mode: "image" | "video") => {
    setSelectedProject(project);
    setModalSlideIdx(slideIdx);
    setModalMode(mode);
  };

  return (
    <section
      id="du-an"
      aria-labelledby="projects-heading"
      className="section-auto scroll-mt-24 bg-transparent py-10 lg:py-14"
    >
      {/* Tiêu đề & bộ lọc đặt trên thẻ mờ nhẹ nổi trên ảnh nền sắc nét */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-lg backdrop-blur-md sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-khoatom-blue/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-khoatom-blue">
                <Images className="h-3.5 w-3.5" />
                Dự án tiêu biểu &amp; Thư viện hiện trường ({unifiedProjects.length} công trình ·{" "}
                {totalPhotosCount} ảnh)
              </div>
              <h2
                id="projects-heading"
                className="mt-2.5 text-2xl font-black tracking-tight text-khoatom-blue sm:text-3xl lg:text-4xl"
              >
                Công trình thực tế &amp; Hình ảnh thi công KHOATOM
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                Gộp nhất Dự án tiêu biểu và Bộ sưu tập hiện trường: mỗi công trình trình chiếu tự động nhiều
                góc ảnh thực địa (Solar Farm, Điện gió, SCADA 110kV, Áp mái Doanh nghiệp &amp; Gia đình)
                trên khung tràn viền sắc nét.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PROJECT_CATEGORIES.map((c) => {
                const count = categoryCounts[c.key] ?? 0;
                const active = activeCat === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setActiveCat(c.key)}
                    className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:px-4 ${
                      active
                        ? "bg-khoatom-blue text-white shadow-md shadow-khoatom-blue/25"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue/40 hover:text-khoatom-blue"
                    }`}
                  >
                    {c.label}{" "}
                    <span
                      className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] ${
                        active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lưới ảnh tràn viền to & rộng hết màn hình */}
      <div className="mt-6 w-full px-0 sm:px-2 lg:px-3">
        <div className="grid grid-cols-1 gap-2 sm:gap-3.5 lg:grid-cols-2 lg:gap-4">
          {filtered.map((project, idx) => (
            <UnifiedProjectCard
              key={project.id}
              project={project}
              cardIndex={idx}
              isFeatured={idx === 0 && (project.featured || filtered.length % 2 === 1)}
              isPausedGlobally={Boolean(selectedProject)}
              onOpenModal={openModal}
            />
          ))}
        </div>
      </div>

      {/* Modal xem album nhiều ảnh + chuyển slide / video (Portal ra document.body để luôn căn giữa màn hình) */}
      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-2 backdrop-blur-md sm:p-5"
            onClick={() => setSelectedProject(null)}
          >
          <div
            className="relative flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-900/95 px-4 py-3 text-white sm:px-6">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300">
                  <span className="font-bold">{selectedProject.categoryLabel}</span>
                  {selectedProject.capacity && <span>· {selectedProject.capacity}</span>}
                  {selectedProject.location && (
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <MapPin className="h-3 w-3" />
                      {selectedProject.location}
                    </span>
                  )}
                </div>
                <h3 className="truncate text-base font-black sm:text-lg">{selectedProject.title}</h3>
              </div>

              <div className="flex items-center gap-2">
                {selectedProject.videoUrl && (
                  <div className="inline-flex rounded-full bg-white/10 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setModalMode("image")}
                      className={`rounded-full px-3 py-1 transition ${
                        modalMode === "image" ? "bg-white text-slate-900" : "text-white/80 hover:text-white"
                      }`}
                    >
                      Album ảnh ({selectedProject.images.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode("video")}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition ${
                        modalMode === "video" ? "bg-red-500 text-white" : "text-white/80 hover:text-white"
                      }`}
                    >
                      <Film className="h-3 w-3" />
                      Video
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  aria-label="Đóng cửa sổ"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Khung trình chiếu chính */}
            <div className="relative aspect-[16/9] max-h-[62vh] w-full bg-black">
              {modalMode === "video" && selectedProject.videoUrl ? (
                <video
                  src={selectedProject.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <>
                  <Image
                    src={selectedProject.images[modalSlideIdx]?.url || selectedProject.images[0].url}
                    alt={`${selectedProject.title} — ${
                      selectedProject.images[modalSlideIdx]?.caption || ""
                    }`}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />

                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Ảnh trước"
                        onClick={() =>
                          setModalSlideIdx(
                            (prev) =>
                              (prev - 1 + selectedProject.images.length) %
                              selectedProject.images.length
                          )
                        }
                        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/25 transition hover:bg-slate-800"
                      >
                        <ChevronLeft className="h-6 w-6" />
                      </button>
                      <button
                        type="button"
                        aria-label="Ảnh tiếp theo"
                        onClick={() =>
                          setModalSlideIdx((prev) => (prev + 1) % selectedProject.images.length)
                        }
                        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/25 transition hover:bg-slate-800"
                      >
                        <ChevronRight className="h-6 w-6" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-950/80 px-4 py-2 text-xs text-white backdrop-blur-md">
                    <span className="font-medium">
                      {selectedProject.images[modalSlideIdx]?.caption}
                    </span>
                    <span className="font-bold text-amber-300">
                      {modalSlideIdx + 1} / {selectedProject.images.length}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Thanh thumbnail tất cả ảnh + CTA liên hệ */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-slate-900 px-4 py-3.5 text-white sm:px-6">
              {selectedProject.images.length > 1 && modalMode === "image" && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {selectedProject.images.map((img, idx) => (
                    <button
                      key={`${selectedProject.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setModalSlideIdx(idx)}
                      className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        idx === modalSlideIdx
                          ? "border-amber-400 opacity-100"
                          : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.caption}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
                <p className="max-w-3xl leading-relaxed">{selectedProject.scope}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/tu-tay-thiet-ke"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 font-bold text-white transition hover:bg-emerald-500"
                  >
                    Tự thiết kế 3D mái nhà
                  </Link>
                  <Link
                    href="/bao-gia"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-khoatom-blue px-4 py-2 font-bold text-white transition hover:bg-sky-700"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    Ước tính nhanh
                  </Link>
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-bold text-white transition hover:bg-white/20"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Tư vấn {brandName}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
