"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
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

type FlipLeafState = {
  key: number;
  dir: "next" | "prev";
  fromSpread: number;
  toSpread: number;
  frontPage: FlipbookPage;
  backPage: FlipbookPage;
};

function PageBanner({
  src,
  alt,
  tag,
  title,
  brand,
  pageNumber,
  isTdc,
}: {
  src: string;
  alt: string;
  tag: string;
  title: string;
  brand: string;
  pageNumber: number;
  isTdc: boolean;
}) {
  return (
    <div className="relative -mx-4 -mt-4 mb-3 h-28 overflow-hidden sm:-mx-5 sm:-mt-5 sm:h-32">
      <Image src={src} alt={alt} fill sizes="560px" className="object-cover" />
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          isTdc
            ? "bg-gradient-to-t from-[#241206]/90 via-[#5c2308]/40 to-transparent"
            : "bg-gradient-to-t from-[#07193a]/90 via-[#07193a]/40 to-transparent"
        }`}
      />
      <div
        aria-hidden="true"
        className="khoatom-evn-stars pointer-events-none absolute top-2 right-2 h-14 w-20 opacity-45"
      />
      <span
        className={`absolute top-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-black tabular-nums shadow-xs ${
          isTdc ? "text-[#c2410c]" : "text-khoatom-blue"
        }`}
      >
        {brand} • {String(pageNumber).padStart(2, "0")}/20
      </span>
      <div className="absolute right-4 bottom-2.5 left-4 sm:right-5 sm:left-5">
        <p
          className={`text-[10px] font-extrabold tracking-widest uppercase ${
            isTdc ? "text-amber-300" : "text-emerald-300"
          }`}
        >
          {tag}
        </p>
        <h3 className="truncate text-sm font-black text-white drop-shadow-xs sm:text-base">{title}</h3>
      </div>
    </div>
  );
}

function BottomPhotoStrip({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className={`mt-2.5 grid gap-2 ${images.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
      {images.map((img) => (
        <div
          key={img.src}
          className="relative h-24 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-2xs"
        >
          <Image src={img.src} alt={img.alt} fill sizes="280px" className="object-cover" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
          />
        </div>
      ))}
    </div>
  );
}

function PageFooter({
  brand,
  legalIdLine,
  pageNumber,
  isTdc,
  dark = false,
}: {
  brand: string;
  legalIdLine: string;
  pageNumber: number;
  isTdc: boolean;
  dark?: boolean;
}) {
  return (
    <div
      className={`mt-auto flex items-center justify-between border-t pt-2 text-[10px] font-semibold ${
        dark ? "border-white/15 text-blue-200/85" : "border-slate-200/80 text-slate-500"
      }`}
    >
      <div className="flex items-center gap-2 truncate">
        <span
          className={`inline-flex h-4.5 min-w-6 items-center justify-center rounded px-1.5 text-[10px] font-black tabular-nums ${
            dark
              ? "bg-white/15 text-white"
              : isTdc
                ? "bg-[#ea580c] text-white"
                : "bg-khoatom-blue text-white"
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

function BookPageSurface({
  page,
  side,
}: {
  page: FlipbookPage;
  side: "left" | "right" | "single";
}) {
  const spineClass =
    side === "left"
      ? "khoatom-book-spine-left border-r border-slate-200/90"
      : side === "right"
        ? "khoatom-book-spine-right"
        : "";

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden p-4 sm:p-5 ${spineClass} ${
        page.dark ? "bg-[#071636]" : "bg-white"
      }`}
    >
      {!page.dark && (
        <div
          aria-hidden="true"
          className="khoatom-evn-stars pointer-events-none absolute right-3 bottom-8 h-16 w-20 rounded-tl-3xl opacity-45"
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
  const [desktopSpread, setDesktopSpread] = useState(0); // 0..9 (2 pages per spread)
  const [mobilePage, setMobilePage] = useState(0); // 0..19 (1 page on mobile)
  const [mobileDir, setMobileDir] = useState<"next" | "prev">("next");
  const [flipLeaf, setFlipLeaf] = useState<FlipLeafState | null>(null);
  const [dragTiltDeg, setDragTiltDeg] = useState(0);

  const flipTimerRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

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

  const triggerSpreadFlip = useCallback((nextSpread: number) => {
    setDesktopSpread((prevSpread) => {
      if (nextSpread === prevSpread) return prevSpread;
      const dir: "next" | "prev" = nextSpread > prevSpread ? "next" : "prev";
      const allPages = pagesRef.current;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced && allPages.length === 20) {
        const frontPage = dir === "next" ? allPages[prevSpread * 2 + 1] : allPages[prevSpread * 2];
        const backPage = dir === "next" ? allPages[nextSpread * 2] : allPages[nextSpread * 2 + 1];
        if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
        setFlipLeaf({
          key: Date.now(),
          dir,
          fromSpread: prevSpread,
          toSpread: nextSpread,
          frontPage,
          backPage,
        });
        flipTimerRef.current = window.setTimeout(() => {
          setFlipLeaf(null);
        }, 680);
      }
      return nextSpread;
    });
  }, []);

  const jumpToPage = useCallback(
    (page1Based: number) => {
      const idx = Math.max(0, Math.min(19, page1Based - 1));
      setMobilePage((prev) => {
        setMobileDir(idx >= prev ? "next" : "prev");
        return idx;
      });
      triggerSpreadFlip(Math.floor(idx / 2));
    },
    [triggerSpreadFlip],
  );

  const pages: FlipbookPage[] = useMemo(() => {
    const powerProjects = bundle.trackRecords.filter((t) => t.category === "power-plant");
    const infraProjects = bundle.trackRecords.filter((t) => t.category === "infra");
    const rooftopProjects = bundle.trackRecords.filter((t) => t.category === "rooftop-ev");

    return [
      // PAGE 1: Cover (theo DNA PROFILE KHOA TOM HOAN CHINH2.ai / TDC)
      {
        pageNumber: 1,
        chapterTag: "COVER • 2026",
        title: bundle.shortBrand,
        dark: true,
        render: () => (
          <div
            className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-5 text-white ${
              isTdc ? "bg-[#241206]" : "bg-[#07193a]"
            }`}
          >
            <Image
              src={photos.cover}
              alt={bundle.coverImageAlt}
              fill
              sizes="560px"
              className="object-cover opacity-55"
            />
            <div
              className={`pointer-events-none absolute inset-0 ${
                isTdc
                  ? "bg-gradient-to-b from-[#241206]/75 via-[#5c2308]/35 to-[#241206]/92"
                  : "bg-gradient-to-b from-[#07193a]/75 via-[#07193a]/35 to-[#07193a]/92"
              }`}
            />
            {/* Họa tiết Rosatom Orbital Rings / TDC Architectural Slashes */}
            {isTdc ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -top-10 -right-10 h-64 w-64 opacity-30"
              >
                <polygon points="180,0 260,0 130,400 50,400" fill="#f97316" fillOpacity="0.35" />
                <polygon points="280,0 330,0 200,400 150,400" fill="#fbbf24" fillOpacity="0.25" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 opacity-30"
              >
                <circle cx="200" cy="200" r="150" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="6 6" />
                <circle cx="200" cy="200" r="110" fill="none" stroke="#93c5fd" strokeWidth="1" />
                <circle cx="200" cy="200" r="70" fill="none" stroke="#e31e24" strokeWidth="1.2" />
              </svg>
            )}

            <div className="relative flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white p-1 shadow-lg">
                  <Image src={settings.logoUrl} alt={bundle.shortBrand} fill className="object-contain" />
                </div>
                <div>
                  <p
                    className={`text-xs font-black tracking-wider uppercase ${
                      isTdc ? "text-amber-300" : "text-emerald-300"
                    }`}
                  >
                    {bundle.shortBrand}
                  </p>
                  <p className="text-[10px] text-blue-100/90">{bundle.egpBadgeValue}</p>
                </div>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-[10px] font-bold backdrop-blur-xs ${
                  isTdc
                    ? "border-orange-300/45 bg-orange-500/25 text-orange-100"
                    : "border-emerald-400/45 bg-emerald-500/20 text-emerald-200"
                }`}
              >
                {bundle.egpBadgeTitle}
              </span>
            </div>

            <div className="relative my-auto py-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-blue-50 uppercase backdrop-blur-xs">
                <Sparkles className={`h-3 w-3 ${isTdc ? "text-amber-300" : "text-emerald-300"}`} />
                {ui.ch1Badge[lang]}
              </span>
              <h2 className="mt-3 text-xl font-black leading-tight tracking-tight text-white drop-shadow-sm sm:text-2xl">
                {bundle.shortBrand} — {ui.coverHeadingAccent[lang]}
              </h2>
              <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-blue-50/95">{ui.coverDesc[lang]}</p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {bundle.heroMetrics.slice(0, 4).map((m) => (
                  <div
                    key={m.label.vi}
                    className="rounded-xl border border-white/20 bg-white/15 p-2.5 backdrop-blur-sm"
                  >
                    <p
                      className={`text-lg font-black tabular-nums ${
                        isTdc ? "text-amber-300" : "text-emerald-300"
                      }`}
                    >
                      {m.value}
                      {m.unit ? <span className="ml-0.5 text-[11px] font-bold">{m.unit}</span> : null}
                    </p>
                    <p className="text-[11px] font-bold text-white">{m.label[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/20 pt-2.5 text-[10px] text-blue-100">
              <span className="truncate font-semibold">{settings.companyName}</span>
              <span className={`shrink-0 font-black ${isTdc ? "text-amber-300" : "text-emerald-300"}`}>
                01 / 20
              </span>
            </div>
          </div>
        ),
      },

      // PAGE 2: Table of Contents + Banner
      {
        pageNumber: 2,
        chapterTag: "MỤC LỤC • INDEX",
        title: lang === "vi" ? "Mục lục Hồ sơ năng lực (20 trang)" : "Profile Directory (20 Pages)",
        render: () => (
          <div className="flex h-full flex-col">
            <PageBanner
              src={photos.toc}
              alt="Tổng quan dự án năng lượng"
              tag="MỤC LỤC HỒ SƠ NĂNG LỰC"
              title={lang === "vi" ? "Mục lục 20 trang (Nhấn mục để mở nhanh)" : "20-Page Contents (Click to Jump)"}
              brand={bundle.shortBrand}
              pageNumber={2}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-1 sm:grid-cols-2">
              {tocEntries.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    jumpToPage(item.page);
                  }}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-slate-50/85 px-2.5 py-1 text-left text-[11px] transition hover:border-khoatom-blue hover:bg-blue-50"
                >
                  <span className="truncate font-semibold text-slate-800">{item.label}</span>
                  <span
                    className={`shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-black tabular-nums shadow-2xs ${
                      isTdc ? "text-[#c2410c]" : "text-khoatom-blue"
                    }`}
                  >
                    {String(item.page).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={2} isTdc={isTdc} />
          </div>
        ),
      },

      // PAGE 3: Foreword + Photos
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
              isTdc={isTdc}
            />
            <div className="flex-1 space-y-2 text-[11px] leading-relaxed text-slate-700 sm:text-xs">
              <p className={`font-bold ${isTdc ? "text-[#c2410c]" : "text-khoatom-blue"}`}>{ui.forewordP1[lang]}</p>
              <p>{ui.forewordP2[lang]}</p>
              <p className="line-clamp-4">{ui.forewordP3[lang]}</p>
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-2.5">
                <p className="text-[11px] italic text-slate-600">{ui.forewordSignOff[lang]}</p>
                <p className="mt-0.5 text-sm font-black text-khoatom-navy">{ui.directorName[lang]}</p>
                <p className="text-[10px] font-semibold text-slate-500">{ui.directorRole[lang]}</p>
              </div>
            </div>
            <BottomPhotoStrip
              images={[
                { src: photos.legal, alt: "Hạ tầng kỹ thuật" },
                { src: photos.values, alt: "Đội ngũ kỹ sư hiện trường" },
              ]}
            />
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={3} isTdc={isTdc} />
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
            <PageBanner
              src={photos.legal}
              alt="Hồ sơ pháp lý và tư cách nhà thầu"
              tag="CHƯƠNG 01 • PHÁP LÝ DỰ THẦU"
              title={ui.legalCardTitle[lang]}
              brand={bundle.shortBrand}
              pageNumber={4}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-1.5 sm:grid-cols-2">
              {bundle.legalRows.slice(0, 8).map((row) => (
                <div
                  key={row.label.vi}
                  className={`rounded-xl border px-2.5 py-2 text-[11px] ${
                    row.highlight ? "border-blue-200 bg-blue-50/75" : "border-slate-200/80 bg-white"
                  }`}
                >
                  <p className="text-[10px] font-bold text-slate-500">{row.label[lang]}</p>
                  <p className="mt-0.5 line-clamp-2 font-extrabold text-slate-900">{row.value[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={4} isTdc={isTdc} />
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
            <PageBanner
              src={photos.business}
              alt="Lĩnh vực ngành nghề năng lượng và xây lắp"
              tag="CHƯƠNG 01 • NGÀNH NGHỀ ĐĂNG KÝ"
              title={ui.codesHeading[lang]}
              brand={bundle.shortBrand}
              pageNumber={5}
              isTdc={isTdc}
            />
            <p className="mb-2 text-[11px] text-slate-600">{ui.codesSub[lang]}</p>
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.businessClusters.map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <p className={`truncate text-[11px] font-black ${isTdc ? "text-[#c2410c]" : "text-khoatom-blue"}`}>
                      {c.title[lang]}
                    </p>
                    <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-600">
                      {c.codes.slice(0, 2).join(", ")}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-3 text-[10px] leading-snug text-slate-600">{c.summary[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={5} isTdc={isTdc} />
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
            <PageBanner
              src={photos.vision}
              alt="Tầm nhìn và sứ mệnh năng lượng bền vững"
              tag="CHƯƠNG 02 • ĐỊNH HƯỚNG PHÁT TRIỂN"
              title={lang === "vi" ? "Tầm nhìn · Sứ mệnh · Định vị Thương hiệu" : "Vision · Mission · Positioning"}
              brand={bundle.shortBrand}
              pageNumber={6}
              isTdc={isTdc}
            />
            <div className="flex-1 space-y-2.5">
              <div className="rounded-xl border border-blue-200 bg-blue-50/65 p-3">
                <p className="text-[10px] font-black tracking-wider text-khoatom-blue uppercase">{ui.visionTag[lang]}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-800">{ui.visionBody[lang]}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/65 p-3">
                <p className="text-[10px] font-black tracking-wider text-emerald-700 uppercase">{ui.missionTag[lang]}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-800">{ui.missionBody[lang]}</p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/65 p-3">
                <p className="text-[10px] font-black tracking-wider text-amber-800 uppercase">{ui.brandTag[lang]}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-800">{ui.brandBody[lang]}</p>
              </div>
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={6} isTdc={isTdc} />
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
            <PageBanner
              src={photos.values}
              alt="Giá trị cốt lõi và văn hóa doanh nghiệp"
              tag="CHƯƠNG 02 • GIÁ TRỊ CỐT LÕI"
              title={ui.wheelTitle[lang]}
              brand={bundle.shortBrand}
              pageNumber={7}
              isTdc={isTdc}
            />
            <div className="flex-1 space-y-1.5">
              {bundle.coreValues.map((val) => (
                <div key={val.id} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-2 shadow-2xs">
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white"
                    style={{ backgroundColor: val.color }}
                  >
                    {val.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900">{val.title[lang]}</p>
                    <p className="truncate text-[10px] font-semibold text-slate-600">{val.tagline[lang]}</p>
                    {val.meaning[0] && (
                      <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-500">{val.meaning[0][lang]}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={7} isTdc={isTdc} />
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
            <PageBanner
              src={photos.diff}
              alt="Lợi thế cạnh tranh dự án năng lượng"
              tag="CHƯƠNG 02 • LỢI THẾ CẠNH TRANH"
              title={lang === "vi" ? "Điểm khác biệt khi chọn đối tác" : "Why Choose Us"}
              brand={bundle.shortBrand}
              pageNumber={8}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.differentiators.map((d) => (
                <div key={d.code} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-black text-white ${
                        isTdc ? "bg-[#ea580c]" : "bg-khoatom-blue"
                      }`}
                    >
                      {d.code}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {d.badge[lang]}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-black text-slate-900">{d.title[lang]}</p>
                  <p className="mt-1 line-clamp-3 text-[10px] leading-relaxed text-slate-600">{d.desc[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={8} isTdc={isTdc} />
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
            <PageBanner
              src={photos.eco1}
              alt="Hệ sinh thái giải pháp SCADA và O&M"
              tag="CHƯƠNG 03 • HỆ SINH THÁI (1/2)"
              title={lang === "vi" ? "Các mảng năng lực kỹ thuật trọng tâm" : "Core Technical Domains"}
              brand={bundle.shortBrand}
              pageNumber={9}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.orbitalRings.slice(0, 4).map((ring) => (
                <div key={ring.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-20 bg-slate-900">
                    <Image src={ring.imageUrl} alt={ring.title[lang]} fill sizes="280px" className="object-cover" />
                    <span
                      className="absolute top-1.5 left-1.5 rounded-full px-2 py-0.5 text-[9px] font-black text-white shadow-xs"
                      style={{ backgroundColor: ring.accent }}
                    >
                      {ring.code}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-black text-slate-900">{ring.title[lang]}</p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-600">{ring.description[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={9} isTdc={isTdc} />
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
            <PageBanner
              src={photos.eco2}
              alt="Giải pháp điện mặt trời áp mái và lưu trữ Hybrid"
              tag="CHƯƠNG 03 • HỆ SINH THÁI (2/2)"
              title={lang === "vi" ? "Giải pháp mở rộng & Tích hợp đồng bộ" : "Extended & Integrated Solutions"}
              brand={bundle.shortBrand}
              pageNumber={10}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.orbitalRings.slice(4).map((ring) => (
                <div key={ring.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-20 bg-slate-900">
                    <Image src={ring.imageUrl} alt={ring.title[lang]} fill sizes="280px" className="object-cover" />
                    <span
                      className="absolute top-1.5 left-1.5 rounded-full px-2 py-0.5 text-[9px] font-black text-white shadow-xs"
                      style={{ backgroundColor: ring.accent }}
                    >
                      {ring.code}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-black text-slate-900">{ring.title[lang]}</p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-600">{ring.description[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 rounded-xl border border-blue-200 bg-blue-50/70 p-2.5 text-[11px] text-slate-700">
              <p className="font-black text-khoatom-blue">
                <Layers className="mr-1.5 inline h-3.5 w-3.5" />
                {lang === "vi" ? "Chuỗi giá trị khép kín: Khảo sát → 3D → Cung ứng Tier 1 → EPC → O&M" : "End-to-End Delivery"}
              </p>
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={10} isTdc={isTdc} />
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
            <PageBanner
              src={photos.org}
              alt="Bộ máy tổ chức và kỹ sư hiện trường"
              tag="CHƯƠNG 04 • BỘ MÁY TỔ CHỨC"
              title={lang === "vi" ? "Bộ máy Điều hành & Phòng ban Chuyên môn" : "Management & Departments"}
              brand={bundle.shortBrand}
              pageNumber={11}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.departments.map((dept) => (
                <div key={dept.code} className="rounded-xl border border-slate-200 bg-slate-50/85 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-black text-white ${
                        isTdc ? "bg-[#ea580c]" : "bg-khoatom-navy"
                      }`}
                    >
                      {dept.code}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700">{dept.sopCount[lang]}</span>
                  </div>
                  <p className="mt-1.5 text-xs font-black text-slate-900">{dept.name[lang]}</p>
                  <p className="mt-0.5 line-clamp-3 text-[10px] leading-snug text-slate-600">{dept.role[lang]}</p>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={11} isTdc={isTdc} />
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
            <PageBanner
              src={photos.sop}
              alt="Kiểm tra nhiệt ảnh và quy trình chuẩn SOP"
              tag="CHƯƠNG 04 • QUY TRÌNH SOP"
              title={lang === "vi" ? "Chuẩn hóa Vận hành & Biểu mẫu ISO" : "Standard Operating Procedures"}
              brand={bundle.shortBrand}
              pageNumber={12}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.departments.map((dept) => (
                <div key={dept.code} className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <p className={`truncate text-[11px] font-black ${isTdc ? "text-[#c2410c]" : "text-khoatom-blue"}`}>
                    {dept.name[lang]} ({dept.linkedForms})
                  </p>
                  <ul className="mt-1 space-y-1">
                    {dept.sops.slice(0, 3).map((sop) => (
                      <li key={sop.vi} className="flex items-start gap-1 text-[10px] text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-khoatom-green" />
                        <span className="line-clamp-2">{sop[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={12} isTdc={isTdc} />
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
            <PageBanner
              src={photos.equip}
              alt="Thiết bị đo kiểm và vệ sinh chuyên dụng"
              tag="CHƯƠNG 05 • THIẾT BỊ ĐO KIỂM"
              title={lang === "vi" ? "Năng lực Đo kiểm & Chẩn đoán Hiện trường" : "Diagnostics & Testing Fleet"}
              brand={bundle.shortBrand}
              pageNumber={13}
              isTdc={isTdc}
            />
            <div className="flex-1 space-y-2">
              {bundle.equipmentGroups.slice(0, 2).map((grp) => (
                <div key={grp.id} className="rounded-xl border border-slate-200 bg-slate-50/75 p-2.5">
                  <p className={`flex items-center gap-1.5 text-[11px] font-black ${isTdc ? "text-[#c2410c]" : "text-khoatom-blue"}`}>
                    <Cpu className="h-3.5 w-3.5" />
                    {grp.category[lang]}
                  </p>
                  <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {grp.items.slice(0, 4).map((it) => (
                      <div key={it.name.vi} className="rounded-lg bg-white p-2 text-[10px] shadow-2xs">
                        <p className="truncate font-bold text-slate-900">{it.name[lang]}</p>
                        <p className="truncate text-slate-500">{it.spec[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={13} isTdc={isTdc} />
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
              isTdc={isTdc}
            />
            <div className="flex-1">
              {bundle.machineryGallery && bundle.machineryGallery.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {bundle.machineryGallery.slice(0, 4).map((m) => (
                    <div key={m.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                      <div className="relative h-22 bg-slate-900">
                        <Image src={m.imageUrl} alt={m.title[lang]} fill sizes="260px" className="object-cover" />
                      </div>
                      <div className="p-2">
                        <p className="truncate text-[9px] font-black text-[#c2410c]">{m.badge[lang]}</p>
                        <p className="truncate text-[11px] font-bold text-slate-900">{m.title[lang]}</p>
                        <p className="truncate text-[9px] text-slate-500">{m.spec[lang]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {bundle.equipmentGroups.slice(2).map((grp) => (
                    <div key={grp.id} className="rounded-xl border border-slate-200 bg-slate-50/75 p-2.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-black text-khoatom-blue">
                        <Wrench className="h-3.5 w-3.5" />
                        {grp.category[lang]}
                      </p>
                      <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {grp.items.map((it) => (
                          <div key={it.name.vi} className="rounded-lg bg-white p-2 text-[10px] shadow-2xs">
                            <p className="truncate font-bold text-slate-900">{it.name[lang]}</p>
                            <p className="truncate text-slate-500">{it.spec[lang]}</p>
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
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={14} isTdc={isTdc} />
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
            <PageBanner
              src={photos.hse}
              alt="An toàn lao động HSE tại công trường"
              tag="CHƯƠNG 05 • AN TOÀN HSE"
              title={lang === "vi" ? "Cam kết An toàn Tuyệt đối (HSE)" : "HSE Commitments"}
              brand={bundle.shortBrand}
              pageNumber={15}
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {bundle.hseCommitments.map((h) => (
                <div
                  key={h.code}
                  className="flex items-start gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/55 p-2.5"
                >
                  <HardHat className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-black text-slate-900">
                      {h.code} — {h.title[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-3 text-[10px] leading-snug text-slate-600">{h.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={15} isTdc={isTdc} />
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
            <PageBanner
              src={photos.warranty}
              alt="Hệ thống pin năng lượng mặt trời bền bỉ"
              tag="CHƯƠNG 05 • BẢO HÀNH & O&M"
              title={lang === "vi" ? "Cam kết Bảo hành & Hậu mãi Dài hạn" : "Warranty & Long-Term O&M"}
              brand={bundle.shortBrand}
              pageNumber={16}
              isTdc={isTdc}
            />
            <div className="flex-1 space-y-2 text-xs">
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-black text-khoatom-blue">
                  <ShieldCheck className="h-4 w-4" />
                  {lang === "vi" ? "Bảo hành lắp đặt 02 năm + Bảo hành NSX" : "2-Year Workmanship + OEM Warranty"}
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-700">
                  {lang === "vi"
                    ? "Cam kết bảo hành, bảo trì lắp đặt 24 tháng trực tiếp tại công trình, đồng thời hỗ trợ bảo hành thiết bị chính hãng (12–30 năm tấm pin, 5–10 năm Inverter/Pin lưu trữ)."
                    : "24-month on-site workmanship warranty plus full OEM warranty support (12–30 yrs PV panels, 5–10 yrs Inverters/ESS)."}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-black text-slate-900">
                  <Award className="h-4 w-4 text-amber-600" />
                  {lang === "vi" ? "Chuẩn chống ăn mòn vùng biển Nam Trung Bộ" : "Coastal Marine Corrosion Standard"}
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-600">
                  {lang === "vi"
                    ? "Sử dụng khung nhôm anod hóa, bu-lông Inox 304/316, tủ điện IP65/IP66, tiếp địa & chống sét lan truyền SPD đúng TCVN/IEC."
                    : "Anodized aluminum rails, SUS304/316 fasteners, IP65/IP66 enclosures, and IEC/TCVN surge protection."}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-black text-emerald-800">
                  <Target className="h-4 w-4" />
                  {lang === "vi" ? "Phản hồi sự cố & O&M 24/7" : "24/7 O&M Response"}
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-700">
                  {lang === "vi"
                    ? "Giám sát sản lượng online, vệ sinh tấm pin định kỳ, kiểm tra nhiệt ảnh FLIR và siết lực định kỳ."
                    : "Online SCADA monitoring, periodic PV cleaning, FLIR thermography, and preventive torque checks."}
                </p>
              </div>
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={16} isTdc={isTdc} />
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
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {(powerProjects.length ? powerProjects : bundle.trackRecords.slice(0, 4)).slice(0, 4).map((p) => (
                <div key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-20 bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="260px" className="object-cover" />
                    <span className="absolute right-1.5 bottom-1.5 rounded bg-slate-950/80 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                      {p.year}
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="truncate text-[11px] font-black text-slate-900">{p.title[lang]}</p>
                    <p className="truncate text-[10px] font-bold text-khoatom-blue">
                      {p.scale[lang]} • {p.location[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[9px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={17} isTdc={isTdc} />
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
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {(infraProjects.length ? infraProjects : bundle.trackRecords.slice(4, 8)).slice(0, 4).map((p) => (
                <div key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-20 bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="260px" className="object-cover" />
                    <span className="absolute right-1.5 bottom-1.5 rounded bg-slate-950/80 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                      {p.year}
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="truncate text-[11px] font-black text-slate-900">{p.title[lang]}</p>
                    <p className="truncate text-[10px] font-bold text-emerald-700">
                      {p.scale[lang]} • {p.location[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[9px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={18} isTdc={isTdc} />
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
              isTdc={isTdc}
            />
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
              {(rooftopProjects.length ? rooftopProjects : bundle.trackRecords.slice(0, 4)).slice(0, 4).map((p) => (
                <div key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <div className="relative h-20 bg-slate-900">
                    <Image src={p.imageUrl} alt={p.title[lang]} fill sizes="260px" className="object-cover" />
                    <span className="absolute right-1.5 bottom-1.5 rounded bg-slate-950/80 px-1.5 py-0.5 text-[9px] font-bold text-amber-300">
                      {p.year}
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="truncate text-[11px] font-black text-slate-900">{p.title[lang]}</p>
                    <p className="truncate text-[10px] font-bold text-amber-700">
                      {p.scale[lang]} • {p.location[lang]}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[9px] text-slate-600">{p.scope[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <PageFooter brand={bundle.shortBrand} legalIdLine={bundle.legalIdLine} pageNumber={19} isTdc={isTdc} />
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
          <div
            className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-5 text-white ${
              isTdc
                ? "bg-gradient-to-br from-[#241206] via-[#7c2d12] to-[#c2410c]"
                : "bg-gradient-to-br from-khoatom-navy via-[#0a214d] to-[#071636]"
            }`}
          >
            <Image
              src={photos.back}
              alt={settings.companyName}
              fill
              sizes="560px"
              className="object-cover opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071636]/75 via-[#071636]/55 to-[#071636]/92" />

            <div className="relative flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-200">
                {ui.backBadge[lang]}
              </span>
              <span className="text-[10px] font-bold text-blue-200">20 / 20</span>
            </div>

            <div className="relative my-auto space-y-3 py-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-white p-1 shadow-md">
                  <Image src={settings.logoUrl} alt={bundle.shortBrand} fill className="object-contain" />
                </div>
                <h3 className="text-base font-black leading-snug text-white">{settings.companyName}</h3>
              </div>
              <p className="text-[11px] leading-relaxed text-blue-100/95">{ui.backDesc[lang]}</p>

              <div className="space-y-2 rounded-xl border border-white/20 bg-white/12 p-3 text-[11px] backdrop-blur-sm">
                <p className="flex items-center gap-2 font-bold">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  Hotline: {settings.phone1}
                  {settings.phone2 && settings.phone2 !== settings.phone1 ? ` / ${settings.phone2}` : ""}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  {settings.email}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span>{settings.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 print:hidden">
                <Link
                  href="/#uoc-tinh-nhanh"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-khoatom-green px-3.5 py-2 text-[11px] font-bold text-white transition hover:bg-emerald-600"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  {ui.backEstimatorBtn[lang]}
                </Link>
                {!isTdc && (
                  <Link
                    href={bundle.partnerSwitchHref}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/15 px-3.5 py-2 text-[11px] font-bold text-white transition hover:bg-white/25"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    {bundle.partnerSwitchLabel[lang]}
                  </Link>
                )}
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/20 pt-2.5 text-[10px] text-blue-200/90">
              <span>{bundle.bankShortLine}</span>
              <span>© 2026 {bundle.shortBrand}</span>
            </div>
          </div>
        ),
      },
    ];
  }, [bundle, settings, lang, tocEntries, ui, isTdc, jumpToPage, photos]);

  pagesRef.current = pages;
  const totalSpreads = 10; // 20 pages / 2

  const goPrev = useCallback(() => {
    setMobileDir("prev");
    setMobilePage((p) => Math.max(0, p - 1));
    triggerSpreadFlip(Math.max(0, desktopSpread - 1));
  }, [desktopSpread, triggerSpreadFlip]);

  const goNext = useCallback(() => {
    setMobileDir("next");
    setMobilePage((p) => Math.min(19, p + 1));
    triggerSpreadFlip(Math.min(totalSpreads - 1, desktopSpread + 1));
  }, [desktopSpread, totalSpreads, triggerSpreadFlip]);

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

  // Mouse / Touch drag-to-flip handler directly on the open book
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button, select")) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 10) didDragRef.current = true;
    const clamped = Math.max(-14, Math.min(14, (dx / 180) * 14));
    setDragTiltDeg(clamped);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    setDragTiltDeg(0);
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const underlyingLeftPage =
    flipLeaf?.dir === "next" ? pages[flipLeaf.fromSpread * 2] : pages[desktopSpread * 2];
  const underlyingRightPage =
    flipLeaf?.dir === "prev" ? pages[flipLeaf.fromSpread * 2 + 1] : pages[desktopSpread * 2 + 1];
  const activeMobilePage = pages[mobilePage];

  return (
    <>
      <section className="relative overflow-hidden py-3 lg:py-4 print:hidden">
        {/* Background sáng sủa, rõ nét theo phong cách Tài liệu Văn hóa EVN / ROSATOM */}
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
          {/* Thanh tiện ích siêu gọn ở góc trên bên phải (chỉ ngôn ngữ + In A4 + Cuộn dọc) */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-extrabold text-slate-700 shadow-2xs backdrop-blur-xs">
              {bundle.shortBrand} •{" "}
              <span className="hidden md:inline">
                {String(desktopSpread * 2 + 1).padStart(2, "0")}–{String(desktopSpread * 2 + 2).padStart(2, "0")} / 20
              </span>
              <span className="md:hidden">{String(mobilePage + 1).padStart(2, "0")} / 20</span>
            </span>

            <div className="flex items-center gap-1.5 rounded-full bg-white/90 p-1 shadow-xs backdrop-blur-xs">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={`mini-lang-${opt.code}`}
                  type="button"
                  onClick={() => onSelectLang(opt.code)}
                  className={`rounded-full px-2 py-1 text-[10px] font-black transition ${
                    lang === opt.code
                      ? isTdc
                        ? "bg-[#ea580c] text-white"
                        : "bg-khoatom-blue text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {opt.shortCode}
                </button>
              ))}
              <button
                type="button"
                onClick={() => window.print()}
                title={lang === "vi" ? "In Tập A4 (20 trang)" : "Print A4 Booklet"}
                className="inline-flex items-center gap-1 rounded-full bg-khoatom-red px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-red-700"
              >
                <Printer className="h-3 w-3" />
                <span className="hidden sm:inline">In A4</span>
              </button>
              <button
                type="button"
                onClick={onSwitchToScroll}
                title={lang === "vi" ? "Xem dạng cuộn dọc" : "Scroll view"}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-700 transition hover:bg-slate-100"
              >
                <ScrollText className="h-3 w-3" />
                <span className="hidden sm:inline">Cuộn</span>
              </button>
            </div>
          </div>

          {/* DESKTOP 2-PAGE SPREAD BOOK (md+): Hiện 02 trang cùng lúc, lật tờ giấy ở gáy giữa */}
          <div
            className="khoatom-flipbook-stage hidden cursor-grab select-none active:cursor-grabbing md:block"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartRef.current = null;
              setDragTiltDeg(0);
            }}
          >
            <div
              className="khoatom-book-paper relative grid h-[calc(100vh-145px)] max-h-[740px] min-h-[560px] grid-cols-2 overflow-visible rounded-2xl border border-slate-300/95 transition-transform duration-150"
              style={
                dragTiltDeg !== 0
                  ? { transform: `rotateY(${dragTiltDeg * 0.45}deg)` }
                  : undefined
              }
            >
              {/* Gáy sách ở giữa */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-7 -translate-x-1/2 bg-gradient-to-r from-slate-900/10 via-slate-900/25 to-slate-900/10"
              />

              {/* Trang trái (click vào mép trái để lật về trước) */}
              <div
                onClick={() => {
                  if (!didDragRef.current && desktopSpread > 0) goPrev();
                }}
                title={desktopSpread > 0 ? "Lướt phải hoặc nhấn để lật trang trước" : undefined}
                className="relative h-full overflow-hidden rounded-l-2xl"
              >
                <BookPageSurface page={underlyingLeftPage} side="left" />
              </div>

              {/* Trang phải (click vào mép phải để lật sang trang sau) */}
              <div
                onClick={() => {
                  if (!didDragRef.current && desktopSpread < totalSpreads - 1) goNext();
                }}
                title={desktopSpread < totalSpreads - 1 ? "Lướt trái hoặc nhấn để lật trang sau" : undefined}
                className="relative h-full overflow-hidden rounded-r-2xl"
              >
                <BookPageSurface page={underlyingRightPage} side="right" />
              </div>

              {/* Tờ giấy 3D lật 0° -> ±180° quanh gáy sách ở giữa */}
              {flipLeaf && (
                <div
                  key={flipLeaf.key}
                  aria-hidden="true"
                  className={`khoatom-flip-leaf pointer-events-none absolute top-0 bottom-0 z-30 w-1/2 ${
                    flipLeaf.dir === "next"
                      ? "left-1/2 khoatom-leaf-anim-next"
                      : "left-0 khoatom-leaf-anim-prev"
                  }`}
                >
                  <div className="khoatom-flip-face absolute inset-0 overflow-hidden rounded-2xl shadow-2xl">
                    <BookPageSurface
                      page={flipLeaf.frontPage}
                      side={flipLeaf.dir === "next" ? "right" : "left"}
                    />
                  </div>
                  <div
                    className={`khoatom-flip-face absolute inset-0 overflow-hidden rounded-2xl shadow-2xl ${
                      flipLeaf.dir === "next"
                        ? "khoatom-flip-face-back-next"
                        : "khoatom-flip-face-back-prev"
                    }`}
                  >
                    <BookPageSurface
                      page={flipLeaf.backPage}
                      side={flipLeaf.dir === "next" ? "left" : "right"}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE 1-PAGE SWIPEABLE BOOK (< md) */}
          <div
            className="khoatom-flipbook-stage select-none md:hidden"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartRef.current = null;
              setDragTiltDeg(0);
            }}
          >
            <div
              key={`mob-${mobilePage}`}
              className={`khoatom-book-paper flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-slate-300 ${
                mobileDir === "next" ? "khoatom-mobile-anim-next" : "khoatom-mobile-anim-prev"
              }`}
            >
              <BookPageSurface page={activeMobilePage} side="single" />
            </div>
          </div>

          {/* Gợi ý thao tác tối giản ở chân trang */}
          <p className="mt-2 text-center text-[11px] font-semibold text-slate-600">
            <span className="rounded-full bg-white/80 px-3 py-1 shadow-2xs backdrop-blur-xs">
              {lang === "vi"
                ? "Kéo/lướt chuột sang trái hoặc phải (hoặc nhấn trang, phím ← / →) để lật tờ giấy"
                : "Drag/swipe left or right (or click page / ← → keys) to flip pages"}
            </span>
          </p>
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
