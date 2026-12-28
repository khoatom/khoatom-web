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
  Printer,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { LANGUAGE_OPTIONS, type CompanyProfileBundle, type ProfileLang } from "@/lib/company-profile-data";
import type { ProfileCompanySettings } from "@/components/CompanyProfileView";

type FlipbookPage = {
  pageNumber: number;
  chapterTag: string;
  title: string;
  dark?: boolean;
  render: () => ReactNode;
};

type TurningPageState = {
  key: number;
  dir: "next" | "prev";
  page: FlipbookPage;
};

function PageBanner({
  src,
  alt,
  tag,
  title,
  brand,
  pageNumber,
}: {
  src: string;
  alt: string;
  tag: string;
  title: string;
  brand: string;
  pageNumber: number;
}) {
  return (
    <div className="relative -mx-4 -mt-4 mb-3 h-28 overflow-hidden sm:-mx-6 sm:-mt-5 sm:h-32">
      <Image src={src} alt={alt} fill sizes="760px" className="object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#07193a]/90 via-[#07193a]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="khoatom-evn-stars pointer-events-none absolute top-2 right-2 h-16 w-24 opacity-45"
      />
      <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-black text-khoatom-blue tabular-nums shadow-xs">
        {brand} • {String(pageNumber).padStart(2, "0")}/20
      </span>
      <div className="absolute right-5 bottom-3 left-5 sm:right-7 sm:left-7">
        <p className="text-[10px] font-extrabold tracking-widest text-emerald-300 uppercase">{tag}</p>
        <h3 className="truncate text-base font-black text-white drop-shadow-xs sm:text-lg">{title}</h3>
      </div>
    </div>
  );
}

function BottomPhotoStrip({
  images,
  caption,
}: {
  images: { src: string; alt: string }[];
  caption?: string;
}) {
  return (
    <div className="mt-3">
      <div className={`grid gap-2 ${images.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
        {images.map((img) => (
          <div
            key={img.src}
            className="relative h-28 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-2xs sm:h-32"
          >
            <Image src={img.src} alt={img.alt} fill sizes="360px" className="object-cover" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
            />
          </div>
        ))}
      </div>
      {caption && <p className="mt-1 text-center text-[10px] font-semibold text-slate-400">{caption}</p>}
    </div>
  );
}

function PageFooter({
  brand,
  legalIdLine,
  pageNumber,
  dark = false,
}: {
  brand: string;
  legalIdLine: string;
  pageNumber: number;
  dark?: boolean;
}) {
  return (
    <div
      className={`mt-auto flex items-center justify-between border-t pt-2.5 text-[10px] font-semibold ${
        dark ? "border-white/15 text-blue-200/85" : "border-slate-200/80 text-slate-500"
      }`}
    >
      <div className="flex items-center gap-2 truncate">
        <span
          className={`inline-flex h-5 min-w-7 items-center justify-center rounded px-1.5 text-[10px] font-black tabular-nums ${
            dark ? "bg-white/15 text-white" : "bg-khoatom-blue text-white"
          }`}
        >
          {String(pageNumber).padStart(2, "0")}
        </span>
        <span className="truncate">
          HỒ SƠ NĂNG LỰC {brand} • {legalIdLine}
        </span>
      </div>
      <span className="shrink-0 tabular-nums">2026</span>
    </div>
  );
}

function SingleA4PageSurface({ page }: { page: FlipbookPage }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden p-4 sm:px-6 sm:py-5 ${
        page.dark ? "bg-[#07193a]" : "bg-white"
      }`}
    >
      {!page.dark && (
        <div
          aria-hidden="true"
          className="khoatom-evn-stars pointer-events-none absolute right-3 bottom-10 h-20 w-24 rounded-tl-3xl opacity-45"
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{page.render()}</div>
    </div>
  );
}

export function ProfileFlipbook({
  bundle,
  settings,
  lang,
  onSelectLang,
  onSwitchToScroll,
}: {
  bundle: CompanyProfileBundle;
  settings: ProfileCompanySettings;
  lang: ProfileLang;
  onSelectLang: (nextLang: ProfileLang) => void;
  onSwitchToScroll: () => void;
}) {
  const [currentPage, setCurrentPage] = useState(0); // 0..19 (1 A4 page per view)
  const [turningPage, setTurningPage] = useState<TurningPageState | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const ui = bundle.ui;
  const isTdc = bundle.id === "tdc";
  const backdropImage = isTdc
    ? "/images/backgrounds/bg-wind-paddy.jpg"
    : "/images/backgrounds/bg-solar-farm-pano.jpg";

  // Bộ ảnh tuyển chọn đẹp nhất cho KHOATOM & TDC
  const photos = useMemo(
    () =>
      isTdc
        ? {
            cover: "/images/tdc/tdc-hero-sunset-solar.jpg",
            toc: "/images/tdc/tdc-adani-50mw.jpg",
            foreword: "/images/tdc/tdc-bim2-lilama.jpg",
            legal: "/images/tdc/tdc-tram-220kv-da.jpg",
            business: "/images/tdc/tdc-dong-muoi.jpg",
            vision: "/images/backgrounds/bg-wind-paddy.jpg",
            values: "/images/tdc/tdc-cau-lap-dung-dien-gio.jpg",
            diff: "/images/tdc/tdc-cmx-xoi-mon.jpg",
            eco1: "/images/tdc/tdc-tu-dien-inverter.jpg",
            eco2: "/images/tdc/tdc-ba-trinh-2mw.jpg",
            org: "/images/tdc/tdc-trac-dac-leica.jpg",
            sop: "/images/tdc/tdc-tron-be-tong-coppha.jpg",
            equip: "/images/tdc/tdc-may-phat-may-han.jpg",
            hse: "/images/tdc/tdc-cau-thao-do-75mw.jpg",
            warranty: "/images/tdc/tdc-chu-ngo-20kw.jpg",
            back: "/images/backgrounds/bg-coastal-homeland.jpg",
          }
        : {
            cover: "/images/backgrounds/bg-solar-substation.jpg",
            toc: "/images/backgrounds/bg-solar-farm-pano.jpg",
            foreword: "/images/projects/vinh-tan-4.jpg",
            legal: "/images/projects/vt4-building.jpg",
            business: "/images/sectors/sector-nmdmt.jpg",
            vision: "/images/backgrounds/bg-wind-paddy.jpg",
            values: "/images/projects/adani-engineer.jpg",
            diff: "/images/projects/adani-wind-pv.jpg",
            eco1: "/images/sectors/sector-scada-om.jpg",
            eco2: "/images/sectors/sector-rooftop-hybrid.jpg",
            org: "/images/projects/adani-turbine-check.jpg",
            sop: "/images/maintenance/step-thermal-inspection.jpg",
            equip: "/images/sectors/sector-cleaning-testing.jpg",
            mach1: "/images/maintenance/step-remote-intake.jpg",
            mach2: "/images/maintenance/step-handover-app.jpg",
            hse: "/images/projects/vt4-aerial.jpg",
            warranty: "/images/backgrounds/bg-solar-rows-gold.jpg",
            back: "/images/backgrounds/bg-coastal-homeland.jpg",
          },
    [isTdc],
  );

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

  const pagesRef = useRef<FlipbookPage[]>([]);

  const goToIndex = useCallback((nextIdx: number) => {
    setCurrentPage((prevIdx) => {
      const clamped = Math.max(0, Math.min(19, nextIdx));
      if (clamped === prevIdx) return prevIdx;
      const dir: "next" | "prev" = clamped > prevIdx ? "next" : "prev";
      const allPages = pagesRef.current;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced && allPages.length === 20) {
        if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
        setTurningPage({
          key: Date.now(),
          dir,
          page: dir === "next" ? allPages[prevIdx] : allPages[clamped],
        });
        flipTimerRef.current = window.setTimeout(() => {
          setTurningPage(null);
        }, 560);
      }
      return clamped;
    });
  }, []);

  const jumpToPage = useCallback(
    (page1Based: number) => {
      goToIndex(page1Based - 1);
    },
    [goToIndex],
  );

  const pages: FlipbookPage[] = useMemo(() => {
    const powerProjects = bundle.trackRecords.filter((t) => t.category === "power-plant");
    const infraProjects = bundle.trackRecords.filter((t) => t.category === "infra");
    const rooftopProjects = bundle.trackRecords.filter((t) => t.category === "rooftop-ev");

    return [
      // PAGE 1: Cover (EVN Editorial Cover Style)
      {
        pageNumber: 1,
        chapterTag: "COVER • 2026",
        title: bundle.shortBrand,
        dark: true,
        render: () => (
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl bg-[#07193a] p-6 text-white">
            <Image
              src={photos.cover}
              alt={bundle.coverImageAlt}
              fill
              sizes="760px"
              className="object-cover opacity-55"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07193a]/75 via-[#07193a]/35 to-[#07193a]/92" />
            <div
              aria-hidden="true"
              className="khoatom-evn-stars pointer-events-none absolute bottom-20 left-3 h-28 w-28 opacity-55"
            />

            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white p-1.5 shadow-lg">
                  <Image src={settings.logoUrl} alt={bundle.shortBrand} fill className="object-contain" />
                </div>
                <div>
                  <p className="text-sm font-black tracking-wider text-emerald-300 uppercase">{bundle.shortBrand}</p>
                  <p className="text-xs text-blue-100/90">{bundle.egpBadgeValue}</p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/45 bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-200 backdrop-blur-xs">
                {bundle.egpBadgeTitle}
              </span>
            </div>

            <div className="relative my-auto py-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-blue-50 uppercase backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                {ui.ch1Badge[lang]}
              </span>
              <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white drop-shadow-sm sm:text-3xl">
                {bundle.shortBrand} — {ui.coverHeadingAccent[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-50/95">{ui.coverDesc[lang]}</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {bundle.heroMetrics.slice(0, 4).map((m) => (
                  <div
                    key={m.label.vi}
                    className="rounded-xl border border-white/20 bg-white/15 p-3 backdrop-blur-sm"
                  >
                    <p className="text-xl font-black text-emerald-300 tabular-nums sm:text-2xl">
                      {m.value}
                      {m.unit ? <span className="ml-0.5 text-xs font-bold">{m.unit}</span> : null}
                    </p>
                    <p className="text-xs font-bold text-white">{m.label[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/20 pt-3 text-xs text-blue-100">
              <span className="truncate font-semibold">{settings.companyName}</span>
              <span className="shrink-0 font-black text-emerald-300">01 / 20</span>
            </div>
          </div>
        ),
      },

      // PAGE 2: Table of Contents + Top Banner Photo
      {
        pageNumber: 2,
        chapterTag: "MỤC LỤC • INDEX",
        title: lang === "vi" ? "Mục lục Hồ sơ năng lực (20 trang)" : "Profile Directory (20 Pages)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.toc}
              alt="Tổng quan dự án năng lượng KHOATOM"
              tag="MỤC LỤC HỒ SƠ NĂNG LỰC"
              title={lang === "vi" ? "Mục lục 20 trang (Nhấn vào mục để lật nhanh)" : "20-Page Contents (Click to Jump)"}
              brand={bundle.shortBrand}
              pageNumber={2}
            />
            <div className="grid flex-1 grid-cols-1 gap-1.5 sm:grid-cols-2">
              {tocEntries.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => jumpToPage(item.page)}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-slate-50/85 px-3 py-1.5 text-left text-xs transition hover:border-khoatom-blue hover:bg-blue-50"
                >
                  <span className="truncate font-semibold text-slate-800">{item.label}</span>
                  <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10px] font-black text-khoatom-blue tabular-nums shadow-2xs">
                    Tr.{String(item.page).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={2} />
          </div>
        ),
      },

      // PAGE 3: Foreword + Photo
      {
        pageNumber: 3,
        chapterTag: "CHƯƠNG 01",
        title: ui.forewordEyebrow[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.foreword}
              alt="Công trình năng lượng trọng điểm"
              tag="CHƯƠNG 01 • THƯ NGỎ"
              title={ui.forewordEyebrow[lang]}
              brand={bundle.shortBrand}
              pageNumber={3}
            />
            <div className="flex-1 space-y-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
              <p className="font-bold text-khoatom-blue">{ui.forewordP1[lang]}</p>
              <p>{ui.forewordP2[lang]}</p>
              <p>{ui.forewordP3[lang]}</p>
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5">
                <p className="text-xs italic text-slate-600">{ui.forewordSignOff[lang]}</p>
                <p className="mt-1 text-base font-black text-khoatom-navy">{ui.directorName[lang]}</p>
                <p className="text-xs font-semibold text-slate-500">{ui.directorRole[lang]}</p>
              </div>
            </div>
            <BottomPhotoStrip
              images={[
                { src: photos.legal, alt: "Hạ tầng kỹ thuật" },
                { src: photos.values, alt: "Đội ngũ kỹ sư hiện trường" },
              ]}
            />
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={3} />
          </div>
        ),
      },

      // PAGE 4: Legal Profile + Banner
      {
        pageNumber: 4,
        chapterTag: "CHƯƠNG 01",
        title: ui.legalCardTitle[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.legal}
              alt="Hồ sơ pháp lý và tư cách nhà thầu"
              tag="CHƯƠNG 01 • PHÁP LÝ DỰ THẦU"
              title={ui.legalCardTitle[lang]}
              brand={bundle.shortBrand}
              pageNumber={4}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.legalRows.slice(0, 8).map((row) => (
                <div
                  key={row.label.vi}
                  className={`rounded-xl border px-3 py-2 text-xs ${
                    row.highlight ? "border-blue-200 bg-blue-50/75" : "border-slate-200/80 bg-white"
                  }`}
                >
                  <p className="text-[11px] font-bold text-slate-500">{row.label[lang]}</p>
                  <p className="mt-0.5 font-extrabold text-slate-900">{row.value[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={4} />
          </div>
        ),
      },

      // PAGE 5: Business Lines + Banner
      {
        pageNumber: 5,
        chapterTag: "CHƯƠNG 01",
        title: ui.codesHeading[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.business}
              alt="Lĩnh vực ngành nghề năng lượng và xây lắp"
              tag="CHƯƠNG 01 • NGÀNH NGHỀ ĐĂNG KÝ"
              title={ui.codesHeading[lang]}
              brand={bundle.shortBrand}
              pageNumber={5}
            />
            <p className="mb-2.5 text-xs text-slate-600">{ui.codesSub[lang]}</p>
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.businessClusters.map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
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
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={5} />
          </div>
        ),
      },

      // PAGE 6: Vision, Mission, Positioning + Banner
      {
        pageNumber: 6,
        chapterTag: "CHƯƠNG 02",
        title: ui.ch2Title[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.vision}
              alt="Tầm nhìn và sứ mệnh năng lượng bền vững"
              tag="CHƯƠNG 02 • ĐỊNH HƯỚNG PHÁT TRIỂN"
              title={lang === "vi" ? "Tầm nhìn · Sứ mệnh · Định vị Thương hiệu" : "Vision · Mission · Positioning"}
              brand={bundle.shortBrand}
              pageNumber={6}
            />
            <div className="flex-1 space-y-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/65 p-3.5">
                <p className="text-[11px] font-black tracking-wider text-khoatom-blue uppercase">{ui.visionTag[lang]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800 sm:text-sm">{ui.visionBody[lang]}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/65 p-3.5">
                <p className="text-[11px] font-black tracking-wider text-emerald-700 uppercase">{ui.missionTag[lang]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800 sm:text-sm">{ui.missionBody[lang]}</p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/65 p-3.5">
                <p className="text-[11px] font-black tracking-wider text-amber-800 uppercase">{ui.brandTag[lang]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800 sm:text-sm">{ui.brandBody[lang]}</p>
              </div>
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={6} />
          </div>
        ),
      },

      // PAGE 7: 5 Core Values + Banner
      {
        pageNumber: 7,
        chapterTag: "CHƯƠNG 02",
        title: ui.wheelTitle[lang],
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.values}
              alt="Giá trị cốt lõi và văn hóa doanh nghiệp"
              tag="CHƯƠNG 02 • GIÁ TRỊ CỐT LÕI"
              title={ui.wheelTitle[lang]}
              brand={bundle.shortBrand}
              pageNumber={7}
            />
            <div className="flex-1 space-y-2">
              {bundle.coreValues.map((val) => (
                <div key={val.id} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white"
                    style={{ backgroundColor: val.color }}
                  >
                    {val.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900 sm:text-sm">{val.title[lang]}</p>
                    <p className="text-[11px] font-semibold text-slate-600">{val.tagline[lang]}</p>
                    {val.meaning[0] && (
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{val.meaning[0][lang]}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={7} />
          </div>
        ),
      },

      // PAGE 8: Competitive Differentiators + Banner
      {
        pageNumber: 8,
        chapterTag: "CHƯƠNG 02",
        title: lang === "vi" ? "Lợi thế Cạnh tranh Cốt lõi" : "Competitive Differentiators",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.diff}
              alt="Lợi thế cạnh tranh dự án năng lượng"
              tag="CHƯƠNG 02 • LỢI THẾ CẠNH TRANH"
              title={lang === "vi" ? "Điểm khác biệt khi chọn đối tác" : "Why Choose Us"}
              brand={bundle.shortBrand}
              pageNumber={8}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bundle.differentiators.map((d) => (
                <div key={d.code} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-khoatom-blue px-2.5 py-0.5 text-[10px] font-black text-white">
                      {d.code}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      {d.badge[lang]}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-black text-slate-900 sm:text-sm">{d.title[lang]}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{d.desc[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={8} />
          </div>
        ),
      },

      // PAGE 9: Ecosystem Part 1 + Photos
      {
        pageNumber: 9,
        chapterTag: "CHƯƠNG 03",
        title: lang === "vi" ? "Hệ sinh thái Giải pháp (Phần 1)" : "Technical Ecosystem (Part 1)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.eco1}
              alt="Hệ sinh thái giải pháp SCADA và O&M"
              tag="CHƯƠNG 03 • HỆ SINH THÁI (1/2)"
              title={lang === "vi" ? "Các mảng năng lực kỹ thuật trọng tâm" : "Core Technical Domains"}
              brand={bundle.shortBrand}
              pageNumber={9}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bundle.orbitalRings.slice(0, 4).map((ring) => (
                <div key={ring.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-24 bg-slate-900">
                    <Image src={ring.imageUrl} alt={ring.title[lang]} fill sizes="320px" className="object-cover" />
                    <span
                      className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-black text-white shadow-xs"
                      style={{ backgroundColor: ring.accent }}
                    >
                      {ring.code}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-black text-slate-900">{ring.title[lang]}</p>
                    <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-slate-600">{ring.description[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={9} />
          </div>
        ),
      },

      // PAGE 10: Ecosystem Part 2 + Photos
      {
        pageNumber: 10,
        chapterTag: "CHƯƠNG 03",
        title: lang === "vi" ? "Hệ sinh thái Giải pháp (Phần 2)" : "Technical Ecosystem (Part 2)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.eco2}
              alt="Giải pháp điện mặt trời áp mái và lưu trữ Hybrid"
              tag="CHƯƠNG 03 • HỆ SINH THÁI (2/2)"
              title={lang === "vi" ? "Giải pháp mở rộng & Tích hợp đồng bộ" : "Extended & Integrated Solutions"}
              brand={bundle.shortBrand}
              pageNumber={10}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bundle.orbitalRings.slice(4).map((ring) => (
                <div key={ring.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-24 bg-slate-900">
                    <Image src={ring.imageUrl} alt={ring.title[lang]} fill sizes="320px" className="object-cover" />
                    <span
                      className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-black text-white shadow-xs"
                      style={{ backgroundColor: ring.accent }}
                    >
                      {ring.code}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-black text-slate-900">{ring.title[lang]}</p>
                    <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-slate-600">{ring.description[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-xs text-slate-700">
              <p className="font-black text-khoatom-blue">
                <Layers className="mr-1.5 inline h-4 w-4" />
                {lang === "vi" ? "Chuỗi giá trị khép kín: Khảo sát → 3D → Cung ứng Tier 1 → EPC → O&M" : "End-to-End Delivery"}
              </p>
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={10} />
          </div>
        ),
      },

      // PAGE 11: Org Chart + Banner
      {
        pageNumber: 11,
        chapterTag: "CHƯƠNG 04",
        title: lang === "vi" ? "Sơ đồ Tổ chức & Bộ máy" : "Organization & Departments",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.org}
              alt="Bộ máy tổ chức và kỹ sư hiện trường"
              tag="CHƯƠNG 04 • BỘ MÁY TỔ CHỨC"
              title={lang === "vi" ? "Bộ máy Điều hành & Phòng ban Chuyên môn" : "Management & Departments"}
              brand={bundle.shortBrand}
              pageNumber={11}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bundle.departments.map((dept) => (
                <div key={dept.code} className="rounded-xl border border-slate-200 bg-slate-50/85 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-khoatom-navy px-2.5 py-0.5 text-[10px] font-black text-white">
                      {dept.code}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700">{dept.sopCount[lang]}</span>
                  </div>
                  <p className="mt-1.5 text-xs font-black text-slate-900 sm:text-sm">{dept.name[lang]}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">{dept.role[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={11} />
          </div>
        ),
      },

      // PAGE 12: SOPs + Banner
      {
        pageNumber: 12,
        chapterTag: "CHƯƠNG 04",
        title: lang === "vi" ? "Hệ thống Quy trình SOP Chuẩn hóa" : "Standardized ISO SOPs",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.sop}
              alt="Kiểm tra nhiệt ảnh và quy trình chuẩn SOP"
              tag="CHƯƠNG 04 • QUY TRÌNH SOP"
              title={lang === "vi" ? "Chuẩn hóa Vận hành & Biểu mẫu ISO" : "Standard Operating Procedures"}
              brand={bundle.shortBrand}
              pageNumber={12}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bundle.departments.map((dept) => (
                <div key={dept.code} className="rounded-xl border border-slate-200 bg-white p-3">
                  <p className="text-xs font-black text-khoatom-blue">
                    {dept.name[lang]} ({dept.linkedForms})
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {dept.sops.slice(0, 3).map((sop) => (
                      <li key={sop.vi} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" />
                        <span>{sop[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={12} />
          </div>
        ),
      },

      // PAGE 13: Testing Equipment + Banner
      {
        pageNumber: 13,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Thiết bị Đo kiểm & Công cụ Chuyên dụng" : "Testing & Inspection Equipment",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.equip}
              alt="Thiết bị đo kiểm và vệ sinh chuyên dụng"
              tag="CHƯƠNG 05 • THIẾT BỊ ĐO KIỂM"
              title={lang === "vi" ? "Năng lực Đo kiểm & Chẩn đoán Hiện trường" : "Diagnostics & Testing Fleet"}
              brand={bundle.shortBrand}
              pageNumber={13}
            />
            <div className="flex-1 space-y-2.5">
              {bundle.equipmentGroups.slice(0, 2).map((grp) => (
                <div key={grp.id} className="rounded-xl border border-slate-200 bg-slate-50/75 p-3">
                  <p className="flex items-center gap-1.5 text-xs font-black text-khoatom-blue">
                    <Cpu className="h-4 w-4" />
                    {grp.category[lang]}
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {grp.items.slice(0, 4).map((it) => (
                      <div key={it.name.vi} className="rounded-lg bg-white p-2 text-[11px] shadow-2xs">
                        <p className="font-bold text-slate-900">{it.name[lang]}</p>
                        <p className="text-[10px] text-slate-500">
                          {it.spec[lang]} • {it.purpose[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={13} />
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
            <PageBanner
              src={
                bundle.machineryGallery && bundle.machineryGallery.length > 0
                  ? bundle.machineryGallery[0].imageUrl
                  : photos.mach1 ?? photos.equip
              }
              alt="Đội máy cơ giới và công cụ thi công"
              tag="CHƯƠNG 05 • MÁY MÓC & CÔNG CỤ"
              title={
                bundle.machineryGalleryTitle?.[lang] ??
                (lang === "vi" ? "Thiết bị & Công cụ Thi công Hiện trường" : "Field Equipment")
              }
              brand={bundle.shortBrand}
              pageNumber={14}
            />
            <div className="flex-1">
              {bundle.machineryGallery && bundle.machineryGallery.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {bundle.machineryGallery.slice(0, 4).map((m) => (
                    <div key={m.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                      <div className="relative h-28 bg-slate-900">
                        <Image src={m.imageUrl} alt={m.title[lang]} fill sizes="320px" className="object-cover" />
                      </div>
                      <div className="p-2.5">
                        <p className="truncate text-[10px] font-black text-khoatom-blue">{m.badge[lang]}</p>
                        <p className="truncate text-xs font-bold text-slate-900">{m.title[lang]}</p>
                        <p className="truncate text-[10px] text-slate-500">{m.spec[lang]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {bundle.equipmentGroups.slice(2).map((grp) => (
                    <div key={grp.id} className="rounded-xl border border-slate-200 bg-slate-50/75 p-3">
                      <p className="flex items-center gap-1.5 text-xs font-black text-khoatom-blue">
                        <Wrench className="h-4 w-4" />
                        {grp.category[lang]}
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {grp.items.map((it) => (
                          <div key={it.name.vi} className="rounded-lg bg-white p-2 text-[11px] shadow-2xs">
                            <p className="font-bold text-slate-900">{it.name[lang]}</p>
                            <p className="text-[10px] text-slate-500">{it.spec[lang]}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <BottomPhotoStrip
                    images={[
                      { src: photos.mach1 ?? photos.equip, alt: "Kiểm tra từ xa" },
                      { src: photos.mach2 ?? photos.eco2, alt: "Bàn giao ứng dụng giám sát" },
                    ]}
                  />
                </div>
              )}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={14} />
          </div>
        ),
      },

      // PAGE 15: HSE Policy + Banner
      {
        pageNumber: 15,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Chính sách An toàn HSE & Môi trường" : "HSE & Zero-Incident Policy",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.hse}
              alt="An toàn lao động HSE tại công trường"
              tag="CHƯƠNG 05 • AN TOÀN HSE"
              title={lang === "vi" ? "Cam kết An toàn Tuyệt đối (HSE)" : "HSE Commitments"}
              brand={bundle.shortBrand}
              pageNumber={15}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bundle.hseCommitments.map((h) => (
                <div
                  key={h.code}
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/55 p-3"
                >
                  <HardHat className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <div>
                    <p className="text-xs font-black text-slate-900">
                      {h.code} — {h.title[lang]}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600">{h.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={15} />
          </div>
        ),
      },

      // PAGE 16: Warranty & O&M + Banner
      {
        pageNumber: 16,
        chapterTag: "CHƯƠNG 05",
        title: lang === "vi" ? "Bảo hành · Bảo trì O&M & Chống ăn mòn biển" : "Warranty · O&M & Coastal Protection",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.warranty}
              alt="Hệ thống pin năng lượng mặt trời bền bỉ"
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
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={16} />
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
            <PageBanner
              src={(powerProjects[0] ?? bundle.trackRecords[0]).imageUrl}
              alt="Dự án nhà máy điện trọng điểm"
              tag="CHƯƠNG 06 • DỰ ÁN (1/3)"
              title={lang === "vi" ? "Nhà máy Điện & Bảo trì O&M" : "Power Plants & O&M"}
              brand={bundle.shortBrand}
              pageNumber={17}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(powerProjects.length ? powerProjects : bundle.trackRecords.slice(0, 4)).slice(0, 4).map((p) => (
                <div key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-24 bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="320px" className="object-cover" />
                    <span className="absolute right-2 bottom-2 rounded bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      {p.year}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-black text-slate-900">{p.title[lang]}</p>
                    <p className="text-[10px] font-bold text-khoatom-blue">
                      {p.scale[lang]} • {p.location[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={17} />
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
            <PageBanner
              src={(infraProjects[0] ?? bundle.trackRecords[4] ?? bundle.trackRecords[0]).imageUrl}
              alt="Dự án hạ tầng và xây lắp"
              tag="CHƯƠNG 06 • DỰ ÁN (2/3)"
              title={lang === "vi" ? "Hạ tầng, Xây lắp & Công trình" : "Infrastructure & Civil Works"}
              brand={bundle.shortBrand}
              pageNumber={18}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(infraProjects.length ? infraProjects : bundle.trackRecords.slice(4, 8)).slice(0, 4).map((p) => (
                <div key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-24 bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="320px" className="object-cover" />
                    <span className="absolute right-2 bottom-2 rounded bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      {p.year}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-black text-slate-900">{p.title[lang]}</p>
                    <p className="text-[10px] font-bold text-emerald-700">
                      {p.scale[lang]} • {p.location[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={18} />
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
            <PageBanner
              src={(rooftopProjects[0] ?? bundle.trackRecords[0]).imageUrl}
              alt="Dự án điện mặt trời áp mái và trạm sạc EV"
              tag="CHƯƠNG 06 • DỰ ÁN (3/3)"
              title={lang === "vi" ? "Điện mặt trời Áp mái & Hạ tầng EV" : "Rooftop Solar & EV Charging"}
              brand={bundle.shortBrand}
              pageNumber={19}
            />
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(rooftopProjects.length ? rooftopProjects : bundle.trackRecords.slice(0, 4)).slice(0, 4).map((p) => (
                <div key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-24 bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="320px" className="object-cover" />
                    <span className="absolute right-2 bottom-2 rounded bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                      {p.year}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-black text-slate-900">{p.title[lang]}</p>
                    <p className="text-[10px] font-bold text-amber-700">
                      {p.scale[lang]} • {p.location[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={19} />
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
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-khoatom-navy via-[#0a214d] to-[#071636] p-6 text-white">
            <Image
              src={photos.back}
              alt={settings.companyName}
              fill
              sizes="760px"
              className="object-cover opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071636]/75 via-[#071636]/60 to-[#071636]/92" />

            <div className="relative flex items-center justify-between gap-2 border-b border-white/15 pb-3">
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200">
                {ui.backBadge[lang]}
              </span>
              <span className="text-xs font-bold text-blue-200">20 / 20</span>
            </div>

            <div className="relative my-auto space-y-4 py-4">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white p-1 shadow-md">
                  <Image src={settings.logoUrl} alt={bundle.shortBrand} fill className="object-contain" />
                </div>
                <h3 className="text-lg font-black leading-snug text-white sm:text-xl">{settings.companyName}</h3>
              </div>
              <p className="text-xs leading-relaxed text-blue-100/95 sm:text-sm">{ui.backDesc[lang]}</p>

              <div className="space-y-2.5 rounded-xl border border-white/20 bg-white/12 p-4 text-xs backdrop-blur-sm sm:text-sm">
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

              <div className="flex flex-wrap gap-2.5 pt-1 print:hidden">
                <Link
                  href="/#uoc-tinh-nhanh"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-khoatom-green px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-600"
                >
                  <FileCheck2 className="h-4 w-4" />
                  {ui.backEstimatorBtn[lang]}
                </Link>
                {!isTdc && (
                  <Link
                    href={bundle.partnerSwitchHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/25"
                  >
                    <Building2 className="h-4 w-4" />
                    {bundle.partnerSwitchLabel[lang]}
                  </Link>
                )}
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/20 pt-3 text-xs text-blue-200/90">
              <span>{bundle.bankShortLine}</span>
              <span>© 2026 {bundle.shortBrand}</span>
            </div>
          </div>
        ),
      },
    ];
  }, [bundle, settings, lang, tocEntries, ui, isTdc, jumpToPage, photos]);

  pagesRef.current = pages;

  const goPrev = useCallback(() => {
    goToIndex(currentPage - 1);
  }, [currentPage, goToIndex]);

  const goNext = useCallback(() => {
    goToIndex(currentPage + 1);
  }, [currentPage, goToIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const activePage = pages[currentPage];

  return (
    <>
      <section className="relative overflow-hidden py-3 lg:py-4 print:hidden">
        {/* Background sáng sủa, rõ nét, lấy cảm hứng từ Tài liệu Văn hóa EVN */}
        <Image
          src={backdropImage}
          alt={bundle.shortBrand}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-50/70 via-white/45 to-blue-50/75"
        />

        <div className="relative z-10 mx-auto max-w-[1220px] px-3 sm:px-4">
          {/* THANH ĐIỀU KHIỂN GỌN TRÊN MOBILE/TABLET (< lg) */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-md lg:hidden">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onSwitchToScroll}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700"
              >
                <ScrollText className="h-3.5 w-3.5" />
                Cuộn dọc
              </button>
              <div className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={`mob-lang-${opt.code}`}
                    type="button"
                    onClick={() => onSelectLang(opt.code)}
                    className={`rounded-md px-1.5 py-1 text-[10px] font-black ${
                      lang === opt.code ? "bg-khoatom-blue text-white" : "text-slate-600"
                    }`}
                  >
                    {opt.shortCode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentPage === 0}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <select
                aria-label="Chọn nhanh trang hồ sơ"
                value={currentPage + 1}
                onChange={(e) => jumpToPage(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-slate-800"
              >
                {pages.map((p) => (
                  <option key={p.pageNumber} value={p.pageNumber}>
                    {String(p.pageNumber).padStart(2, "0")}/20
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={goNext}
                disabled={currentPage === pages.length - 1}
                className="rounded-lg bg-khoatom-blue px-2.5 py-1.5 text-xs font-bold text-white disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg bg-khoatom-red px-2.5 py-1.5 text-xs font-bold text-white"
                title="In Tập A4 (20 trang)"
              >
                <Printer className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* BỐ CỤC 3 CỘT DESKTOP: ĐIỀU KHIỂN TRÁI — 1 TRANG A4 TRỌN VẸN Ở GIỮA — ĐIỀU KHIỂN PHẢI */}
          <div className="grid grid-cols-1 items-center justify-center gap-4 lg:grid-cols-[220px_minmax(0,660px)_220px] xl:grid-cols-[240px_minmax(0,690px)_240px]">
            {/* CỘT TRÁI (DESKTOP): Chế độ xem, Ngôn ngữ, Trang trước */}
            <aside className="hidden flex-col gap-3 rounded-2xl border border-white/85 bg-white/92 p-4 shadow-md backdrop-blur-md lg:flex">
              <div>
                <p className="mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">
                  Chế độ hiển thị
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-3 py-2 text-xs font-extrabold text-white shadow-xs">
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>{lang === "vi" ? "Sách lật (20 trang)" : "Book Mode (20p)"}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onSwitchToScroll}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-khoatom-blue hover:bg-white hover:text-khoatom-blue"
                  >
                    <ScrollText className="h-4 w-4 shrink-0" />
                    <span>{lang === "vi" ? "Cuộn dọc / 7 Chương" : "Scroll View"}</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200/80 pt-3">
                <p className="mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">
                  Ngôn ngữ / Language
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const active = lang === opt.code;
                    return (
                      <button
                        key={`side-lang-${opt.code}`}
                        type="button"
                        onClick={() => onSelectLang(opt.code)}
                        className={`rounded-xl px-2.5 py-2 text-xs font-black transition ${
                          active
                            ? "bg-khoatom-navy text-white shadow-xs"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue"
                        }`}
                      >
                        {opt.shortCode} · {opt.nativeLabel.split(" ")[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-slate-200/80 pt-3">
                <p className="mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">
                  Điều hướng trang
                </p>
                <select
                  aria-label="Chọn nhanh trang hồ sơ desktop"
                  value={currentPage + 1}
                  onChange={(e) => jumpToPage(Number(e.target.value))}
                  className="mb-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
                >
                  {pages.map((p) => (
                    <option key={p.pageNumber} value={p.pageNumber}>
                      Trang {String(p.pageNumber).padStart(2, "0")} / 20
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentPage === 0}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-extrabold text-slate-800 shadow-xs transition hover:border-khoatom-blue hover:text-khoatom-blue disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {lang === "vi" ? "Trang trước" : "Previous"}
                </button>
              </div>
            </aside>

            {/* CỘT GIỮA: KHUNG 1 TRANG A4 DUY NHẤT (Tận dụng tối đa chiều cao màn hình) */}
            <div
              className="khoatom-flipbook-stage relative mx-auto w-full max-w-[690px]"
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
              {/* Hiệu ứng gáy tập hồ sơ A4 xếp chồng phía sau */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -right-2 bottom-2 left-3 rounded-2xl border border-slate-300/80 bg-white/85 shadow-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1 -right-1 bottom-1 left-1.5 rounded-2xl border border-slate-300/90 bg-white/95 shadow-sm"
              />

              {/* Trang A4 hiện tại bên dưới */}
              <div
                key={`a4-page-${currentPage}`}
                className="khoatom-book-paper khoatom-page-under-reveal relative min-h-[670px] overflow-hidden rounded-2xl border border-slate-300/95 lg:h-[calc(100vh-110px)] lg:max-h-[820px] lg:min-h-[640px]"
              >
                <SingleA4PageSurface page={activePage} />
              </div>

              {/* Tờ giấy A4 đang lật 3D mượt mà bên trên */}
              {turningPage && (
                <div
                  key={turningPage.key}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl border border-slate-300 ${
                    turningPage.dir === "next" ? "khoatom-single-anim-next" : "khoatom-single-anim-prev"
                  }`}
                >
                  <SingleA4PageSurface page={turningPage.page} />
                </div>
              )}
            </div>

            {/* CỘT PHẢI (DESKTOP): Trang sau, In Tập A4, Bảng chọn nhanh 20 trang */}
            <aside className="hidden flex-col gap-3 rounded-2xl border border-white/85 bg-white/92 p-4 shadow-md backdrop-blur-md lg:flex">
              <div className="rounded-xl bg-blue-50/80 p-3 text-center">
                <p className="text-[10px] font-black tracking-wider text-khoatom-blue uppercase">
                  {bundle.shortBrand} • 2026
                </p>
                <p className="mt-0.5 text-2xl font-black text-slate-900 tabular-nums">
                  {String(currentPage + 1).padStart(2, "0")}{" "}
                  <span className="text-sm font-bold text-slate-400">/ 20</span>
                </p>
              </div>

              <button
                type="button"
                onClick={goNext}
                disabled={currentPage === pages.length - 1}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-khoatom-blue px-4 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-khoatom-navy disabled:opacity-35"
              >
                {lang === "vi" ? "Trang sau" : "Next Page"}
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-khoatom-red px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-red-700"
              >
                <Printer className="h-4 w-4" />
                {lang === "vi" ? "In Tập A4 (20 trang)" : "Print A4 Booklet"}
              </button>

              <div className="border-t border-slate-200/80 pt-3">
                <p className="mb-2 text-[10px] font-black tracking-wider text-slate-400 uppercase">
                  Chọn nhanh 20 trang
                </p>
                <div className="grid grid-cols-5 gap-1">
                  {pages.map((p, idx) => (
                    <button
                      key={`grid-${p.pageNumber}`}
                      type="button"
                      onClick={() => jumpToPage(p.pageNumber)}
                      className={`rounded-lg py-1.5 text-[11px] font-black tabular-nums transition ${
                        idx === currentPage
                          ? "bg-khoatom-blue text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-khoatom-blue"
                      }`}
                    >
                      {String(p.pageNumber).padStart(2, "0")}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-center text-[10px] leading-snug text-slate-400">
                {lang === "vi" ? "Mẹo: Bấm phím ← hoặc → để lật trang nhanh" : "Tip: Use ← or → keys to flip"}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* CHẾ ĐỘ IN ẤN: MỖI TRANG SÁCH LÀ 1 TRANG A4 ĐỘC LẬP (20 TRANG A4) */}
      <div className="hidden print:block">
        {pages.map((p) => (
          <div key={`print-a4-${p.pageNumber}`} className="khoatom-a4-print-page flex flex-col">
            {p.render()}
          </div>
        ))}
      </div>
    </>
  );
}
