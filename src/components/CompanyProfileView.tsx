"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  Globe,
  HardHat,
  Landmark,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  Zap,
} from "lucide-react";
import {
  KHOATOM_PROFILE_BUNDLE,
  LANGUAGE_OPTIONS,
  type CompanyProfileBundle,
  type ContractTrackRecord,
  type MultilingualText,
  type ProfileLang,
} from "@/lib/company-profile-data";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

export type ProfileCompanySettings = {
  companyName: string;
  brandName: string;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  website: string;
  logoUrl: string;
};

const CHAPTER_NAV: { id: string; num: string; label: MultilingualText }[] = [
  {
    id: "chuong-1-phap-ly",
    num: "01",
    label: { vi: "Thư ngỏ & Pháp lý", en: "Foreword & Legal", zh: "致辞与资质", ru: "О компании и право" },
  },
  {
    id: "chuong-2-van-hoa",
    num: "02",
    label: { vi: "Văn hóa & Lợi thế", en: "Culture & Edge", zh: "文化与优势", ru: "Культура и плюсы" },
  },
  {
    id: "chuong-3-he-sinh-thai",
    num: "03",
    label: { vi: "Hệ sinh thái", en: "Ecosystem", zh: "技术生态", ru: "Экосистема" },
  },
  {
    id: "chuong-4-to-chuc",
    num: "04",
    label: { vi: "Tổ chức & Nhân sự", en: "Org & Staffing", zh: "架构与团队", ru: "Структура и кадры" },
  },
  {
    id: "chuong-5-thiet-bi-hse",
    num: "05",
    label: { vi: "Thiết bị & HSE", en: "Equipment & HSE", zh: "装备与HSE", ru: "Техника и HSE" },
  },
  {
    id: "chuong-6-du-an",
    num: "06",
    label: { vi: "Kinh nghiệm Dự án", en: "Track Record", zh: "工程业绩", ru: "Опыт и проекты" },
  },
  {
    id: "chuong-7-lien-he",
    num: "07",
    label: { vi: "Liên hệ Mời thầu", en: "Tender Contact", zh: "招投标对接", ru: "Контакты" },
  },
];

type TrackFilter = "all" | ContractTrackRecord["category"];

const TRACK_FILTERS: { key: TrackFilter; label: MultilingualText }[] = [
  { key: "all", label: { vi: "Tất cả hợp đồng", en: "All Contracts", zh: "全部业绩", ru: "Все контракты" } },
  {
    key: "power-plant",
    label: { vi: "Nhà máy Điện & O&M", en: "Power Plants & O&M", zh: "大型电站与运维", ru: "Электростанции и O&M" },
  },
  {
    key: "infra",
    label: { vi: "Hạ tầng & Xây lắp", en: "Civil & Infrastructure", zh: "基础设施与土建", ru: "Инфраструктура" },
  },
  {
    key: "rooftop-ev",
    label: { vi: "Áp mái C&I & EV", en: "C&I Rooftop & EV", zh: "工商业屋顶与EV", ru: "Кровельные СЭС и ЭЗС" },
  },
];

function isValidLang(value: string | null): value is ProfileLang {
  return value === "vi" || value === "en" || value === "zh" || value === "ru";
}

/** Cờ SVG sắc nét cho 4 ngôn ngữ (hiển thị chuẩn trên mọi trình duyệt Windows/macOS/Mobile). */
function LangFlag({ code }: { code: ProfileLang }) {
  if (code === "vi") {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-2xs" aria-hidden="true">
        <rect width="24" height="16" fill="#da251d" />
        <polygon
          points="12,3.2 13.18,6.8 17,6.8 13.91,9.05 15.09,12.65 12,10.42 8.91,12.65 10.09,9.05 7,6.8 10.82,6.8"
          fill="#ffde00"
        />
      </svg>
    );
  }
  if (code === "en") {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-2xs" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0,0 L24,16 M24,0 L0,16" stroke="#ffffff" strokeWidth="3.2" />
        <path d="M0,0 L24,16 M24,0 L0,16" stroke="#c8102e" strokeWidth="1.6" />
        <path d="M12,0 L12,16 M0,8 L24,8" stroke="#ffffff" strokeWidth="5" />
        <path d="M12,0 L12,16 M0,8 L24,8" stroke="#c8102e" strokeWidth="2.8" />
      </svg>
    );
  }
  if (code === "zh") {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-2xs" aria-hidden="true">
        <rect width="24" height="16" fill="#de2910" />
        <polygon
          points="5.2,2.2 5.95,4.5 8.35,4.5 6.4,5.9 7.15,8.2 5.2,6.8 3.25,8.2 4,5.9 2.05,4.5 4.45,4.5"
          fill="#ffde00"
        />
        <circle cx="10.2" cy="2.6" r="0.85" fill="#ffde00" />
        <circle cx="11.6" cy="4.4" r="0.85" fill="#ffde00" />
        <circle cx="11.6" cy="6.8" r="0.85" fill="#ffde00" />
        <circle cx="10.2" cy="8.5" r="0.85" fill="#ffde00" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/10" aria-hidden="true">
      <rect width="24" height="5.34" y="0" fill="#ffffff" />
      <rect width="24" height="5.34" y="5.33" fill="#0039a6" />
      <rect width="24" height="5.34" y="10.66" fill="#d52b1e" />
    </svg>
  );
}

/** Tính tọa độ cung hình quạt SVG cho Bánh xe 5 Giá trị (cảm hứng Văn hóa EVN). */
function describeSectorPath(cx: number, cy: number, rInner: number, rOuter: number, startDeg: number, endDeg: number) {
  const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + rOuter * Math.cos(rad(startDeg));
  const y1 = cy + rOuter * Math.sin(rad(startDeg));
  const x2 = cx + rOuter * Math.cos(rad(endDeg));
  const y2 = cy + rOuter * Math.sin(rad(endDeg));
  const x3 = cx + rInner * Math.cos(rad(endDeg));
  const y3 = cy + rInner * Math.sin(rad(endDeg));
  const x4 = cx + rInner * Math.cos(rad(startDeg));
  const y4 = cy + rInner * Math.sin(rad(startDeg));
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function polarPoint(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export function CompanyProfileView({
  settings,
  profileData = KHOATOM_PROFILE_BUNDLE,
}: {
  settings: ProfileCompanySettings;
  profileData?: CompanyProfileBundle;
}) {
  const [lang, setLang] = useState<ProfileLang>("vi");
  const [activeValueId, setActiveValueId] = useState<string>(profileData.coreValues[0].id);
  const [activeRingId, setActiveRingId] = useState<string>(profileData.orbitalRings[0].id);
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");

  const ui = profileData.ui;
  const isTdc = profileData.id === "tdc";

  // Đọc tham số ?lang=vi|en|zh|ru nếu Chủ đầu tư mở link trực tiếp theo ngôn ngữ
  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("lang")?.toLowerCase() ?? null;
    if (isValidLang(param)) {
      setLang(param);
    }
  }, []);

  const handleSelectLang = (nextLang: ProfileLang) => {
    setLang(nextLang);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextLang === "vi") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", nextLang);
      }
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }
  };

  const t = (text: MultilingualText) => text[lang];
  const currentLangMeta = LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];
  const partnerHrefWithLang = lang === "vi" ? profileData.partnerSwitchHref : `${profileData.partnerSwitchHref}?lang=${lang}`;

  const activeValue = useMemo(
    () => profileData.coreValues.find((v) => v.id === activeValueId) ?? profileData.coreValues[0],
    [activeValueId, profileData.coreValues],
  );

  const activeRing = useMemo(
    () => profileData.orbitalRings.find((r) => r.id === activeRingId) ?? profileData.orbitalRings[0],
    [activeRingId, profileData.orbitalRings],
  );

  const filteredRecords = useMemo(() => {
    if (trackFilter === "all") return profileData.trackRecords;
    return profileData.trackRecords.filter((r) => r.category === trackFilter);
  }, [trackFilter, profileData.trackRecords]);

  const phone1Clean = settings.phone1.replace(/[^\d+]/g, "");
  const phone2Digits = settings.phone2.replace(/[^\d]/g, "");

  return (
    <div lang={currentLangMeta.htmlLang} className="bg-white text-slate-900">
      {/* ===================================================================== */}
      {/* TRANG BÌA HỒ SƠ NĂNG LỰC (FUSION ROSATOM ARCHITECTURAL + EVN ENERGY) */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="hsnl-cover-heading"
        className={`relative overflow-hidden text-white ${isTdc ? "bg-[#0e213a] print:bg-[#0e213a]" : "bg-[#07193a] print:bg-[#07193a]"}`}
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={profileData.coverImage}
            alt={profileData.coverImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div
            className={`absolute inset-0 ${
              isTdc
                ? "bg-gradient-to-br from-[#0c1d36]/95 via-[#162f50]/90 to-[#3a250e]/85"
                : "bg-gradient-to-br from-[#061533]/95 via-[#0a2458]/88 to-[#063244]/88"
            }`}
          />
        </div>

        {/* Họa tiết vòng quỹ đạo nguyên tử (Rosatom) + Chùm tia năng lượng (EVN) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] opacity-25"
        >
          <circle
            cx="300"
            cy="300"
            r="240"
            fill="none"
            stroke={isTdc ? "#fbbf24" : "#38bdf8"}
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="300" cy="300" r="175" fill="none" stroke={isTdc ? "#fdba74" : "#93c5fd"} strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="110"
            fill="none"
            stroke={isTdc ? "#ea8223" : "#e31e24"}
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="250"
            ry="95"
            fill="none"
            stroke={isTdc ? "#f59e0b" : "#60a5fa"}
            strokeWidth="1"
            transform="rotate(-28 300 300)"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="250"
            ry="95"
            fill="none"
            stroke={isTdc ? "#38bdf8" : "#38bdf8"}
            strokeWidth="1"
            transform="rotate(32 300 300)"
          />
          <circle cx="540" cy="300" r="5" fill={isTdc ? "#fbbf24" : "#38bdf8"} />
          <circle cx="175" cy="148" r="4" fill={isTdc ? "#ea8223" : "#e31e24"} />
          <circle cx="425" cy="450" r="4" fill="#34d399" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:py-16">
          {/* Thanh chuyển đổi Liên danh KHOATOM ↔ Thành viên TDC */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 p-1 text-xs backdrop-blur">
              <span className="rounded-full bg-white px-3.5 py-1 font-black text-khoatom-navy shadow-xs">
                {t(profileData.currentTabLabel)}
              </span>
              <Link
                href={partnerHrefWithLang}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1 font-bold text-sky-100 transition hover:bg-white/15 hover:text-white"
              >
                <span>{t(profileData.partnerSwitchLabel)}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <span className="text-[11px] font-semibold text-blue-200/85">
              {lang === "vi"
                ? "Hệ sinh thái Liên danh KHOATOM – Thành viên TDC"
                : lang === "zh"
                  ? "KHOATOM – TDC 战略联合体资质门户"
                  : lang === "ru"
                    ? "Портал консорциума KHOATOM – TDC"
                    : "KHOATOM – TDC Strategic Consortium Portal"}
            </span>
          </div>

          <div className="rounded-[28px] border border-sky-200/25 bg-white/[0.03] p-6 backdrop-blur-xs sm:p-9 lg:p-11">
            {/* Thanh tiêu đề trên cùng: Nhãn HSNL + Bộ chọn 4 Ngôn ngữ (Việt · Anh · Trung · Nga) + Xuất PDF A4 */}
            <div className="mb-8 flex flex-col gap-4 border-b border-white/15 pb-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-1.5 shadow-md">
                  <Image
                    src={settings.logoUrl}
                    alt={settings.brandName}
                    width={56}
                    height={46}
                    priority
                    className="h-11 w-auto max-w-[68px] object-contain"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] text-amber-300 uppercase">
                    {t(ui.editionBadge)}
                  </p>
                  <p className="text-sm font-black tracking-wide text-white sm:text-base">{profileData.legalIdLine}</p>
                </div>
              </div>

              {/* BỘ CHỌN 4 NGÔN NGỮ CHÍNH THỨC (VIỆT · ANH · TRUNG · NGA) + NÚT IN PDF A4 */}
              <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                <div
                  role="group"
                  aria-label={t(ui.selectLangAria)}
                  className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-sky-300/35 bg-slate-950/45 p-1.5 shadow-inner backdrop-blur"
                >
                  <span className="hidden items-center gap-1 px-2 text-[11px] font-bold text-sky-200 sm:inline-flex">
                    <Globe className="h-3.5 w-3.5 text-sky-300" aria-hidden />
                    {t(ui.selectLangPrompt)}
                  </span>
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const active = lang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => handleSelectLang(opt.code)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                          active
                            ? "bg-white text-khoatom-navy shadow-md ring-2 ring-sky-300"
                            : "text-blue-100 hover:bg-white/15 hover:text-white"
                        }`}
                      >
                        <LangFlag code={opt.code} />
                        <span>{opt.nativeLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-lg transition sm:text-sm ${
                    isTdc ? "bg-[#ea8223] hover:bg-[#d96c14]" : "bg-khoatom-red hover:bg-red-700"
                  }`}
                >
                  <Printer className="h-4 w-4" aria-hidden />
                  {t(ui.printBtn)}
                </button>
              </div>
            </div>

            {/* Nội dung Trang bìa */}
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-200 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                  {t(ui.coverPill)}
                </div>

                <h1
                  id="hsnl-cover-heading"
                  className="text-3xl font-black leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
                >
                  {t(ui.coverHeadingPrefix)}{" "}
                  <span
                    className={`bg-clip-text text-transparent ${
                      isTdc
                        ? "bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-300"
                        : "bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300"
                    }`}
                  >
                    {t(ui.coverHeadingAccent)}
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/95 sm:text-base">
                  {t(ui.coverDesc)}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 print:hidden">
                  <a
                    href="#chuong-1-phap-ly"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-khoatom-navy shadow-md transition hover:bg-sky-50"
                  >
                    <FileCheck2 className="h-4 w-4 text-khoatom-blue" aria-hidden />
                    {t(ui.coverCtaLegal)}
                  </a>
                  <a
                    href="#chuong-6-du-an"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    {t(ui.coverCtaProjects)}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>

              {/* 4 Thẻ chỉ số kính mờ (Frosted Glass KPI Cards — phong cách Rosatom) */}
              <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                {profileData.heroMetrics.map((m) => (
                  <div
                    key={m.label.vi}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition hover:border-sky-300/50 hover:bg-white/15"
                  >
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black tracking-tight text-white sm:text-4xl">{m.value}</span>
                      {m.unit && (
                        <span className={`text-sm font-extrabold ${isTdc ? "text-amber-300" : "text-sky-300"}`}>
                          {m.unit}
                        </span>
                      )}
                    </div>
                    <div
                      className={`my-2 h-0.5 w-10 ${
                        isTdc
                          ? "bg-gradient-to-r from-amber-300 to-orange-400"
                          : "bg-gradient-to-r from-sky-300 to-emerald-400"
                      }`}
                    />
                    <p className="text-xs font-extrabold text-white sm:text-sm">{t(m.label)}</p>
                    <p className="mt-1 text-[11px] leading-snug text-blue-100/80">{t(m.sub)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* THANH ĐIỀU HƯỚNG NHANH 07 CHƯƠNG + CHUYỂN NHANH 4 NGÔN NGỮ (STICKY)  */}
      {/* ===================================================================== */}
      <nav
        aria-label={t(ui.selectLangAria)}
        className="sticky top-[73px] z-30 border-b border-slate-200 bg-white/95 shadow-2xs backdrop-blur print:hidden"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto">
            {CHAPTER_NAV.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-khoatom-blue hover:bg-blue-50 hover:text-khoatom-blue"
              >
                <span className="font-black text-khoatom-blue">{ch.num}</span>
                <span>{t(ch.label)}</span>
              </a>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 p-1 lg:inline-flex">
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={`sticky-${opt.code}`}
                  type="button"
                  onClick={() => handleSelectLang(opt.code)}
                  title={opt.nativeLabel}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black transition ${
                    active
                      ? "bg-khoatom-blue text-white shadow-xs"
                      : "text-slate-600 hover:bg-white hover:text-khoatom-blue"
                  }`}
                >
                  <LangFlag code={opt.code} />
                  <span>{opt.shortCode}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ===================================================================== */}
      {/* CHƯƠNG 01: THƯ NGỎ LÃNH ĐẠO & HỒ SƠ PHÁP LÝ DỰ THẦU (PHONG CÁCH EVN) */}
      {/* ===================================================================== */}
      <section id="chuong-1-phap-ly" className="scroll-mt-32 border-b border-slate-200/80 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
                <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
                {t(ui.ch1Eyebrow)}
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                {t(ui.ch1Title)}
              </h2>
            </div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-extrabold text-khoatom-blue">
              {t(ui.ch1Badge)}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Cột trái: Thư ngỏ Giám đốc */}
            <div
              className={`print-avoid-break flex flex-col justify-between rounded-3xl border border-blue-900/15 p-7 text-white shadow-xl lg:col-span-5 ${
                isTdc
                  ? "bg-gradient-to-br from-[#132948] via-[#1c3b64] to-[#2e2414]"
                  : "bg-gradient-to-br from-[#0b2355] via-[#103276] to-[#0a214a]"
              }`}
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                    {t(ui.forewordEyebrow)}
                  </span>
                  <Award className="h-5 w-5 text-sky-300" aria-hidden />
                </div>

                <p className="text-lg font-extrabold leading-snug text-sky-200">{t(ui.forewordQuote)}</p>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-blue-100/95">
                  <p>{t(ui.forewordP1)}</p>
                  <p>{t(ui.forewordP2)}</p>
                  <p>{t(ui.forewordP3)}</p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className="text-xs font-semibold text-blue-200">{t(ui.forewordSignOff)}</p>
                  <p className="mt-1 text-base font-black tracking-wide text-white">{t(ui.directorName)}</p>
                  <p className="text-xs font-bold text-amber-300">{t(ui.directorRole)}</p>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-right text-[11px]">
                  <p className="font-bold text-emerald-300">{profileData.egpBadgeTitle}</p>
                  <p className="font-mono text-white">{profileData.egpBadgeValue}</p>
                </div>
              </div>
            </div>

            {/* Cột phải: Bảng Hồ sơ Pháp lý chuẩn dự thầu */}
            <div className="print-avoid-break overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <Landmark className="h-5 w-5 text-khoatom-blue" aria-hidden />
                  <h3 className="text-base font-black text-slate-900">{t(ui.legalCardTitle)}</h3>
                </div>
                <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                  {t(ui.legalActiveBadge)}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {profileData.legalRows.map((row) => (
                      <tr key={row.label.vi} className={row.highlight ? "bg-blue-50/45" : "hover:bg-slate-50/70"}>
                        <th className="w-[38%] px-5 py-3 align-top font-bold text-slate-600">{t(row.label)}</th>
                        <td
                          className={`px-5 py-3 align-top ${
                            row.highlight ? "font-extrabold text-khoatom-navy" : "font-medium text-slate-800"
                          }`}
                        >
                          {t(row.value)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 6 Cụm Ngành nghề Đăng ký Kinh doanh */}
          <div className="mt-10 rounded-3xl border border-slate-200/90 bg-[#f6f9fd] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-khoatom-navy">{t(ui.codesHeading)}</h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">{t(ui.codesSub)}</p>
              </div>
              <span className="rounded-full bg-khoatom-blue px-3.5 py-1 text-xs font-extrabold text-white">
                {t(ui.primaryCodeBadge)}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profileData.businessClusters.map((cluster) => (
                <article
                  key={cluster.id}
                  className="print-avoid-break flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition hover:border-khoatom-blue/50 hover:shadow-md"
                >
                  <h4 className="text-sm font-black leading-snug text-khoatom-navy">{t(cluster.title)}</h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {cluster.codes.map((code) => (
                      <span
                        key={code}
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                          code.includes("*") ? "bg-khoatom-red text-white" : "bg-blue-50 text-khoatom-blue"
                        }`}
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{t(cluster.summary)}</p>
                  <ul className="mt-auto space-y-1.5 border-t border-slate-100 pt-3 text-[11.5px] font-semibold text-slate-700">
                    {cluster.highlights.map((h) => (
                      <li key={h.vi} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" aria-hidden />
                        <span>{t(h)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 02: TẦM NHÌN, SỨ MỆNH, BÁNH XE 5 GIÁ TRỊ EVN & 4 LỢI THẾ      */}
      {/* ===================================================================== */}
      <section
        id="chuong-2-van-hoa"
        className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-gradient-to-b from-slate-50/80 to-white py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 border-b border-slate-200 pb-5">
            <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
              {t(ui.ch2Eyebrow)}
            </span>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
              {t(ui.ch2Title)}
            </h2>
          </div>

          <div className="mb-12 grid gap-5 md:grid-cols-3">
            <div className="print-avoid-break rounded-2xl border border-blue-200/80 bg-white p-6 shadow-xs">
              <div className="mb-3 inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-3 py-1.5 text-xs font-black text-white">
                <Compass className="h-4 w-4" aria-hidden />
                {t(ui.visionTag)}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{t(ui.visionBody)}</p>
            </div>

            <div className="print-avoid-break rounded-2xl border border-blue-200/80 bg-white p-6 shadow-xs">
              <div
                className={`mb-3 inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-black text-white ${
                  isTdc ? "bg-[#ea8223]" : "bg-khoatom-red"
                }`}
              >
                <Target className="h-4 w-4" aria-hidden />
                {t(ui.missionTag)}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{t(ui.missionBody)}</p>
            </div>

            <div className="print-avoid-break rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-xs">
              <div className="mb-3 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-black text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                {t(ui.brandTag)}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{t(ui.brandBody)}</p>
            </div>
          </div>

          {/* BÁNH XE 5 GIÁ TRỊ CỐT LÕI TƯƠNG TÁC (CẢM HỨNG VĂN HÓA EVN) */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-black text-khoatom-navy">{t(ui.wheelTitle)}</h3>
                <p className="text-xs text-slate-500 print:hidden">{t(ui.wheelHint)}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                {t(ui.wheelBadge)}
              </span>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-12 print:hidden">
              <div className="flex flex-col items-center lg:col-span-5">
                <svg
                  viewBox="0 0 360 360"
                  className="h-72 w-72 sm:h-80 sm:w-80"
                  role="img"
                  aria-label={t(ui.wheelTitle)}
                >
                  <circle cx="180" cy="180" r="168" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 5" />
                  {profileData.coreValues.map((val, idx) => {
                    const start = idx * 72 + 2;
                    const end = (idx + 1) * 72 - 2;
                    const mid = idx * 72 + 36;
                    const isSelected = val.id === activeValue.id;
                    const labelPos = polarPoint(180, 180, 114, mid);
                    return (
                      <g
                        key={val.id}
                        role="button"
                        tabIndex={0}
                        aria-label={t(val.title)}
                        onClick={() => setActiveValueId(val.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveValueId(val.id);
                          }
                        }}
                        className="cursor-pointer transition-opacity focus:outline-none"
                      >
                        <path
                          d={describeSectorPath(180, 180, 62, isSelected ? 158 : 148, start, end)}
                          fill={val.color}
                          fillOpacity={isSelected ? 1 : 0.78}
                          stroke="#ffffff"
                          strokeWidth="3"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y - 6}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="11"
                          fontWeight="900"
                        >
                          {val.number}
                        </text>
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 10}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize={lang === "ru" ? "9.5" : "10.5"}
                          fontWeight="700"
                        >
                          {t(val.shortLabel)}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="180" cy="180" r="54" fill="#ffffff" stroke={isTdc ? "#ea8223" : "#003da5"} strokeWidth="3" />
                  <text
                    x="180"
                    y="176"
                    textAnchor="middle"
                    fill={isTdc ? "#ea8223" : "#e31e24"}
                    fontSize="14"
                    fontWeight="900"
                  >
                    {profileData.shortBrand}
                  </text>
                  <text x="180" y="193" textAnchor="middle" fill="#0c224d" fontSize="9" fontWeight="700">
                    {t(ui.wheelCenterSub)}
                  </text>
                </svg>

                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {profileData.coreValues.map((val) => (
                    <button
                      key={val.id}
                      type="button"
                      onClick={() => setActiveValueId(val.id)}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        val.id === activeValue.id
                          ? "bg-khoatom-blue text-white shadow-xs"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-khoatom-blue"
                      }`}
                    >
                      {val.number}. {t(val.shortLabel)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div className="border-l-4 border-khoatom-blue pl-4">
                  <p className="text-xs font-black tracking-wider text-khoatom-red uppercase">
                    {t(ui.valuePrefix)} {activeValue.number}
                  </p>
                  <h4 className="mt-0.5 text-xl font-black text-khoatom-navy sm:text-2xl">{t(activeValue.title)}</h4>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-600">{t(activeValue.tagline)}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-khoatom-blue text-xs font-black text-white">
                        ✦
                      </span>
                      <span className="text-xs font-black tracking-wider text-khoatom-navy uppercase">
                        {t(ui.meaningLabel)}
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {activeValue.meaning.map((m) => (
                        <li key={m.vi} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-khoatom-blue" />
                          <span>{t(m)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-red-100 bg-red-50/40 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-black text-white ${
                          isTdc ? "bg-[#ea8223]" : "bg-khoatom-red"
                        }`}
                      >
                        ✦
                      </span>
                      <span
                        className={`text-xs font-black tracking-wider uppercase ${
                          isTdc ? "text-[#b85a0b]" : "text-khoatom-red"
                        }`}
                      >
                        {t(ui.actionLabel)}
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {activeValue.actions.map((a) => (
                        <li key={a.vi} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${isTdc ? "text-[#ea8223]" : "text-khoatom-red"}`}
                            aria-hidden
                          />
                          <span>{t(a)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Bản đầy đủ 5 giá trị hiển thị khi In PDF A4 */}
            <div className="hidden grid-cols-1 gap-3 print:grid">
              {profileData.coreValues.map((val) => (
                <div key={val.id} className="print-avoid-break rounded-xl border border-slate-200 p-3.5">
                  <p className="text-sm font-black text-khoatom-navy">
                    {val.number}. {t(val.title)} — <span className="font-semibold text-slate-600">{t(val.tagline)}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-700">• {t(val.actions[0])}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="mb-5 text-lg font-black text-khoatom-navy">{t(ui.diffHeading)}</h3>
            <div className="grid gap-5 md:grid-cols-2">
              {profileData.differentiators.map((d) => (
                <article
                  key={d.code}
                  className="print-avoid-break relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-khoatom-blue/60 hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-black text-khoatom-blue/25">{d.code}</span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-khoatom-blue">
                      {t(d.badge)}
                    </span>
                  </div>
                  <h4 className="text-base font-black leading-snug text-slate-900">{t(d.title)}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(d.desc)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 03: HỆ SINH THÁI ĐA NĂNG LƯỢNG (ROSATOM ORBITAL ECOSYSTEM)    */}
      {/* ===================================================================== */}
      <section
        id="chuong-3-he-sinh-thai"
        className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-[#f3f8fd] py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="rounded-[28px] border border-sky-200/90 bg-white/85 p-6 shadow-xs sm:p-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-sky-100 pb-5">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-blue uppercase">
                  <Cpu className="h-3.5 w-3.5" aria-hidden />
                  {t(ui.ch3Eyebrow)}
                </span>
                <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                  {t(ui.ch3Title)}
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-600">{t(ui.ch3Desc)}</p>
            </div>

            <div
              className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 print:hidden"
              role="tablist"
              aria-label={t(ui.ch3Title)}
            >
              {profileData.orbitalRings.map((ring) => {
                const selected = ring.id === activeRing.id;
                return (
                  <button
                    key={ring.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveRingId(ring.id)}
                    className={`flex flex-col rounded-2xl border p-3.5 text-left transition ${
                      selected
                        ? "border-khoatom-blue bg-khoatom-navy text-white shadow-md"
                        : "border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-black ${selected ? "text-sky-300" : "text-khoatom-blue"}`}
                      >
                        {t(ui.ringPrefix)} {ring.code}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: selected ? "#38bdf8" : ring.accent }}
                      />
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-extrabold leading-snug ${selected ? "text-white" : "text-slate-900"}`}
                    >
                      {t(ring.title)}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid items-center gap-8 rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f8fbff] via-white to-[#eef6ff] p-6 sm:p-8 lg:grid-cols-12 print:hidden">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-black text-white"
                    style={{ backgroundColor: activeRing.accent }}
                  >
                    {t(ui.pillarPrefix)} {activeRing.code}
                  </span>
                  <span className="text-xs font-bold text-slate-500">{t(activeRing.subtitle)}</span>
                </div>

                <h3 className="text-2xl font-black tracking-tight text-khoatom-navy">{t(activeRing.title)}</h3>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{t(activeRing.description)}</p>

                <div className="space-y-2.5 pt-2">
                  {activeRing.capabilities.map((cap) => (
                    <div
                      key={cap.vi}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs font-semibold text-slate-800 shadow-2xs sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-khoatom-green" aria-hidden />
                      <span>{t(cap)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center lg:col-span-5">
                <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                  <div
                    aria-hidden
                    className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-sky-400/60"
                  />
                  <div aria-hidden className="absolute inset-3 rounded-full border-2 border-sky-200/90" />
                  <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-white shadow-xl sm:h-64 sm:w-64">
                    <Image
                      src={activeRing.imageUrl}
                      alt={t(activeRing.title)}
                      fill
                      sizes="(max-width: 768px) 240px, 280px"
                      className="object-cover"
                    />
                  </div>
                  <span
                    className="absolute bottom-3 rounded-full border border-white/60 px-3.5 py-1 text-xs font-black text-white shadow-lg"
                    style={{ backgroundColor: activeRing.accent }}
                  >
                    {profileData.shortBrand} • {activeRing.code}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {profileData.orbitalRings.map((ring) => (
                <div
                  key={`summary-${ring.id}`}
                  className="print-avoid-break rounded-2xl border border-slate-200/80 bg-white p-4"
                >
                  <span className="font-mono text-xs font-black" style={{ color: ring.accent }}>
                    {ring.code} · {t(ring.subtitle)}
                  </span>
                  <h4 className="mt-1 text-xs font-extrabold text-slate-900">{t(ring.title)}</h4>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{t(ring.capabilities[0])}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 04: SƠ ĐỒ TỔ CHỨC 04 KHỐI/PHÒNG BAN & NĂNG LỰC QUẢN TRỊ       */}
      {/* ===================================================================== */}
      <section id="chuong-4-to-chuc" className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
                <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
                {t(ui.ch4Eyebrow)}
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                {t(ui.ch4Title)}
              </h2>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
              {t(ui.ch4Badge)}
            </span>
          </div>

          <div className="mb-8 flex flex-col items-center">
            <div className="w-full max-w-md rounded-2xl border-2 border-khoatom-blue bg-khoatom-navy px-6 py-4 text-center text-white shadow-lg">
              <p className="text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                {t(ui.orgBoardLabel)}
              </p>
              <p className="mt-1 text-lg font-black">{t(ui.orgDirectorLine)}</p>
              <p className="mt-0.5 text-xs text-blue-200">{t(ui.orgBoardSub)}</p>
            </div>
            <div aria-hidden className="h-6 w-0.5 bg-khoatom-blue/40" />
            <div aria-hidden className="hidden h-0.5 w-3/4 bg-khoatom-blue/40 lg:block" />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {profileData.departments.map((dept) => (
              <article
                key={dept.code}
                className="print-avoid-break flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs transition hover:border-khoatom-blue hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-black text-white ${
                      isTdc ? "bg-[#162f50]" : "bg-khoatom-blue"
                    }`}
                  >
                    {dept.code}
                  </span>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-extrabold text-khoatom-blue">
                    {t(dept.sopCount)}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-black text-khoatom-navy">{t(dept.name)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{t(dept.role)}</p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3.5 text-[11.5px] text-slate-700">
                  {dept.sops.map((sop) => (
                    <li key={sop.vi} className="flex items-start gap-1.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-khoatom-blue" />
                      <span>{t(sop)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <p className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-[10.5px] font-bold text-slate-600 ring-1 ring-slate-200">
                    {dept.linkedForms}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2.5 text-khoatom-blue shadow-2xs">
                <Building2 className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-black text-khoatom-navy">{t(ui.gov1Title)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(ui.gov1Desc)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2.5 text-khoatom-red shadow-2xs">
                <HardHat className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-black text-khoatom-navy">{t(ui.gov2Title)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(ui.gov2Desc)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2.5 text-emerald-700 shadow-2xs">
                <Layers className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-black text-khoatom-navy">{t(ui.gov3Title)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(ui.gov3Desc)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 05: NĂNG LỰC THIẾT BỊ THI CÔNG / ĐO KIỂM & AN TOÀN HSE        */}
      {/* ===================================================================== */}
      <section
        id="chuong-5-thiet-bi-hse"
        className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-slate-50/70 py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 border-b border-slate-200 pb-5">
            <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
              {t(ui.ch5Eyebrow)}
            </span>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
              {t(ui.ch5Title)}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {profileData.equipmentGroups.map((grp) => (
              <div
                key={grp.id}
                className="print-avoid-break overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="flex items-center gap-2.5 border-b border-slate-200 bg-khoatom-navy px-5 py-4 text-white">
                  <Wrench className="h-4 w-4 text-sky-300" aria-hidden />
                  <h3 className="text-sm font-black sm:text-base">{t(grp.category)}</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {grp.items.map((item) => (
                    <div key={item.name.vi} className="p-5">
                      <p className="text-sm font-extrabold text-slate-900">{t(item.name)}</p>
                      <p className="mt-1 text-xs font-semibold text-khoatom-blue">{t(item.spec)}</p>
                      <p className="mt-1 text-xs text-slate-600">{t(item.purpose)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profileData.hseCommitments.map((hse) => (
              <div
                key={hse.code}
                className="print-avoid-break rounded-2xl border border-red-200/70 bg-white p-5 shadow-2xs"
              >
                <span className="inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2.5 py-1 font-mono text-xs font-black text-khoatom-red">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                  {hse.code}
                </span>
                <h4 className="mt-3 text-sm font-black text-slate-900">{t(hse.title)}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{t(hse.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 06: HỒ SƠ KINH NGHIỆM & DỰ ÁN HỢP ĐỒNG TIÊU BIỂU              */}
      {/* ===================================================================== */}
      <section id="chuong-6-du-an" className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
                <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
                {t(ui.ch6Eyebrow)}
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                {t(ui.ch6Title)}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 print:hidden" role="tablist" aria-label={t(ui.ch6Title)}>
              {TRACK_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={trackFilter === f.key}
                  onClick={() => setTrackFilter(f.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    trackFilter === f.key
                      ? "bg-khoatom-blue text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue"
                  }`}
                >
                  {t(f.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecords.map((rec) => (
              <article
                key={rec.id}
                className="print-avoid-break group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-khoatom-blue/60 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={rec.imageUrl}
                    alt={t(rec.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-black text-white backdrop-blur ${
                      isTdc ? "bg-[#ea8223]/95" : "bg-khoatom-blue/95"
                    }`}
                  >
                    {t(rec.scale)}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold text-sky-200 backdrop-blur">
                    {rec.year}
                  </span>
                  <p className="absolute right-3 bottom-2.5 left-3 flex items-center gap-1 text-[11px] font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden />
                    <span className="truncate">{t(rec.location)}</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-bold tracking-wide text-khoatom-blue uppercase">{t(rec.clientSector)}</p>
                  <h3 className="mt-1 text-base font-black leading-snug text-slate-900">{t(rec.title)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{t(rec.scope)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
              <h3 className="text-sm font-black text-khoatom-navy sm:text-base">{t(ui.tableTitle)}</h3>
              <Link
                href="/ap-mai#video-thuc-te"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-khoatom-blue hover:underline print:hidden"
              >
                {t(ui.tableVideoLink)}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-khoatom-navy text-[11px] text-white uppercase">
                  <tr>
                    <th className="px-4 py-3">{t(ui.colNo)}</th>
                    <th className="px-4 py-3">{t(ui.colProject)}</th>
                    <th className="px-4 py-3">{t(ui.colClient)}</th>
                    <th className="px-4 py-3">{t(ui.colScale)}</th>
                    <th className="px-4 py-3">{t(ui.colLocation)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {profileData.trackRecords.map((rec, i) => (
                    <tr key={`row-${rec.id}`} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono font-bold text-slate-500">0{i + 1}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{t(rec.title)}</td>
                      <td className="px-4 py-3 text-slate-600">{t(rec.clientSector)}</td>
                      <td className="px-4 py-3 font-extrabold whitespace-nowrap text-khoatom-blue">{t(rec.scale)}</td>
                      <td className="px-4 py-3 text-slate-600">{t(rec.location)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 07: TRANG KẾT & ĐẦU MỐI LIÊN HỆ MỜI THẦU (BACK COVER)         */}
      {/* ===================================================================== */}
      <section
        id="chuong-7-lien-he"
        className={`print-avoid-break scroll-mt-32 py-14 text-white lg:py-16 ${
          isTdc
            ? "bg-gradient-to-br from-[#0e213a] via-[#162f50] to-[#3c240c]"
            : "bg-gradient-to-br from-[#07193a] via-[#0c275f] to-[#083344]"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="rounded-[28px] border border-sky-200/25 bg-white/[0.04] p-7 backdrop-blur-xs sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/15 px-3.5 py-1 text-xs font-extrabold tracking-wider text-sky-200 uppercase">
                  <Zap className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                  {t(ui.backBadge)}
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {settings.companyName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/90">{t(ui.backDesc)}</p>

                <div className="mt-6 grid gap-3 text-xs sm:grid-cols-2 sm:text-sm">
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[11px] font-bold text-amber-300 uppercase">{t(ui.backLegalLabel)}</p>
                    <p className="mt-1 font-bold text-white">{profileData.legalIdLine}</p>
                    <p className="mt-0.5 text-xs text-blue-200">{profileData.bankShortLine}</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[11px] font-bold text-amber-300 uppercase">{t(ui.backHqLabel)}</p>
                    <p className="mt-1 font-bold text-white">{t(ui.backHqValue)}</p>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      Google Maps • {settings.website}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur lg:col-span-5">
                <p className="text-xs font-extrabold tracking-wider text-sky-200 uppercase">
                  {t(ui.backDeskLabel)}
                </p>
                <a
                  href={`tel:${phone1Clean}`}
                  className="flex items-center justify-between rounded-xl bg-khoatom-green px-4 py-3 text-sm font-black text-white shadow-md transition hover:bg-green-700"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" aria-hidden />
                    Hotline: {settings.phone1}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={`https://zalo.me/${phone2Digits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-[#0068FF] px-4 py-3 text-sm font-black text-white shadow-md transition hover:bg-blue-600"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t(ui.zaloLabel)}: {settings.phone2}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={`mailto:${settings.email}?subject=${encodeURIComponent(`Tender / Project Inquiry — ${profileData.shortBrand}`)}`}
                  className="flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-amber-300" aria-hidden />
                    <span className="truncate">{settings.email}</span>
                  </span>
                </a>

                <div className="grid grid-cols-2 gap-2.5 pt-2 print:hidden">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2.5 text-xs font-black text-khoatom-navy transition hover:bg-sky-50"
                  >
                    <Printer className="h-3.5 w-3.5 text-khoatom-red" aria-hidden />
                    {t(ui.printBtnShort)}
                  </button>
                  <Link
                    href={isTdc ? partnerHrefWithLang : "/bao-gia#uoc-tinh-nhanh"}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    {isTdc ? (
                      <FileCheck2 className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                    ) : (
                      <Calculator className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                    )}
                    {t(ui.backEstimatorBtn)}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
