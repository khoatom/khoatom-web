"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, FileCheck2, FolderKanban, HelpCircle, Layers, Lock, PhoneCall } from "lucide-react";
import { ScenicBackdrop } from "@/components/ScenicBackdrop";
import type { ScenicBackgroundKey } from "@/lib/scenic-backgrounds";

export type HomeTabKey = "linh-vuc" | "du-an" | "bao-tri" | "lien-he";

const TAB_BACKDROP_MAP: Record<HomeTabKey, ScenicBackgroundKey> = {
  "linh-vuc": "tabSectors",
  "du-an": "tabProjects",
  "bao-tri": "tabProcess",
  "lien-he": "tabContact",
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

      {/* Thanh chọn Tab phân loại nội dung giúp Trang chủ ngắn gọn, dễ tra cứu — đổi nền mờ theo từng tab */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white py-8">
        <ScenicBackdrop
          key={activeTab}
          preset={TAB_BACKDROP_MAP[activeTab]}
          tone="light"
          blurClass="blur-[2px]"
          opacityClass="opacity-[0.26]"
        />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mb-5 text-center">
            <span className="section-eyebrow">
              <Building2 className="h-3.5 w-3.5" aria-hidden />
              Khám phá nhanh theo danh mục
            </span>
            <h2 className="section-title">Hồ sơ năng lực, Dự án &amp; Thông tin KHOATOM</h2>
            <p className="section-subtitle">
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
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-center text-xs font-extrabold transition sm:px-5 sm:py-3 sm:text-sm ${
                    active
                      ? "bg-khoatom-blue text-white shadow-md shadow-blue-900/15"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? "text-emerald-300" : "text-khoatom-blue"}`} aria-hidden />
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
            <Link
              href="/ho-so-nang-luc"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-khoatom-red/30 bg-red-50/80 px-3 py-2.5 text-center text-xs font-extrabold text-khoatom-red transition hover:border-khoatom-red hover:bg-khoatom-red hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden />
              <span>Hồ sơ năng lực</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
            <Link
              href="/ho-so-nang-luc-tdc"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-amber-500/35 bg-amber-50/90 px-3 py-2.5 text-center text-xs font-extrabold text-amber-900 transition hover:border-amber-600 hover:bg-amber-600 hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden />
              <span>Đối tác chiến lược</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
            <Link
              href="/quan-tri"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-slate-300 bg-slate-100/90 px-3 py-2.5 text-center text-xs font-extrabold text-slate-800 transition hover:border-khoatom-navy hover:bg-khoatom-navy hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <Lock className="h-4 w-4 shrink-0" aria-hidden />
              <span>Quản trị</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* Chỉ hiển thị nội dung của tab đang chọn để rút ngắn thanh cuộn */}
      <div role="tabpanel" className="relative min-h-[420px] overflow-hidden">
        <ScenicBackdrop
          key={`panel-${activeTab}`}
          preset={TAB_BACKDROP_MAP[activeTab]}
          tone="light"
          blurClass="blur-[3px]"
          opacityClass="opacity-[0.14]"
        />
        <div className="relative">
          {activeTab === "linh-vuc" && sectorsTab}
          {activeTab === "du-an" && projectsTab}
          {activeTab === "bao-tri" && processFaqTab}
          {activeTab === "lien-he" && aboutContactTab}
        </div>
      </div>
    </section>
  );
}
