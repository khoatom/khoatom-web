"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, FileCheck2, FolderKanban, HelpCircle, Layers, PhoneCall, Sun } from "lucide-react";

export type HomeTabKey = "linh-vuc" | "ap-mai" | "du-an" | "bao-tri" | "lien-he";

const TABS: { key: HomeTabKey; label: string; shortLabel: string; icon: typeof Layers }[] = [
  { key: "linh-vuc", label: "Lĩnh vực & Dịch vụ", shortLabel: "Lĩnh vực", icon: Layers },
  { key: "ap-mai", label: "Hệ thống Áp mái & Lumentree", shortLabel: "Áp mái", icon: Sun },
  { key: "du-an", label: "Dự án tiêu biểu", shortLabel: "Dự án", icon: FolderKanban },
  { key: "bao-tri", label: "Quy trình & Hỏi đáp (FAQ)", shortLabel: "Quy trình & FAQ", icon: HelpCircle },
  { key: "lien-he", label: "Giới thiệu & Liên hệ", shortLabel: "Liên hệ", icon: PhoneCall },
];

function resolveTabFromHash(hash: string): HomeTabKey | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "du-an") return "du-an";
  if (clean === "ap-mai" || clean === "ap-mai-lumentree") return "ap-mai";
  if (clean === "bao-tri" || clean === "cau-hoi-thuong-gap") return "bao-tri";
  if (clean === "lien-he" || clean === "gioi-thieu") return "lien-he";
  if (clean === "linh-vuc" || clean === "dich-vu-tom-tat") return "linh-vuc";
  return null;
}

export function HomeTabbedContent({
  sectorsTab,
  rooftopTab,
  projectsTab,
  processFaqTab,
  aboutContactTab,
}: {
  sectorsTab: ReactNode;
  rooftopTab: ReactNode;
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
      {activeTab !== "bao-tri" && <span id="bao-tri" className="scroll-mt-24" aria-hidden />}
      {activeTab !== "lien-he" && <span id="lien-he" className="scroll-mt-24" aria-hidden />}
      {activeTab !== "lien-he" && <span id="gioi-thieu" className="scroll-mt-24" aria-hidden />}

      {/* Thanh chọn Tab phân loại nội dung giúp Trang chủ ngắn gọn, dễ tra cứu */}
      <div className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-5 text-center">
            <span className="section-eyebrow">
              <Building2 className="h-3.5 w-3.5" aria-hidden />
              Khám phá nhanh theo danh mục
            </span>
            <h2 className="section-title">Hồ sơ năng lực, Dự án &amp; Thông tin KHOATOM</h2>
            <p className="section-subtitle">
              Chọn từng tab bên dưới để xem chi tiết lĩnh vực hoạt động, công trình áp mái Lumentree, dự án thực tế
              hoặc liên hệ kỹ sư KHOATOM.
            </p>
          </div>

          <div
            className="flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Phân loại nội dung trang chủ KHOATOM"
          >
            {TABS.map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition sm:px-5 sm:py-3 sm:text-sm ${
                    active
                      ? "bg-khoatom-blue text-white shadow-md shadow-blue-900/15"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-emerald-300" : "text-khoatom-blue"}`} aria-hidden />
                  <span>{label}</span>
                </button>
              );
            })}
            <Link
              href="/ho-so-nang-luc"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-khoatom-red/30 bg-red-50/80 px-4 py-2.5 text-xs font-extrabold text-khoatom-red transition hover:border-khoatom-red hover:bg-khoatom-red hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <FileCheck2 className="h-4 w-4" aria-hidden />
              <span>HSNL KHOATOM</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link
              href="/ho-so-nang-luc-tdc"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-500/35 bg-amber-50/90 px-4 py-2.5 text-xs font-extrabold text-amber-900 transition hover:border-amber-600 hover:bg-amber-600 hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <FileCheck2 className="h-4 w-4" aria-hidden />
              <span>HSNL TDC</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* Chỉ hiển thị nội dung của tab đang chọn để rút ngắn thanh cuộn */}
      <div role="tabpanel" className="min-h-[420px]">
        {activeTab === "linh-vuc" && sectorsTab}
        {activeTab === "ap-mai" && rooftopTab}
        {activeTab === "du-an" && projectsTab}
        {activeTab === "bao-tri" && processFaqTab}
        {activeTab === "lien-he" && aboutContactTab}
      </div>
    </section>
  );
}
