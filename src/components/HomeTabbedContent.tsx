"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, FileCheck2, FolderKanban, HelpCircle, Layers, Lock, PhoneCall } from "lucide-react";
import { ScenicBackdrop, VerticalScenicStack } from "@/components/ScenicBackdrop";
import type { ScenicBackgroundKey } from "@/lib/scenic-backgrounds";

export type HomeTabKey = "linh-vuc" | "du-an" | "bao-tri" | "lien-he";

const TAB_BACKDROP_MAP: Record<HomeTabKey, ScenicBackgroundKey> = {
  "linh-vuc": "tabSectors",
  "du-an": "tabProjects",
  "bao-tri": "tabProcess",
  "lien-he": "tabContact",
};

const TAB_STACK_MAP: Record<HomeTabKey, ScenicBackgroundKey[]> = {
  "linh-vuc": ["tabSectors", "tabProjects", "hsnlKhoatom", "hsnlTdc"],
  "du-an": ["tabProjects"],
  "bao-tri": ["tabProcess", "pricingPage", "quanTriPortal"],
  "lien-he": ["tabContact"],
};

const TABS: { key: HomeTabKey; label: string; shortLabel: string; icon: typeof Layers }[] = [
  { key: "linh-vuc", label: "Lĩnh vực & Giải pháp", shortLabel: "Lĩnh vực", icon: Layers },
  { key: "du-an", label: "Dự án & Áp mái", shortLabel: "Dự án", icon: FolderKanban },
  { key: "bao-tri", label: "Quy trình, Đăng ký & Pháp lý", shortLabel: "Quy trình", icon: HelpCircle },
  { key: "lien-he", label: "Liên hệ & Hỗ trợ Zalo", shortLabel: "Liên hệ", icon: PhoneCall },
];

function resolveTabFromHash(hash: string): HomeTabKey | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "du-an" || clean === "ap-mai" || clean === "ap-mai-lumentree") return "du-an";
  if (
    clean === "quy-trinh" ||
    clean === "bao-tri" ||
    clean === "dang-ky-vneid" ||
    clean === "tai-lieu-phap-ly" ||
    clean === "cau-hoi-thuong-gap"
  ) {
    return "bao-tri";
  }
  if (clean === "lien-he" || clean === "gioi-thieu") return "lien-he";
  if (clean === "linh-vuc" || clean === "dich-vu-tom-tat") return "linh-vuc";
  return null;
}

export function HomeTabbedContent({
  sectorsTab,
  projectsTab,
  processFaqTab,
  aboutContactTab,
}: {
  sectorsTab: ReactNode;
  projectsTab: ReactNode;
  processFaqTab: ReactNode;
  aboutContactTab: ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<HomeTabKey>("linh-vuc");

  useEffect(() => {
    function syncHash() {
      if (typeof window === "undefined") return;
      const mapped = resolveTabFromHash(window.location.hash);
      if (mapped) {
        setActiveTab(mapped);
        const hub = document.getElementById("kham-pha-khoatom");
        if (hub) {
          window.setTimeout(() => {
            hub.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 40);
        }
      }
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <section id="kham-pha-khoatom" className="scroll-mt-24 border-t border-slate-200/90 bg-white">
      {/* Neo ẩn cho các đường dẫn menu /#du-an, /#bao-tri, /#lien-he, /#gioi-thieu khi tab chưa mở (tránh trùng ID) */}
      {activeTab !== "du-an" && <span id="du-an" className="scroll-mt-24" aria-hidden />}
      {activeTab !== "bao-tri" && <span id="quy-trinh" className="scroll-mt-24" aria-hidden />}
      {activeTab !== "bao-tri" && <span id="bao-tri" className="scroll-mt-24" aria-hidden />}
      {activeTab !== "lien-he" && <span id="lien-he" className="scroll-mt-24" aria-hidden />}
      {activeTab !== "lien-he" && <span id="gioi-thieu" className="scroll-mt-24" aria-hidden />}

      {/* Thanh chọn Tab phân loại nội dung phong cách PECC2 ESE — hình nền sắc nét đổi theo từng tab */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-[#081536] py-10 text-white">
        <ScenicBackdrop
          key={activeTab}
          preset={TAB_BACKDROP_MAP[activeTab]}
          tone="dark"
          scrim="pecc2-bottom"
          opacityClass="opacity-95"
        />
        <div className="relative mx-auto max-w-7xl px-4">
          <div key={`hdr-${activeTab}`} className="mb-6 text-center animate-pecc2-slide-right">
            <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-xs">
              <Building2 className="h-3.5 w-3.5" aria-hidden />
              Khám phá nhanh theo danh mục
            </span>
            <h2 className="text-center text-2xl font-black tracking-tight text-white drop-shadow-sm md:text-3xl">
              Hồ sơ năng lực, Dự án &amp; Thông tin KHOATOM
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-center text-sm leading-relaxed text-blue-100/95 md:text-base">
              Chọn từng tab bên dưới để xem chi tiết lĩnh vực hoạt động, dự án &amp; hệ thống áp mái Lumentree, quy
              trình bảo trì hoặc liên hệ kỹ sư KHOATOM.
            </p>
          </div>

          <div
            className="khoatom-mobile-2col grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center"
            role="tablist"
            aria-label="Phân loại nội dung trang chủ KHOATOM"
          >
            {TABS.map(({ key, label, shortLabel, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-center text-xs font-extrabold transition duration-300 sm:px-5 sm:py-3 sm:text-sm ${
                    active
                      ? "bg-[#f59e0b] text-slate-950 shadow-lg shadow-amber-500/25 ring-2 ring-white/80"
                      : "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-amber-300 hover:bg-white/20"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? "text-slate-950" : "text-emerald-300"}`} aria-hidden />
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
            <Link
              href="/ho-so-nang-luc"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-red-300/60 bg-khoatom-red/85 px-3 py-2.5 text-center text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-khoatom-red sm:px-5 sm:py-3 sm:text-sm"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden />
              <span>Hồ sơ năng lực</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
            <Link
              href="/ho-so-nang-luc-tdc"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-amber-300/60 bg-amber-500/20 px-3 py-2.5 text-center text-xs font-extrabold text-amber-100 backdrop-blur-sm transition hover:bg-amber-500 hover:text-slate-950 sm:px-5 sm:py-3 sm:text-sm"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden />
              <span>Đối tác chiến lược</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
            <Link
              href="/quan-tri"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/30 bg-slate-900/60 px-3 py-2.5 text-center text-xs font-extrabold text-slate-100 backdrop-blur-sm transition hover:bg-white hover:text-khoatom-navy sm:px-5 sm:py-3 sm:text-sm"
            >
              <Lock className="h-4 w-4 shrink-0" aria-hidden />
              <span>Quản trị</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* Tab Dự án & Liên hệ dùng nền sáng dịu phiên bản trước; Tab Lĩnh vực & Quy trình dùng dải nền nối tiếp */}
      <div
        role="tabpanel"
        className={`relative min-h-[420px] overflow-x-clip ${
          activeTab === "du-an" || activeTab === "lien-he" ? "" : "bg-slate-950"
        }`}
      >
        {activeTab === "du-an" || activeTab === "lien-he" ? (
          <ScenicBackdrop
            key={`panel-${activeTab}`}
            preset={TAB_BACKDROP_MAP[activeTab]}
            tone="light"
            scrim="light-balanced"
            opacityClass="opacity-35"
          />
        ) : (
          <VerticalScenicStack
            key={`panel-${activeTab}`}
            presets={TAB_STACK_MAP[activeTab]}
          />
        )}
        <div key={`content-${activeTab}`} className="relative z-10 animate-tab-reveal">
          {activeTab === "linh-vuc" && sectorsTab}
          {activeTab === "du-an" && projectsTab}
          {activeTab === "bao-tri" && processFaqTab}
          {activeTab === "lien-he" && aboutContactTab}
        </div>
      </div>
    </section>
  );
}
