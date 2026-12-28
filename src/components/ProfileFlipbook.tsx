"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCheck2,
  HardHat,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import type { CompanyProfileBundle, ProfileLang } from "@/lib/company-profile-data";
import type { ProfileCompanySettings } from "@/components/CompanyProfileView";

type FlipbookPage = {
  pageNumber: number;
  chapterTag: string;
  title: string;
  dark?: boolean;
  render: () => ReactNode;
};

function PageHeader({
  tag,
  title,
  brand,
  pageNumber,
  dark = false,
}: {
  tag: string;
  title: string;
  brand: string;
  pageNumber: number;
  dark?: boolean;
}) {
  return (
    <div
      className={`mb-3 flex items-center justify-between gap-2 border-b pb-2.5 ${
        dark ? "border-white/15" : "border-slate-200"
      }`}
    >
      <div className="min-w-0">
        <p
          className={`text-[10px] font-extrabold tracking-widest uppercase ${
            dark ? "text-emerald-300" : "text-khoatom-blue"
          }`}
        >
          {tag}
        </p>
        <h3
          className={`truncate text-sm font-black sm:text-base ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          {title}
        </h3>
      </div>
      <span
        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold tabular-nums ${
          dark ? "bg-white/10 text-blue-100" : "bg-slate-100 text-slate-600"
        }`}
      >
        {brand} • {String(pageNumber).padStart(2, "0")}/20
      </span>
    </div>
  );
}

function PageFooter({
  legalIdLine,
  pageNumber,
  dark = false,
}: {
  legalIdLine: string;
  pageNumber: number;
  dark?: boolean;
}) {
  return (
    <div
      className={`mt-auto flex items-center justify-between border-t pt-2.5 text-[10px] font-semibold ${
        dark ? "border-white/15 text-blue-200/80" : "border-slate-200/80 text-slate-400"
      }`}
    >
      <span className="truncate">{legalIdLine}</span>
      <span className="shrink-0 tabular-nums">Trang {pageNumber} / 20</span>
    </div>
  );
}

export function ProfileFlipbook({
  bundle,
  settings,
  lang,
}: {
  bundle: CompanyProfileBundle;
  settings: ProfileCompanySettings;
  lang: ProfileLang;
}) {
  const [desktopSpread, setDesktopSpread] = useState(0); // 0..9 (2 pages per spread)
  const [mobilePage, setMobilePage] = useState(0); // 0..19 (1 page on mobile)
  const [flipDir, setFlipDir] = useState<"next" | "prev">("next");
  const touchStartX = useRef<number | null>(null);

  const ui = bundle.ui;
  const isTdc = bundle.id === "tdc";

  const tocEntries = useMemo(
    () => [
      { page: 1, label: lang === "vi" ? "Trang bìa & Chỉ số năng lực" : "Cover & Key Metrics" },
      { page: 2, label: lang === "vi" ? "Mục lục & Tổng quan Hồ sơ" : "Table of Contents & Overview" },
      { page: 3, label: lang === "vi" ? "Thư ngỏ Ban Giám đốc" : "Director's Foreword" },
      { page: 4, label: lang === "vi" ? "Hồ sơ Pháp lý & Tư cách Dự thầu" : "Corporate Legal & e-GP" },
      { page: 5, label: lang === "vi" ? "Danh mục Ngành nghề Đăng ký" : "Licensed Business Codes" },
      { page: 6, label: lang === "vi" ? "Tầm nhìn · Sứ mệnh · Định vị" : "Vision · Mission · Positioning" },
      { page: 7, label: lang === "vi" ? "5 Giá trị Cốt lõi & Văn hóa" : "5 Core Values & Culture" },
      { page: 8, label: lang === "vi" ? "Lợi thế Cạnh tranh Cốt lõi" : "Competitive Differentiators" },
      { page: 9, label: lang === "vi" ? "Hệ sinh thái Giải pháp (Phần 1)" : "Technical Ecosystem (Part 1)" },
      { page: 10, label: lang === "vi" ? "Hệ sinh thái Giải pháp (Phần 2)" : "Technical Ecosystem (Part 2)" },
      { page: 11, label: lang === "vi" ? "Bộ máy Tổ chức & Phòng ban" : "Org Chart & Departments" },
      { page: 12, label: lang === "vi" ? "Hệ thống 21 Quy trình SOP" : "21 ISO-Aligned SOPs" },
      { page: 13, label: lang === "vi" ? "Thiết bị Đo kiểm & Công cụ" : "Testing & Inspection Gear" },
      { page: 14, label: lang === "vi" ? "Đội máy Cơ giới & Thi công" : "Machinery & Construction Fleet" },
      { page: 15, label: lang === "vi" ? "An toàn Lao động & HSE" : "HSE & Zero-Incident Policy" },
      { page: 16, label: lang === "vi" ? "Bảo hành · O&M & Hậu mãi" : "Warranty · O&M & After-sales" },
      { page: 17, label: lang === "vi" ? "Dự án Nhà máy Điện & O&M" : "Utility Power Plant Projects" },
      { page: 18, label: lang === "vi" ? "Dự án Hạ tầng & Xây lắp" : "Civil & Infrastructure Projects" },
      { page: 19, label: lang === "vi" ? "Dự án Áp mái C&I & Sạc EV" : "C&I Rooftop & EV Projects" },
      { page: 20, label: lang === "vi" ? "Liên hệ Mời thầu & Bìa sau" : "Tender Contact & Back Cover" },
    ],
    [lang],
  );

  const jumpToPage = useCallback((page1Based: number) => {
    const idx = Math.max(0, Math.min(19, page1Based - 1));
    setMobilePage((prev) => {
      setFlipDir(idx >= prev ? "next" : "prev");
      return idx;
    });
    setDesktopSpread(Math.floor(idx / 2));
  }, []);

  const pages: FlipbookPage[] = useMemo(() => {
    const powerProjects = bundle.trackRecords.filter((t) => t.category === "power-plant");
    const infraProjects = bundle.trackRecords.filter((t) => t.category === "infra");
    const rooftopProjects = bundle.trackRecords.filter((t) => t.category === "rooftop-ev");

    return [
      // PAGE 1: Cover
      {
        pageNumber: 1,
        chapterTag: "COVER • 2026",
        title: bundle.shortBrand,
        dark: true,
        render: () => (
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl bg-[#071636] p-5 text-white">
            <Image
              src={bundle.coverImage}
              alt={bundle.coverImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-35"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071636]/80 via-[#071636]/65 to-[#071636]/95" />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-white p-1 shadow-md">
                  <Image src={settings.logoUrl} alt={bundle.shortBrand} fill className="object-contain" />
                </div>
                <div>
                  <p className="text-xs font-black tracking-wider text-emerald-300 uppercase">{bundle.shortBrand}</p>
                  <p className="text-[10px] text-blue-100/90">{bundle.egpBadgeValue}</p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-200">
                {bundle.egpBadgeTitle}
              </span>
            </div>

            <div className="relative my-auto py-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-wider text-blue-100 uppercase">
                <Sparkles className="h-3 w-3 text-emerald-300" />
                {ui.ch1Badge[lang]}
              </span>
              <h2 className="mt-3 text-xl font-black leading-tight tracking-tight text-white sm:text-2xl">
                {bundle.shortBrand} — {ui.coverHeadingAccent[lang]}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-blue-100/90 line-clamp-4">{ui.coverDesc[lang]}</p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {bundle.heroMetrics.slice(0, 4).map((m) => (
                  <div
                    key={m.label.vi}
                    className="rounded-xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-xs"
                  >
                    <p className="text-lg font-black text-emerald-300 tabular-nums">
                      {m.value}
                      {m.unit ? <span className="ml-0.5 text-xs font-bold">{m.unit}</span> : null}
                    </p>
                    <p className="text-[11px] font-bold text-white">{m.label[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/15 pt-3 text-[10px] text-blue-200">
              <span>{settings.companyName}</span>
              <span className="font-bold text-emerald-300">01 / 20</span>
            </div>
          </div>
        ),
      },

      // PAGE 2: Table of Contents
      {
        pageNumber: 2,
        chapterTag: "MỤC LỤC • INDEX",
        title: lang === "vi" ? "Mục lục Hồ sơ năng lực (20 trang)" : "Profile Directory (20 Pages)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="MỤC LỤC TỔNG QUAN"
              title={lang === "vi" ? "Mục lục 20 trang (Nhấn để lật nhanh)" : "20-Page Contents (Click to Jump)"}
              brand={bundle.shortBrand}
              pageNumber={2}
            />
            <div className="grid flex-1 grid-cols-1 gap-1 sm:grid-cols-2">
              {tocEntries.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => jumpToPage(item.page)}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-left text-[11px] transition hover:border-khoatom-blue hover:bg-blue-50"
                >
                  <span className="truncate font-semibold text-slate-800">{item.label}</span>
                  <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-black text-khoatom-blue tabular-nums shadow-2xs">
                    Tr.{String(item.page).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={2} />
          </div>
        ),
      },

      // PAGE 3: Foreword
      {
        pageNumber: 3,
        chapterTag: "CHƯƠNG 01",
        title: ui.forewordEyebrow[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 01 • THƯ NGỎ"
              title={ui.forewordEyebrow[lang]}
              brand={bundle.shortBrand}
              pageNumber={3}
            />
            <div className="flex-1 space-y-3 text-xs leading-relaxed text-slate-700">
              <p className="font-bold text-khoatom-blue">{ui.forewordP1[lang]}</p>
              <p>{ui.forewordP2[lang]}</p>
              <p>{ui.forewordP3[lang]}</p>
              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5">
                <p className="text-[11px] italic text-slate-600">{ui.forewordSignOff[lang]}</p>
                <p className="mt-1.5 text-sm font-black text-khoatom-navy">{ui.directorName[lang]}</p>
                <p className="text-[11px] font-semibold text-slate-500">{ui.directorRole[lang]}</p>
              </div>
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={3} />
          </div>
        ),
      },

      // PAGE 4: Legal Profile
      {
        pageNumber: 4,
        chapterTag: "CHƯƠNG 01",
        title: ui.legalCardTitle[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 01 • PHÁP LÝ"
              title={ui.legalCardTitle[lang]}
              brand={bundle.shortBrand}
              pageNumber={4}
            />
            <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
              {bundle.legalRows.slice(0, 8).map((row) => (
                <div
                  key={row.label.vi}
                  className={`rounded-lg border px-3 py-2 text-[11px] ${
                    row.highlight ? "border-blue-200 bg-blue-50/70" : "border-slate-200/80 bg-white"
                  }`}
                >
                  <p className="font-bold text-slate-500">{row.label[lang]}</p>
                  <p className="mt-0.5 font-extrabold text-slate-900">{row.value[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={4} />
          </div>
        ),
      },

      // PAGE 5: Business Lines
      {
        pageNumber: 5,
        chapterTag: "CHƯƠNG 01",
        title: ui.codesHeading[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 01 • NGÀNH NGHỀ"
              title={ui.codesHeading[lang]}
              brand={bundle.shortBrand}
              pageNumber={5}
            />
            <p className="mb-2.5 text-[11px] text-slate-600">{ui.codesSub[lang]}</p>
            <div className="grid flex-1 grid-cols-1 gap-2 overflow-y-auto pr-1">
              {bundle.businessClusters.map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-black text-khoatom-blue">{c.title[lang]}</p>
                    <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {c.codes.slice(0, 3).join(", ")}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">{c.summary[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={5} />
          </div>
        ),
      },

      // PAGE 6: Vision, Mission, Positioning
      {
        pageNumber: 6,
        chapterTag: "CHƯƠNG 02",
        title: ui.ch2Title[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 02 • ĐỊNH HƯỚNG"
              title={lang === "vi" ? "Tầm nhìn · Sứ mệnh · Định vị Thương hiệu" : "Vision · Mission · Positioning"}
              brand={bundle.shortBrand}
              pageNumber={6}
            />
            <div className="flex-1 space-y-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5">
                <p className="text-[10px] font-black tracking-wider text-khoatom-blue uppercase">{ui.visionTag[lang]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">{ui.visionBody[lang]}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                <p className="text-[10px] font-black tracking-wider text-emerald-700 uppercase">{ui.missionTag[lang]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">{ui.missionBody[lang]}</p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                <p className="text-[10px] font-black tracking-wider text-amber-800 uppercase">{ui.brandTag[lang]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">{ui.brandBody[lang]}</p>
              </div>
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={6} />
          </div>
        ),
      },

      // PAGE 7: 5 Core Values
      {
        pageNumber: 7,
        chapterTag: "CHƯƠNG 02",
        title: ui.wheelTitle[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 02 • GIÁ TRỊ CỐT LÕI"
              title={ui.wheelTitle[lang]}
              brand={bundle.shortBrand}
              pageNumber={7}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {bundle.coreValues.map((val) => (
                <div key={val.id} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5">
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white"
                    style={{ backgroundColor: val.color }}
                  >
                    {val.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900">{val.title[lang]}</p>
                    <p className="text-[11px] font-semibold text-slate-600">{val.tagline[lang]}</p>
                    {val.meaning[0] && (
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-500">{val.meaning[0][lang]}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={7} />
          </div>
        ),
      },

      // PAGE 8: Competitive Differentiators
      {
        pageNumber: 8,
        chapterTag: "CHƯƠNG 02",
        title: lang === "vi" ? "Lợi thế Cạnh tranh Cốt lõi" : "Competitive Differentiators",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 02 • LỢI THẾ CẠNH TRANH"
              title={lang === "vi" ? "Điểm khác biệt khi chọn đối tác" : "Why Choose Us"}
              brand={bundle.shortBrand}
              pageNumber={8}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 overflow-y-auto pr-1">
              {bundle.differentiators.map((d) => (
                <div key={d.code} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-khoatom-blue px-2 py-0.5 text-[10px] font-black text-white">
                      {d.code}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {d.badge[lang]}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-black text-slate-900">{d.title[lang]}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{d.desc[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={8} />
          </div>
        ),
      },

      // PAGE 9: Ecosystem Part 1
      {
        pageNumber: 9,
        chapterTag: "CHƯƠNG 03",
        title: lang === "vi" ? "Hệ sinh thái Giải pháp (Phần 1)" : "Technical Ecosystem (Part 1)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 03 • HỆ SINH THÁI (1/2)"
              title={lang === "vi" ? "Các mảng năng lực kỹ thuật trọng tâm" : "Core Technical Domains"}
              brand={bundle.shortBrand}
              pageNumber={9}
            />
            <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
              {bundle.orbitalRings.slice(0, 4).map((ring) => (
                <div key={ring.id} className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase" style={{ color: ring.accent }}>
                      {ring.code} • {ring.subtitle[lang]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-black text-slate-900">{ring.title[lang]}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">{ring.description[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={9} />
          </div>
        ),
      },

      // PAGE 10: Ecosystem Part 2
      {
        pageNumber: 10,
        chapterTag: "CHƯƠNG 03",
        title: lang === "vi" ? "Hệ sinh thái Giải pháp (Phần 2)" : "Technical Ecosystem (Part 2)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 03 • HỆ SINH THÁI (2/2)"
              title={lang === "vi" ? "Giải pháp mở rộng & Tích hợp" : "Extended & Integrated Solutions"}
              brand={bundle.shortBrand}
              pageNumber={10}
            />
            <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
              {bundle.orbitalRings.slice(4).map((ring) => (
                <div key={ring.id} className="rounded-xl border border-slate-200 bg-white p-3">
                  <span className="text-[10px] font-black uppercase" style={{ color: ring.accent }}>
                    {ring.code} • {ring.subtitle[lang]}
                  </span>
                  <p className="mt-0.5 text-xs font-black text-slate-900">{ring.title[lang]}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">{ring.description[lang]}</p>
                </div>
              ))}
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-[11px] text-slate-700">
                <p className="font-black text-khoatom-blue">
                  <Layers className="mr-1 inline h-3.5 w-3.5" />
                  {lang === "vi" ? "Liên kết chuỗi cung ứng & Thi công đồng bộ" : "Integrated EPC & O&M"}
                </p>
                <p className="mt-1 leading-relaxed">
                  {lang === "vi"
                    ? "Kết nối đồng bộ từ khảo sát, thiết kế 3D, cung ứng thiết bị Tier 1 chính hãng đến thi công, đóng điện EVN và bảo trì O&M."
                    : "End-to-end delivery from site survey, 3D design, Tier-1 supply, construction, grid connection, to long-term O&M."}
                </p>
              </div>
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={10} />
          </div>
        ),
      },

      // PAGE 11: Org Chart
      {
        pageNumber: 11,
        chapterTag: "CHƯƠNG 04",
        title: lang === "vi" ? "Sơ đồ Tổ chức & Bộ máy" : "Organization & Departments",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 04 • TỔ CHỨC"
              title={lang === "vi" ? "Bộ máy Điều hành & Phòng ban" : "Management & Departments"}
              brand={bundle.shortBrand}
              pageNumber={11}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {bundle.departments.map((dept) => (
                <div key={dept.code} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-khoatom-navy px-2 py-0.5 text-[10px] font-black text-white">
                      {dept.code}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700">{dept.sopCount[lang]}</span>
                  </div>
                  <p className="mt-1 text-xs font-black text-slate-900">{dept.name[lang]}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600">{dept.role[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={11} />
          </div>
        ),
      },

      // PAGE 12: SOPs
      {
        pageNumber: 12,
        chapterTag: "CHƯƠNG 04",
        title: lang === "vi" ? "Hệ thống Quy trình SOP Chuẩn hóa" : "Standardized ISO SOPs",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 04 • QUY TRÌNH SOP"
              title={lang === "vi" ? "Chuẩn hóa Vận hành & Biểu mẫu" : "Standard Operating Procedures"}
              brand={bundle.shortBrand}
              pageNumber={12}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {bundle.departments.map((dept) => (
                <div key={dept.code} className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <p className="text-[11px] font-black text-khoatom-blue">
                    {dept.name[lang]} ({dept.linkedForms})
                  </p>
                  <ul className="mt-1 space-y-0.5">
                    {dept.sops.slice(0, 3).map((sop) => (
                      <li key={sop.vi} className="flex items-start gap-1.5 text-[10px] text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-khoatom-green" />
                        <span>{sop[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={12} />
          </div>
        ),
      },

      // PAGE 13: Testing Equipment
      {
        pageNumber: 13,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Thiết bị Đo kiểm & Công cụ Chuyên dụng" : "Testing & Inspection Equipment",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 05 • THIẾT BỊ ĐO KIỂM"
              title={lang === "vi" ? "Năng lực Đo kiểm & Chẩn đoán" : "Diagnostics & Testing Fleet"}
              brand={bundle.shortBrand}
              pageNumber={13}
            />
            <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
              {bundle.equipmentGroups.slice(0, 2).map((grp) => (
                <div key={grp.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <p className="flex items-center gap-1.5 text-xs font-black text-khoatom-blue">
                    <Cpu className="h-3.5 w-3.5" />
                    {grp.category[lang]}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {grp.items.slice(0, 4).map((it) => (
                      <div key={it.name.vi} className="rounded-lg bg-white p-2 text-[10px] shadow-2xs">
                        <p className="font-bold text-slate-900">{it.name[lang]}</p>
                        <p className="text-slate-500">
                          {it.spec[lang]} • {it.purpose[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={13} />
          </div>
        ),
      },

      // PAGE 14: Machinery Gallery / Extra Equipment
      {
        pageNumber: 14,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Đội máy Cơ giới & Thiết bị Thi công" : "Machinery & Field Tools",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 05 • MÁY MÓC THI CÔNG"
              title={bundle.machineryGalleryTitle?.[lang] ?? (lang === "vi" ? "Thiết bị & Công cụ Hiện trường" : "Field Equipment")}
              brand={bundle.shortBrand}
              pageNumber={14}
            />
            <div className="flex-1 overflow-y-auto pr-1">
              {bundle.machineryGallery && bundle.machineryGallery.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {bundle.machineryGallery.slice(0, 4).map((m) => (
                    <div key={m.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <div className="relative aspect-[16/10] bg-slate-900">
                        <Image src={m.imageUrl} alt={m.title[lang]} fill sizes="260px" className="object-cover" />
                      </div>
                      <div className="p-2">
                        <p className="truncate text-[10px] font-black text-khoatom-blue">{m.badge[lang]}</p>
                        <p className="truncate text-[11px] font-bold text-slate-900">{m.title[lang]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {bundle.equipmentGroups.slice(2).map((grp) => (
                    <div key={grp.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                      <p className="flex items-center gap-1.5 text-xs font-black text-khoatom-blue">
                        <Wrench className="h-3.5 w-3.5" />
                        {grp.category[lang]}
                      </p>
                      <div className="mt-2 space-y-1.5">
                        {grp.items.map((it) => (
                          <div key={it.name.vi} className="rounded-lg bg-white p-2 text-[10px] shadow-2xs">
                            <p className="font-bold text-slate-900">{it.name[lang]}</p>
                            <p className="text-slate-500">{it.spec[lang]}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={14} />
          </div>
        ),
      },

      // PAGE 15: HSE Policy
      {
        pageNumber: 15,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Chính sách An toàn HSE & Môi trường" : "HSE & Zero-Incident Policy",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 05 • AN TOÀN HSE"
              title={lang === "vi" ? "Cam kết An toàn Tuyệt đối (HSE)" : "HSE Commitments"}
              brand={bundle.shortBrand}
              pageNumber={15}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {bundle.hseCommitments.map((h) => (
                <div key={h.code} className="flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3">
                  <HardHat className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <div>
                    <p className="text-xs font-black text-slate-900">
                      {h.code} — {h.title[lang]}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{h.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={15} />
          </div>
        ),
      },

      // PAGE 16: Warranty & O&M
      {
        pageNumber: 16,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Bảo hành · Bảo trì O&M & Chống ăn mòn biển" : "Warranty · O&M & Coastal Protection",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 05 • BẢO HÀNH & O&M"
              title={lang === "vi" ? "Cam kết Bảo hành & Hậu mãi Dài hạn" : "Warranty & Long-Term O&M"}
              brand={bundle.shortBrand}
              pageNumber={16}
            />
            <div className="flex-1 space-y-2.5 text-xs">
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5">
                <p className="flex items-center gap-1.5 font-black text-khoatom-blue">
                  <ShieldCheck className="h-4 w-4" />
                  {lang === "vi" ? "Bảo hành lắp đặt 02 năm + Bảo hành NSX" : "2-Year Workmanship + OEM Warranty"}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                  {lang === "vi"
                    ? "Cam kết bảo hành, bảo trì lắp đặt 24 tháng trực tiếp tại công trình, đồng thời hỗ trợ bảo hành thiết bị chính hãng (12–30 năm tấm pin, 5–10 năm Inverter/Pin lưu trữ)."
                    : "24-month on-site workmanship warranty plus full OEM warranty support (12–30 yrs PV panels, 5–10 yrs Inverters/ESS)."}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="flex items-center gap-1.5 font-black text-slate-900">
                  <Award className="h-4 w-4 text-amber-600" />
                  {lang === "vi" ? "Chuẩn chống ăn mòn vùng biển Nam Trung Bộ" : "Coastal Marine Corrosion Standard"}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  {lang === "vi"
                    ? "Sử dụng khung nhôm anod hóa, bu-lông Inox 304/316, tủ điện IP65/IP66, tiếp địa & chống sét lan truyền SPD đúng TCVN/IEC."
                    : "Anodized aluminum rails, SUS304/316 fasteners, IP65/IP66 enclosures, and IEC/TCVN surge protection."}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                <p className="flex items-center gap-1.5 font-black text-emerald-800">
                  <Target className="h-4 w-4" />
                  {lang === "vi" ? "Phản hồi sự cố & O&M 24/7" : "24/7 O&M Response"}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                  {lang === "vi"
                    ? "Giám sát sản lượng online, vệ sinh tấm pin định kỳ, kiểm tra nhiệt ảnh FLIR và siết lực định kỳ."
                    : "Online SCADA monitoring, periodic PV cleaning, FLIR thermography, and preventive torque checks."}
                </p>
              </div>
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={16} />
          </div>
        ),
      },

      // PAGE 17: Power Plant Projects
      {
        pageNumber: 17,
        chapterTag: "CHƯƠNG 06",
        title: lang === "vi" ? "Dự án Nhà máy Điện & O&M" : "Utility Power Plant Projects",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 06 • DỰ ÁN (1/3)"
              title={lang === "vi" ? "Nhà máy Điện & Bảo trì O&M" : "Power Plants & O&M"}
              brand={bundle.shortBrand}
              pageNumber={17}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {(powerProjects.length ? powerProjects : bundle.trackRecords.slice(0, 4)).slice(0, 4).map((p) => (
                <div key={p.id} className="flex gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-black text-slate-900">{p.title[lang]}</p>
                    <p className="text-[10px] font-bold text-khoatom-blue">
                      {p.scale[lang]} • {p.location[lang]} ({p.year})
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={17} />
          </div>
        ),
      },

      // PAGE 18: Infrastructure Projects
      {
        pageNumber: 18,
        chapterTag: "CHƯƠNG 06",
        title: lang === "vi" ? "Dự án Hạ tầng & Xây lắp" : "Civil & Infrastructure Projects",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 06 • DỰ ÁN (2/3)"
              title={lang === "vi" ? "Hạ tầng, Xây lắp & Công trình" : "Infrastructure & Civil Works"}
              brand={bundle.shortBrand}
              pageNumber={18}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {(infraProjects.length ? infraProjects : bundle.trackRecords.slice(4, 8)).slice(0, 4).map((p) => (
                <div key={p.id} className="flex gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-black text-slate-900">{p.title[lang]}</p>
                    <p className="text-[10px] font-bold text-emerald-700">
                      {p.scale[lang]} • {p.location[lang]} ({p.year})
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={18} />
          </div>
        ),
      },

      // PAGE 19: Rooftop & EV Projects
      {
        pageNumber: 19,
        chapterTag: "CHƯƠNG 06",
        title: lang === "vi" ? "Dự án Áp mái C&I & Trạm sạc EV" : "C&I Rooftop & EV Projects",
        render: () => (
          <div className="flex h-full flex-col">
            <PageHeader
              tag="CHƯƠNG 06 • DỰ ÁN (3/3)"
              title={lang === "vi" ? "Điện mặt trời Áp mái & Hạ tầng EV" : "Rooftop Solar & EV Charging"}
              brand={bundle.shortBrand}
              pageNumber={19}
            />
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {(rooftopProjects.length ? rooftopProjects : bundle.trackRecords.slice(0, 4)).slice(0, 4).map((p) => (
                <div key={p.id} className="flex gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-black text-slate-900">{p.title[lang]}</p>
                    <p className="text-[10px] font-bold text-amber-700">
                      {p.scale[lang]} • {p.location[lang]} ({p.year})
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter legalIdLine={bundle.legalIdLine} pageNumber={19} />
          </div>
        ),
      },

      // PAGE 20: Back Cover & Tender Contact
      {
        pageNumber: 20,
        chapterTag: "CHƯƠNG 07 • BÌA SAU",
        title: ui.backDeskLabel[lang],
        dark: true,
        render: () => (
          <div className="flex h-full flex-col justify-between rounded-xl bg-gradient-to-br from-khoatom-navy via-[#0a214d] to-[#071636] p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-200">
                {ui.backBadge[lang]}
              </span>
              <span className="text-[10px] font-bold text-blue-200">20 / 20</span>
            </div>

            <div className="my-auto space-y-3 py-3">
              <h3 className="text-lg font-black leading-snug text-white">{settings.companyName}</h3>
              <p className="text-xs leading-relaxed text-blue-100/90">{ui.backDesc[lang]}</p>

              <div className="space-y-2 rounded-xl border border-white/15 bg-white/10 p-3.5 text-xs backdrop-blur-xs">
                <p className="flex items-center gap-2 font-bold">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
                  Hotline: {settings.phone1}
                  {settings.phone2 && settings.phone2 !== settings.phone1 ? ` / ${settings.phone2}` : ""}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-300" />
                  {settings.email}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{settings.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href="/#uoc-tinh-nhanh"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-khoatom-green px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  {ui.backEstimatorBtn[lang]}
                </Link>
                {!isTdc && (
                  <Link
                    href={bundle.partnerSwitchHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    {bundle.partnerSwitchLabel[lang]}
                  </Link>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[10px] text-blue-200/85">
              <span>{bundle.bankShortLine}</span>
              <span>© 2026 {bundle.shortBrand}</span>
            </div>
          </div>
        ),
      },
    ];
  }, [bundle, settings, lang, tocEntries, ui, isTdc, jumpToPage]);

  const totalSpreads = 10; // 20 pages / 2

  const goPrev = useCallback(() => {
    setFlipDir("prev");
    setDesktopSpread((s) => Math.max(0, s - 1));
    setMobilePage((p) => Math.max(0, p - 1));
  }, []);

  const goNext = useCallback(() => {
    setFlipDir("next");
    setDesktopSpread((s) => Math.min(totalSpreads - 1, s + 1));
    setMobilePage((p) => Math.min(19, p + 1));
  }, [totalSpreads]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  const leftPage = pages[desktopSpread * 2];
  const rightPage = pages[desktopSpread * 2 + 1];
  const activeMobilePage = pages[mobilePage];

  return (
    <section className="bg-gradient-to-b from-slate-100 via-slate-50 to-white py-8 lg:py-12 print:hidden">
      <div className="mx-auto max-w-7xl px-4">
        {/* Thanh điều khiển Sách lật 3D */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-khoatom-blue">
              <BookOpen className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-black text-slate-900 sm:text-sm">
                {lang === "vi"
                  ? `Hồ sơ năng lực ${bundle.shortBrand} — Dạng Sách lật 3D (20 trang)`
                  : `${bundle.shortBrand} Company Profile — 3D Flipbook (20 Pages)`}
              </p>
              <p className="text-[11px] text-slate-500">
                {lang === "vi"
                  ? "Dùng nút Lật trang, phím mũi tên ← / → hoặc vuốt ngang trên điện thoại"
                  : "Use Prev/Next buttons, ← / → arrow keys, or swipe on mobile"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={desktopSpread === 0 && mobilePage === 0}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-khoatom-blue hover:text-khoatom-blue disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {lang === "vi" ? "Trang trước" : "Prev"}
            </button>

            <select
              aria-label="Chọn nhanh trang hồ sơ"
              value={mobilePage + 1}
              onChange={(e) => jumpToPage(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-bold text-slate-800"
            >
              {pages.map((p) => (
                <option key={p.pageNumber} value={p.pageNumber}>
                  Trang {String(p.pageNumber).padStart(2, "0")} / 20
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={goNext}
              disabled={desktopSpread === totalSpreads - 1 && mobilePage === pages.length - 1}
              className="inline-flex items-center gap-1 rounded-xl bg-khoatom-blue px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy disabled:opacity-40"
            >
              {lang === "vi" ? "Trang sau" : "Next"}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* DESKTOP 2-PAGE SPREAD FLIPBOOK (lg+) */}
        <div className="khoatom-flipbook-stage hidden lg:block">
          <div
            key={`spread-${desktopSpread}`}
            className={`khoatom-book-paper relative grid min-h-[600px] grid-cols-2 overflow-hidden rounded-2xl border border-slate-300/90 ${
              flipDir === "next" ? "khoatom-flip-next" : "khoatom-flip-prev"
            }`}
          >
            {/* Gáy sách ở giữa */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-5 -translate-x-1/2 bg-gradient-to-r from-slate-900/10 via-slate-900/20 to-slate-900/10"
            />

            {/* Trang trái */}
            <div
              className={`khoatom-book-spine-left relative flex h-[600px] flex-col border-r border-slate-200 p-6 ${
                leftPage.dark ? "bg-[#071636]" : "bg-white"
              }`}
            >
              {leftPage.render()}
            </div>

            {/* Trang phải */}
            <div
              className={`khoatom-book-spine-right relative flex h-[600px] flex-col p-6 ${
                rightPage.dark ? "bg-[#071636]" : "bg-white"
              }`}
            >
              {rightPage.render()}
            </div>
          </div>

          {/* Thanh chấm chỉ báo 10 cặp trang (20 trang) */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            {Array.from({ length: totalSpreads }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setFlipDir(idx >= desktopSpread ? "next" : "prev");
                  setDesktopSpread(idx);
                  setMobilePage(idx * 2);
                }}
                aria-label={`Mở trang ${idx * 2 + 1}-${idx * 2 + 2}`}
                className={`h-2 rounded-full transition-all ${
                  idx === desktopSpread ? "w-7 bg-khoatom-blue" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* MOBILE / TABLET 1-PAGE FLIPBOOK (< lg) */}
        <div
          className="khoatom-flipbook-stage lg:hidden"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current == null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const dx = endX - touchStartX.current;
            touchStartX.current = null;
            if (dx < -45) goNext();
            if (dx > 45) goPrev();
          }}
        >
          <div
            key={`mob-${mobilePage}`}
            className={`khoatom-book-paper flex min-h-[540px] flex-col overflow-hidden rounded-2xl border border-slate-300 p-4 ${
              activeMobilePage.dark ? "bg-[#071636]" : "bg-white"
            } ${flipDir === "next" ? "khoatom-flip-next" : "khoatom-flip-prev"}`}
          >
            {activeMobilePage.render()}
          </div>
        </div>
      </div>
    </section>
  );
}
