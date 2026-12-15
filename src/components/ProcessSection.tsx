"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MessageSquareText,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  FAST_QUOTE_INSTALL_STEPS,
  MAINTENANCE_OM_STEPS,
  type WorkflowStepDetail,
} from "@/lib/maintenance-guide-data";

type ProcessStep = {
  id: string;
  stepNumber: number;
  title: string;
  description?: string | null;
  icon?: string;
};

type WorkflowTab = "maintenance" | "quote-install";

function WorkflowStepCard({ item }: { item: WorkflowStepDetail }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-white text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
        <Image
          src={item.imageUrl}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
        />
        <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-khoatom-blue px-3 py-1 text-xs font-black tracking-wide text-white shadow-sm">
          BƯỚC {item.step}
        </span>
        <span className="absolute right-3 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-emerald-300 backdrop-blur">
          <Clock className="h-3 w-3" aria-hidden />
          {item.durationBadge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-black leading-snug text-slate-900">{item.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.summary}</p>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-khoatom-blue uppercase">
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden />
              2 bên trao đổi &amp; khai thác
            </p>
            <ul className="mt-1.5 space-y-1">
              {item.exchangeItems.map((line) => (
                <li key={line} className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-khoatom-blue" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-slate-700 uppercase">
              <Wrench className="h-3.5 w-3.5 text-amber-600" aria-hidden />
              Hạng mục kỹ thuật xử lý
            </p>
            <ul className="mt-1.5 space-y-1">
              {item.workScope.map((line) => (
                <li key={line} className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-600" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-[11px] leading-relaxed text-emerald-950">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
            <span>
              <strong>Kết quả đạt được:</strong> {item.deliverable}
            </span>
          </div>

          {item.ctaHref && item.ctaLabel && (
            <Link
              href={item.ctaHref}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-khoatom-blue px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-khoatom-navy"
            >
              {item.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProcessSection({ steps = [] }: { steps?: ProcessStep[] }) {
  const [activeFlow, setActiveFlow] = useState<WorkflowTab>("maintenance");
  const visibleSteps = activeFlow === "maintenance" ? MAINTENANCE_OM_STEPS : FAST_QUOTE_INSTALL_STEPS;
  const totalStandardSteps = steps.length > 0 ? steps.length : MAINTENANCE_OM_STEPS.length;

  return (
    <section
      id="bao-tri"
      aria-labelledby="process-heading"
      className="section-auto relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#0a1d42] via-[#0f2b63] to-[#0a1d42] py-14 text-white lg:py-18"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-300 uppercase">
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden />
            Chuẩn hóa quy trình O&amp;M ({totalStandardSteps} bước) &amp; Báo giá tinh gọn (4 bước)
          </span>
          <h2 id="process-heading" className="text-2xl font-black tracking-tight md:text-3xl">
            Quy trình Bảo trì O&amp;M &amp; Báo giá lắp đặt rút gọn thời gian khảo sát
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm text-blue-100/90 md:text-base">
            Tận dụng trực tiếp công cụ <strong>Tự tay thiết kế 3D</strong> và <strong>Báo giá mẫu / Ước tính nhanh</strong>{" "}
            giúp 2 bên chốt trước 80% nhu cầu online, rút ngắn tối đa thời gian khảo sát hiện trường và minh bạch kết
            quả từng bước triển khai.
          </p>

          {/* Bộ chuyển đổi 2 quy trình chuẩn hóa */}
          <div
            role="tablist"
            aria-label="Chọn quy trình bảo trì hoặc quy trình báo giá lắp đặt"
            className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-1.5 backdrop-blur"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFlow === "maintenance"}
              onClick={() => setActiveFlow("maintenance")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                activeFlow === "maintenance"
                  ? "bg-emerald-500 text-white shadow-md"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Wrench className="h-4 w-4" aria-hidden />
              Quy trình Bảo trì &amp; Xử lý sự cố (5 bước)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFlow === "quote-install"}
              onClick={() => setActiveFlow("quote-install")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                activeFlow === "quote-install"
                  ? "bg-white text-khoatom-blue shadow-md"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              Quy trình Báo giá &amp; Lắp đặt nhanh (4 bước)
            </button>
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            activeFlow === "quote-install" ? "md:grid-cols-2 lg:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleSteps.map((item) => (
            <WorkflowStepCard key={`${activeFlow}-${item.step}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
