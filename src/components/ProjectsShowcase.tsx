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
          ? "min-h-[360px] sm:min-h-[450px] lg:min-h-[520px]"
          : "min-h-[340px] sm:min-h-[430px] lg:min-h-[490px]"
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
              sizes="(max-width: 1024px) 100vw, 80vw"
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

  const [activeCat, setActiveCat] = useState<ProjectCategoryKey>("nmdmt");
  const [selectedProject, setSelectedProject] = useState<UnifiedProject | null>(null);
  const [modalSlideIdx, setModalSlideIdx] = useState(0);
  const [modalMode, setModalMode] = useState<"image" | "video">("image");

  const filtered = useMemo(() => {
    if (activeCat === "video") return unifiedProjects.filter((p) => Boolean(p.videoUrl));
    return unifiedProjects.filter((p) => p.category === activeCat);
  }, [unifiedProjects, activeCat]);

  const categoryCounts = useMemo(() => {
    const map: Record<ProjectCategoryKey, number> = {
      nmdmt: 0,
      rooftop: 0,
      nmdg: 0,
      vscn: 0,
      dvsc: 0,
      muoi: 0,
      om: 0,
      kstk: 0,
      video: 0,
    };
    for (const item of unifiedProjects) {
      map[item.category] = (map[item.category] ?? 0) + 1;
      if (item.videoUrl) map.video += 1;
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
      {/* Tiêu đề gọn nhẹ phía trên */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-lg backdrop-blur-md sm:p-7">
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
            Chọn nhóm phân loại cố định ở cột bên trái để chuyển nhanh giữa các chuyên ngành hoặc xem{" "}
            <strong>Video Flycam gắn logo KHOATOM</strong>; mỗi công trình xếp thành 1 ngăn riêng đổ dọc,
            trình chiếu 2–5 ảnh thực tế tràn viền.
          </p>
        </div>
      </div>

      {/* Bố cục 2 cột: Cột phân loại dọc cố định sát biên trái + Cột dự án xếp dọc 1 công trình/hàng */}
      <div className="mt-6 flex w-full flex-col gap-4 pl-0 pr-0 sm:pr-3 lg:flex-row lg:items-start lg:gap-5 lg:pr-5">
        {/* Thanh phân loại dọc cố định sát mép trái, chạy theo khi cuộn trang */}
        <aside
          aria-label="Phân loại dự án KHOATOM"
          className="z-30 mx-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-lg backdrop-blur-md lg:sticky lg:top-24 lg:mx-0 lg:w-[270px] lg:shrink-0 lg:self-start lg:rounded-l-none lg:rounded-r-2xl lg:border-l-0 lg:p-4 lg:shadow-xl xl:w-[295px] lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-khoatom-blue">
              Phân loại dự án
            </span>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-khoatom-blue">
              {PROJECT_CATEGORIES.length} nhóm
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:flex lg:flex-col">
            {PROJECT_CATEGORIES.map((c) => {
              const count = categoryCounts[c.key] ?? 0;
              const active = activeCat === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveCat(c.key);
                    const sec = document.getElementById("du-an");
                    if (sec) {
                      const top = sec.getBoundingClientRect().top + window.scrollY - 88;
                      if (window.scrollY > top + 80) {
                        window.scrollTo({ top, behavior: "smooth" });
                      }
                    }
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition sm:text-[13px] ${
                    active
                      ? c.key === "video"
                        ? "bg-red-600 text-white shadow-md shadow-red-600/25"
                        : "bg-khoatom-blue text-white shadow-md shadow-khoatom-blue/25"
                      : c.key === "video"
                        ? "border border-red-200 bg-red-50/70 text-red-700 hover:bg-red-100/80"
                        : "border border-slate-200/80 bg-slate-50/70 text-slate-700 hover:border-khoatom-blue/40 hover:bg-blue-50/60 hover:text-khoatom-blue"
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    {c.key === "video" && <Film className="h-3.5 w-3.5 shrink-0" />}
                    <span className="truncate">{c.label}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                      active ? "bg-white/20 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200/80"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 hidden border-t border-slate-100 pt-2.5 text-[11px] leading-relaxed text-slate-500 lg:block">
            Đang hiển thị <strong className="text-khoatom-blue">{filtered.length}</strong> dự án thuộc mục{" "}
            <strong className="text-slate-700">
              {PROJECT_CATEGORIES.find((c) => c.key === activeCat)?.label}
            </strong>
            . Cuộn xuống để xem lần lượt từng công trình.
          </p>
        </aside>

        {/* Mỗi dự án là 1 ngăn độc lập đổ dọc xuống (1 cột duy nhất) */}
        <div className="flex min-w-0 flex-1 flex-col gap-4 sm:gap-6">
          {activeCat === "video"
            ? filtered.map((project) => (
                <article
                  key={`vid-${project.id}`}
                  className="overflow-hidden rounded-none bg-slate-950 text-white shadow-2xl ring-1 ring-white/10 sm:rounded-2xl"
                >
                  <div className="relative aspect-video w-full bg-black">
                    <video
                      src={project.videoUrl || ""}
                      poster={project.images[0]?.url}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-red-600/90 px-2.5 py-0.5 font-bold text-white">
                          Video KHOATOM
                        </span>
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-sky-200">
                          {project.categoryLabel}
                        </span>
                        {project.capacity && (
                          <span className="rounded-full bg-khoatom-green/90 px-2.5 py-0.5 font-bold text-white">
                            {project.capacity}
                          </span>
                        )}
                        {project.location && (
                          <span className="inline-flex items-center gap-1 text-amber-300">
                            <MapPin className="h-3.5 w-3.5" />
                            {project.location}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-lg font-black text-white sm:text-xl">{project.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {project.scope}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openModal(project, 0, "image")}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white hover:text-khoatom-blue sm:self-center"
                    >
                      <Images className="h-3.5 w-3.5" />
                      Xem album ({project.images.length} ảnh)
                    </button>
                  </div>
                </article>
              ))
            : filtered.map((project, idx) => (
                <UnifiedProjectCard
                  key={project.id}
                  project={project}
                  cardIndex={idx}
                  isFeatured={idx === 0}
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
