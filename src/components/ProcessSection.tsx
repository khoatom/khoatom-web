"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSignature,
  MessageSquareText,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  FAST_QUOTE_INSTALL_STEPS,
  MAINTENANCE_OM_STEPS,
  type WorkflowStepDetail,
} from "@/lib/maintenance-guide-data";
import { LegalDocumentsView, SolarRegistrationView } from "@/components/RegistrationAndLegalViews";
import { MaintenanceTroubleshootingGuide } from "@/components/MaintenanceTroubleshootingGuide";
import { ScenicBackdrop } from "@/components/ScenicBackdrop";
import type { ScenicBackgroundKey } from "@/lib/scenic-backgrounds";

type WorkflowTab = "registration" | "quote-install" | "maintenance" | "documents";

const WORKFLOW_BACKDROPS: Record<WorkflowTab, ScenicBackgroundKey> = {
  registration: "tabProcess",
  "quote-install": "pricingPage",
  maintenance: "quanTriPortal",
  documents: "tabContact",
};

type ProcessStep = {
  id: string;
  stepNumber: number;
  title: string;
  description?: string | null;
  icon?: string;
};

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

const PROCESS_TABS: { key: WorkflowTab; order: string; label: string; icon: typeof FileSignature }[] = [
  { key: "registration", order: "1", label: "Đăng ký & Thông báo", icon: FileSignature },
  { key: "quote-install", order: "2", label: "Báo giá & Lắp đặt", icon: Sparkles },
  { key: "maintenance", order: "3", label: "Bảo trì & Xử lý sự cố", icon: Wrench },
  { key: "documents", order: "4", label: "Các tài liệu", icon: BookOpen },
];

export function ProcessSection({ steps = [] }: { steps?: ProcessStep[] }) {
  const [activeFlow, setActiveFlow] = useState<WorkflowTab>("registration");
  const totalOmSteps = steps.length > 0 ? steps.length : MAINTENANCE_OM_STEPS.length;

  return (
    <>
      <section
        id="quy-trinh"
        aria-labelledby="process-heading"
        className="section-auto relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#0a1d42] via-[#0f2b63] to-[#0a1d42] py-14 text-white lg:py-16"
      >
        <ScenicBackdrop
          key={`proc-${activeFlow}`}
          preset={WORKFLOW_BACKDROPS[activeFlow]}
          tone="dark"
          blurClass="blur-[2px]"
          opacityClass="opacity-30"
        />
        <span id="bao-tri" className="scroll-mt-24" aria-hidden />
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
              Quy trình trọn vòng đời • Chuẩn pháp lý &amp; kỹ thuật ({totalOmSteps} bước O&amp;M)
            </span>
            <h2 id="process-heading" className="text-2xl font-black tracking-tight md:text-3xl">
              Quy trình Đăng ký, Báo giá Lắp đặt, Bảo trì &amp; Tài liệu Pháp lý
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-sm text-blue-100/90 md:text-base">
              Sắp xếp khoa học theo trình tự thực tế: từ <strong>Đăng ký thông báo qua VNeID</strong> →{" "}
              <strong>Báo giá &amp; Lắp đặt nhanh</strong> → <strong>Bảo trì &amp; Xử lý sự cố</strong> →{" "}
              <strong>Thư viện Luật, Nghị định &amp; Chính sách hỗ trợ</strong>.
            </p>

            {/* 4 Tab sắp xếp theo đúng thứ tự trước → sau (2×2 cân đối trên Mobi, 1 hàng trên PC) */}
            <div
              role="tablist"
              aria-label="Trình tự quy trình triển khai điện mặt trời KHOATOM"
              className="khoatom-mobile-2col mt-6 grid w-full max-w-2xl grid-cols-2 gap-1.5 rounded-2xl border border-white/15 bg-white/10 p-1.5 backdrop-blur sm:inline-flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-2"
            >
              {PROCESS_TABS.map(({ key, order, label, icon: Icon }) => {
                const isActive = activeFlow === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFlow(key)}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-center text-[11px] font-extrabold transition sm:px-4 sm:text-sm ${
                      isActive
                        ? "bg-emerald-500 text-white shadow-md"
                        : "text-blue-100 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${
                        isActive ? "bg-white text-emerald-700" : "bg-white/15 text-emerald-300"
                      }`}
                    >
                      {order}
                    </span>
                    <Icon className="hidden h-4 w-4 shrink-0 sm:inline" aria-hidden />
                    <span className="leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1. ĐĂNG KÝ & THÔNG BÁO (VNeID + BIỂU MẪU + BẢN DRAFT) */}
          {activeFlow === "registration" && <SolarRegistrationView />}

          {/* 2. BÁO GIÁ & LẮP ĐẶT NHANH (4 BƯỚC) */}
          {activeFlow === "quote-install" && (
            <div className="grid gap-5 md:grid-cols-2">
              {FAST_QUOTE_INSTALL_STEPS.map((item) => (
                <WorkflowStepCard key={`quote-${item.step}`} item={item} />
              ))}
            </div>
          )}

          {/* 3. BẢO TRÌ & XỬ LÝ SỰ CỐ (5 BƯỚC O&M) */}
          {activeFlow === "maintenance" && (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {MAINTENANCE_OM_STEPS.map((item) => (
                <WorkflowStepCard key={`om-${item.step}`} item={item} />
              ))}
            </div>
          )}

          {/* 4. CÁC TÀI LIỆU LIÊN QUAN (LUẬT, NGHỊ ĐỊNH, THÔNG TƯ, CHÍNH SÁCH) */}
          {activeFlow === "documents" && <LegalDocumentsView />}
        </div>
      </section>

      {/* Cẩm nang tra cứu Mã lỗi Inverter, Bất thường tấm pin & An toàn ngắt nguồn hiện ngay dưới tab Bảo trì */}
      {activeFlow === "maintenance" && <MaintenanceTroubleshootingGuide />}
    </>
  );
}
