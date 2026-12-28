"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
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
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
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
import { ProfileFlipbook } from "@/components/ProfileFlipbook";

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

const TDC_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Duong+702+Thon+Khanh+Hoi+Tri+Hai+Ninh+Hai+Ninh+Thuan";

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
    label: { vi: "Máy móc & HSE", en: "Machinery & HSE", zh: "机械与HSE", ru: "Техника и HSE" },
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
  const [viewMode, setViewMode] = useState<"flipbook" | "scroll">("flipbook");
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

  // Bảng màu thương hiệu đầy đủ: Cam chủ đạo TDC (theo PROFILE TDC HOAN CHINH2.ai) vs Xanh Navy/Đỏ EVN-Rosatom KHOATOM
  const th = isTdc
    ? {
        coverBg: "bg-[#241206] print:bg-[#241206]",
        coverOverlay: "bg-gradient-to-r from-[#241206]/78 via-[#5c2308]/32 to-transparent",
        coverFrame: "border-orange-300/30 bg-white/[0.04]",
        langGroupBox: "border-orange-300/40 bg-stone-950/50",
        langPrompt: "text-orange-200",
        langGlobe: "text-orange-300",
        langBtnActive: "bg-white text-[#9a3412] shadow-md ring-2 ring-orange-300",
        langBtnIdle: "text-orange-100 hover:bg-white/15 hover:text-white",
        printBtn: "bg-[#ea580c] hover:bg-[#c2410c]",
        coverPill: "border-orange-300/45 bg-orange-500/20 text-orange-100",
        coverPillIcon: "text-amber-300",
        coverAccentText: "bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200",
        coverDescText: "text-orange-50/95",
        coverPrimaryBtn: "bg-white text-[#9a3412] hover:bg-orange-50",
        coverPrimaryIcon: "text-[#ea580c]",
        kpiCardHover: "hover:border-orange-300/60 hover:bg-white/15",
        kpiUnit: "text-amber-300",
        kpiBar: "bg-gradient-to-r from-amber-300 to-orange-400",
        kpiSub: "text-orange-100/85",
        navPill: "border-orange-200/70 bg-orange-50/50 text-slate-700 hover:border-[#ea580c] hover:bg-orange-50 hover:text-[#c2410c]",
        navNum: "text-[#ea580c]",
        stickyLangActive: "bg-[#ea580c] text-white shadow-xs",
        stickyLangIdle: "text-slate-600 hover:bg-white hover:text-[#c2410c]",
        eyebrow: "text-[#ea580c]",
        eyebrowDot: "bg-[#ea580c]",
        heading: "text-[#2c1507]",
        chBadge: "border-orange-200 bg-orange-50 text-[#c2410c]",
        forewordCard: "border-orange-900/20 bg-gradient-to-br from-[#7c2d12] via-[#b8420c] to-[#ea580c]",
        forewordQuote: "text-amber-200",
        forewordBody: "text-orange-50/95",
        forewordIcon: "text-amber-300",
        forewordSign: "text-orange-100",
        legalHeaderBg: "bg-orange-50/70",
        legalIcon: "text-[#ea580c]",
        legalBadge: "bg-orange-100 text-[#9a3412]",
        legalRowHighlight: "bg-orange-50/60",
        legalValueHighlight: "font-extrabold text-[#9a3412]",
        clusterPanel: "border-orange-200/90 bg-[#fff7ed]",
        primaryBadge: "bg-[#ea580c] text-white",
        clusterCardHover: "hover:border-orange-400/70 hover:shadow-md",
        codeStar: "bg-[#c2410c] text-white",
        codeNormal: "bg-orange-50 text-[#c2410c]",
        checkIcon: "text-[#ea580c]",
        visionCardBorder: "border-orange-200/80",
        visionTag: "bg-[#ea580c]",
        missionTag: "bg-[#c2410c]",
        brandTag: "bg-[#292524]",
        wheelCenterStroke: "#ea580c",
        wheelCenterFill: "#ea580c",
        wheelBtnActive: "bg-[#ea580c] text-white shadow-xs",
        wheelBtnIdle: "border border-slate-200 bg-slate-50 text-slate-600 hover:border-[#ea580c]",
        valueBorderLeft: "border-[#ea580c]",
        meaningBox: "border-orange-100 bg-orange-50/45",
        meaningBadge: "bg-[#ea580c]",
        meaningDot: "bg-[#ea580c]",
        actionBox: "border-amber-200/80 bg-amber-50/45",
        actionBadge: "bg-[#c2410c]",
        actionTitle: "text-[#9a3412]",
        actionCheck: "text-[#c2410c]",
        diffCardHover: "hover:border-orange-400/70 hover:shadow-md",
        diffCode: "text-[#ea580c]/30",
        diffBadge: "bg-orange-50 text-[#c2410c]",
        ch3SectionBg: "bg-[#fff7ed]",
        ch3OuterBox: "border-orange-200/90 bg-white/95",
        ch3HeaderBorder: "border-orange-100",
        ch3Eyebrow: "text-[#ea580c]",
        ringTabActive: "border-[#c2410c] bg-[#9a3412] text-white shadow-md",
        ringTabIdle: "border-orange-200/70 bg-white text-slate-700 hover:border-orange-400 hover:bg-orange-50/60",
        ringCodeActive: "text-amber-300",
        ringCodeIdle: "text-[#ea580c]",
        ringDotActive: "#fbbf24",
        ringShowcaseBox: "border-orange-100 bg-gradient-to-br from-[#fffaf5] via-white to-[#ffedd5]",
        orbitOuter: "border-orange-400/65",
        orbitInner: "border-orange-200/90",
        ch4Badge: "border-orange-200 bg-orange-50 text-[#9a3412]",
        orgBoard: "border-[#ea580c] bg-gradient-to-r from-[#7c2d12] via-[#9a3412] to-[#c2410c]",
        orgBoardSub: "text-orange-100",
        orgLine: "bg-orange-400/55",
        deptCardHover: "hover:border-[#ea580c] hover:bg-white hover:shadow-md",
        deptCode: "bg-[#ea580c]",
        deptCount: "bg-orange-100 text-[#c2410c]",
        deptDot: "bg-[#ea580c]",
        govStrip: "border-orange-200/80 bg-orange-50/60",
        govIcon1: "text-[#ea580c]",
        govIcon2: "text-[#c2410c]",
        govIcon3: "text-[#d97706]",
        equipHeader: "bg-gradient-to-r from-[#7c2d12] to-[#ea580c]",
        equipIcon: "text-amber-200",
        equipSpec: "text-[#c2410c]",
        hseCardBorder: "border-orange-200/80",
        hseBadge: "bg-orange-50 text-[#c2410c]",
        filterActive: "bg-[#ea580c] text-white shadow-xs",
        filterIdle: "border border-slate-200 bg-white text-slate-600 hover:border-[#ea580c] hover:text-[#c2410c]",
        trackCardHover: "hover:-translate-y-0.5 hover:border-orange-400/80 hover:shadow-lg",
        trackScalePill: "bg-[#ea580c]/95",
        trackYearPill: "text-amber-200",
        trackPinIcon: "text-amber-400",
        trackClient: "text-[#c2410c]",
        tableLink: "text-[#c2410c]",
        tableHead: "bg-gradient-to-r from-[#7c2d12] to-[#c2410c]",
        tableScale: "text-[#c2410c]",
        backCoverBg: "bg-gradient-to-br from-[#241206] via-[#7c2d12] to-[#c2410c]",
        backFrame: "border-orange-300/30 bg-white/[0.05]",
        backBadge: "border-orange-300/45 bg-orange-500/20 text-orange-100",
        backDesc: "text-orange-50/90",
        backSub: "text-orange-100/90",
        backLink: "text-amber-300",
        backDesk: "text-amber-200",
        backHotline: "bg-[#ea580c] hover:bg-[#c2410c]",
        backPrintBtn: "bg-white text-[#9a3412] hover:bg-orange-50",
        backPrintIcon: "text-[#ea580c]",
      }
    : {
        coverBg: "bg-[#07193a] print:bg-[#07193a]",
        coverOverlay: "bg-gradient-to-r from-[#061533]/78 via-[#0a2458]/32 to-transparent",
        coverFrame: "border-sky-200/25 bg-white/[0.03]",
        langGroupBox: "border-sky-300/35 bg-slate-950/45",
        langPrompt: "text-sky-200",
        langGlobe: "text-sky-300",
        langBtnActive: "bg-white text-khoatom-navy shadow-md ring-2 ring-sky-300",
        langBtnIdle: "text-blue-100 hover:bg-white/15 hover:text-white",
        printBtn: "bg-khoatom-red hover:bg-red-700",
        coverPill: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
        coverPillIcon: "text-emerald-300",
        coverAccentText: "bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300",
        coverDescText: "text-blue-100/95",
        coverPrimaryBtn: "bg-white text-khoatom-navy hover:bg-sky-50",
        coverPrimaryIcon: "text-khoatom-blue",
        kpiCardHover: "hover:border-sky-300/50 hover:bg-white/15",
        kpiUnit: "text-sky-300",
        kpiBar: "bg-gradient-to-r from-sky-300 to-emerald-400",
        kpiSub: "text-blue-100/80",
        navPill: "border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-blue hover:bg-blue-50 hover:text-khoatom-blue",
        navNum: "text-khoatom-blue",
        stickyLangActive: "bg-khoatom-blue text-white shadow-xs",
        stickyLangIdle: "text-slate-600 hover:bg-white hover:text-khoatom-blue",
        eyebrow: "text-khoatom-red",
        eyebrowDot: "bg-khoatom-red",
        heading: "text-khoatom-navy",
        chBadge: "border-blue-200 bg-blue-50 text-khoatom-blue",
        forewordCard: "border-blue-900/15 bg-gradient-to-br from-[#0b2355] via-[#103276] to-[#0a214a]",
        forewordQuote: "text-sky-200",
        forewordBody: "text-blue-100/95",
        forewordIcon: "text-sky-300",
        forewordSign: "text-blue-200",
        legalHeaderBg: "bg-slate-50",
        legalIcon: "text-khoatom-blue",
        legalBadge: "bg-emerald-50 text-emerald-800",
        legalRowHighlight: "bg-blue-50/45",
        legalValueHighlight: "font-extrabold text-khoatom-navy",
        clusterPanel: "border-slate-200/90 bg-[#f6f9fd]",
        primaryBadge: "bg-khoatom-blue text-white",
        clusterCardHover: "hover:border-khoatom-blue/50 hover:shadow-md",
        codeStar: "bg-khoatom-red text-white",
        codeNormal: "bg-blue-50 text-khoatom-blue",
        checkIcon: "text-khoatom-green",
        visionCardBorder: "border-blue-200/80",
        visionTag: "bg-khoatom-blue",
        missionTag: "bg-khoatom-red",
        brandTag: "bg-emerald-700",
        wheelCenterStroke: "#003da5",
        wheelCenterFill: "#e31e24",
        wheelBtnActive: "bg-khoatom-blue text-white shadow-xs",
        wheelBtnIdle: "border border-slate-200 bg-slate-50 text-slate-600 hover:border-khoatom-blue",
        valueBorderLeft: "border-khoatom-blue",
        meaningBox: "border-blue-100 bg-blue-50/40",
        meaningBadge: "bg-khoatom-blue",
        meaningDot: "bg-khoatom-blue",
        actionBox: "border-red-100 bg-red-50/40",
        actionBadge: "bg-khoatom-red",
        actionTitle: "text-khoatom-red",
        actionCheck: "text-khoatom-red",
        diffCardHover: "hover:border-khoatom-blue/60 hover:shadow-md",
        diffCode: "text-khoatom-blue/25",
        diffBadge: "bg-blue-50 text-khoatom-blue",
        ch3SectionBg: "bg-[#f3f8fd]",
        ch3OuterBox: "border-sky-200/90 bg-white/85",
        ch3HeaderBorder: "border-sky-100",
        ch3Eyebrow: "text-khoatom-blue",
        ringTabActive: "border-khoatom-blue bg-khoatom-navy text-white shadow-md",
        ringTabIdle: "border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50/50",
        ringCodeActive: "text-sky-300",
        ringCodeIdle: "text-khoatom-blue",
        ringDotActive: "#38bdf8",
        ringShowcaseBox: "border-sky-100 bg-gradient-to-br from-[#f8fbff] via-white to-[#eef6ff]",
        orbitOuter: "border-sky-400/60",
        orbitInner: "border-sky-200/90",
        ch4Badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
        orgBoard: "border-khoatom-blue bg-khoatom-navy",
        orgBoardSub: "text-blue-200",
        orgLine: "bg-khoatom-blue/40",
        deptCardHover: "hover:border-khoatom-blue hover:bg-white hover:shadow-md",
        deptCode: "bg-khoatom-blue",
        deptCount: "bg-blue-100 text-khoatom-blue",
        deptDot: "bg-khoatom-blue",
        govStrip: "border-blue-100 bg-blue-50/50",
        govIcon1: "text-khoatom-blue",
        govIcon2: "text-khoatom-red",
        govIcon3: "text-emerald-700",
        equipHeader: "bg-khoatom-navy",
        equipIcon: "text-sky-300",
        equipSpec: "text-khoatom-blue",
        hseCardBorder: "border-red-200/70",
        hseBadge: "bg-red-50 text-khoatom-red",
        filterActive: "bg-khoatom-blue text-white shadow-xs",
        filterIdle: "border border-slate-200 bg-white text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue",
        trackCardHover: "hover:-translate-y-0.5 hover:border-khoatom-blue/60 hover:shadow-lg",
        trackScalePill: "bg-khoatom-blue/95",
        trackYearPill: "text-sky-200",
        trackPinIcon: "text-emerald-400",
        trackClient: "text-khoatom-blue",
        tableLink: "text-khoatom-blue",
        tableHead: "bg-khoatom-navy",
        tableScale: "text-khoatom-blue",
        backCoverBg: "bg-gradient-to-br from-[#07193a] via-[#0c275f] to-[#083344]",
        backFrame: "border-sky-200/25 bg-white/[0.04]",
        backBadge: "border-sky-300/35 bg-sky-400/15 text-sky-200",
        backDesc: "text-blue-100/90",
        backSub: "text-blue-200",
        backLink: "text-sky-300",
        backDesk: "text-sky-200",
        backHotline: "bg-khoatom-green hover:bg-green-700",
        backPrintBtn: "bg-white text-khoatom-navy hover:bg-sky-50",
        backPrintIcon: "text-khoatom-red",
      };

  return (
    <div lang={currentLangMeta.htmlLang} className="bg-white text-slate-900">
      {/* ===================================================================== */}
      {/* TRANG BÌA HỒ SƠ NĂNG LỰC                                              */}
      {/* ===================================================================== */}
      <section aria-labelledby="hsnl-cover-heading" className={`relative overflow-hidden text-white ${th.coverBg}`}>
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={profileData.coverImage}
            alt={profileData.coverImageAlt}
            fill
            priority
            sizes="100vw"
            className="animate-pecc2-kenburns object-cover opacity-100"
          />
          <div className={`absolute inset-0 ${th.coverOverlay}`} />
        </div>

        {/* Họa tiết hình học đặc trưng: Dải chéo Cam kiến trúc (TDC) hoặc Vòng quỹ đạo năng lượng (KHOATOM) */}
        {isTdc ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 800 600"
            className="pointer-events-none absolute -top-10 right-0 h-full w-[640px] opacity-25"
          >
            <polygon points="340,0 520,0 300,600 120,600" fill="#f97316" fillOpacity="0.32" />
            <polygon points="560,0 650,0 430,600 340,600" fill="#fbbf24" fillOpacity="0.22" />
            <line x1="290" y1="0" x2="70" y2="600" stroke="#fdba74" strokeWidth="2" strokeDasharray="8 8" />
            <circle cx="580" cy="180" r="145" fill="none" stroke="#fb923c" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="580" cy="180" r="95" fill="none" stroke="#fde68a" strokeWidth="1.2" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] opacity-25"
          >
            <circle cx="300" cy="300" r="240" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="300" cy="300" r="175" fill="none" stroke="#93c5fd" strokeWidth="1" />
            <circle cx="300" cy="300" r="110" fill="none" stroke="#e31e24" strokeWidth="1.2" strokeOpacity="0.65" />
            <ellipse
              cx="300"
              cy="300"
              rx="250"
              ry="95"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="1"
              transform="rotate(-28 300 300)"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="250"
              ry="95"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1"
              transform="rotate(32 300 300)"
            />
            <circle cx="540" cy="300" r="5" fill="#38bdf8" />
            <circle cx="175" cy="148" r="4" fill="#e31e24" />
            <circle cx="425" cy="450" r="4" fill="#34d399" />
          </svg>
        )}

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:py-16">
          {/* Thanh chuyển đổi Liên danh — chỉ hiển thị khi không yêu cầu ẩn */}
          {!profileData.hideConsortiumBar && (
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
          )}

          <div className={`rounded-[28px] border p-6 backdrop-blur-xs sm:p-9 lg:p-11 ${th.coverFrame}`}>
            {/* Thanh tiêu đề trên cùng: Nhãn HSNL + Bộ chọn 4 Ngôn ngữ + Xuất PDF A4 */}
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
                  className={`inline-flex flex-wrap items-center gap-1 rounded-2xl border p-1.5 shadow-inner backdrop-blur ${th.langGroupBox}`}
                >
                  <span className={`hidden items-center gap-1 px-2 text-[11px] font-bold sm:inline-flex ${th.langPrompt}`}>
                    <Globe className={`h-3.5 w-3.5 ${th.langGlobe}`} aria-hidden />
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
                          active ? th.langBtnActive : th.langBtnIdle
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
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-lg transition sm:text-sm ${th.printBtn}`}
                >
                  <Printer className="h-4 w-4" aria-hidden />
                  {t(ui.printBtn)}
                </button>
              </div>
            </div>

            {/* Nội dung Trang bìa */}
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div
                  className={`mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold tracking-wider uppercase ${th.coverPill}`}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${th.coverPillIcon}`} aria-hidden />
                  {t(ui.coverPill)}
                </div>

                <h1
                  id="hsnl-cover-heading"
                  className="text-3xl font-black leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
                >
                  {t(ui.coverHeadingPrefix)}{" "}
                  <span className={`bg-clip-text text-transparent ${th.coverAccentText}`}>
                    {t(ui.coverHeadingAccent)}
                  </span>
                </h1>

                <p className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${th.coverDescText}`}>
                  {t(ui.coverDesc)}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 print:hidden">
                  <a
                    href="#chuong-1-phap-ly"
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold shadow-md transition ${th.coverPrimaryBtn}`}
                  >
                    <FileCheck2 className={`h-4 w-4 ${th.coverPrimaryIcon}`} aria-hidden />
                    {t(ui.coverCtaLegal)}
                  </a>
                  <a
                    href="#chuong-5-thiet-bi-hse"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    {isTdc ? (
                      <>
                        <Truck className="h-4 w-4 text-amber-300" aria-hidden />
                        {t(CHAPTER_NAV[4].label)}
                      </>
                    ) : (
                      <>
                        {t(ui.coverCtaProjects)}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </>
                    )}
                  </a>
                  {isTdc && (
                    <a
                      href="#chuong-6-du-an"
                      className="inline-flex items-center gap-2 rounded-xl border border-orange-300/35 bg-orange-500/20 px-5 py-3 text-sm font-bold text-orange-50 backdrop-blur transition hover:bg-orange-500/35"
                    >
                      {t(ui.coverCtaProjects)}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              {/* 4 Thẻ chỉ số kính mờ (Frosted Glass KPI Cards) */}
              <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                {profileData.heroMetrics.map((m) => (
                  <div
                    key={m.label.vi}
                    className={`rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition ${th.kpiCardHover}`}
                  >
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black tracking-tight text-white sm:text-4xl">{m.value}</span>
                      {m.unit && <span className={`text-sm font-extrabold ${th.kpiUnit}`}>{m.unit}</span>}
                    </div>
                    <div className={`my-2 h-0.5 w-10 ${th.kpiBar}`} />
                    <p className="text-xs font-extrabold text-white sm:text-sm">{t(m.label)}</p>
                    <p className={`mt-1 text-[11px] leading-snug ${th.kpiSub}`}>{t(m.sub)}</p>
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
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5">
          {/* Nút chuyển đổi Sách lật 3D (20 trang) <-> Cuộn dọc / In PDF */}
          <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 p-1">
            <button
              type="button"
              onClick={() => setViewMode("flipbook")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                viewMode === "flipbook"
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "text-slate-700 hover:bg-white hover:text-khoatom-blue"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden />
              <span>{lang === "vi" ? "Sách lật 3D (20 trang)" : "3D Flipbook (20p)"}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("scroll")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                viewMode === "scroll"
                  ? "bg-khoatom-navy text-white shadow-xs"
                  : "text-slate-700 hover:bg-white hover:text-khoatom-blue"
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" aria-hidden />
              <span>{lang === "vi" ? "Cuộn dọc / In PDF" : "Scroll / Print PDF"}</span>
            </button>
          </div>

          {viewMode === "scroll" && (
            <div className="flex items-center gap-2 overflow-x-auto">
              {CHAPTER_NAV.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${th.navPill}`}
                >
                  <span className={`font-black ${th.navNum}`}>{ch.num}</span>
                  <span>{t(ch.label)}</span>
                </a>
              ))}
            </div>
          )}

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
                    active ? th.stickyLangActive : th.stickyLangIdle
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

      {viewMode === "flipbook" && (
        <ProfileFlipbook bundle={profileData} settings={settings} lang={lang} />
      )}

      <div className={viewMode === "flipbook" ? "hidden print:block" : ""}>

      {/* ===================================================================== */}
      {/* CHƯƠNG 01: THƯ NGỎ LÃNH ĐẠO & HỒ SƠ PHÁP LÝ DỰ THẦU                   */}
      {/* ===================================================================== */}
      <section id="chuong-1-phap-ly" className="scroll-mt-32 border-b border-slate-200/80 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className={`inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] uppercase ${th.eyebrow}`}>
                <span className={`inline-block h-2 w-2 rounded-full ${th.eyebrowDot}`} />
                {t(ui.ch1Eyebrow)}
              </span>
              <h2 className={`mt-1.5 text-2xl font-black tracking-tight sm:text-3xl ${th.heading}`}>
                {t(ui.ch1Title)}
              </h2>
            </div>
            <span className={`rounded-full border px-3.5 py-1.5 text-xs font-extrabold ${th.chBadge}`}>
              {t(ui.ch1Badge)}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Cột trái: Thư ngỏ Giám đốc */}
            <div
              className={`print-avoid-break flex flex-col justify-between rounded-3xl border p-7 text-white shadow-xl lg:col-span-5 ${th.forewordCard}`}
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                    {t(ui.forewordEyebrow)}
                  </span>
                  <Award className={`h-5 w-5 ${th.forewordIcon}`} aria-hidden />
                </div>

                <p className={`text-lg font-extrabold leading-snug ${th.forewordQuote}`}>{t(ui.forewordQuote)}</p>

                <div className={`mt-4 space-y-3.5 text-sm leading-relaxed ${th.forewordBody}`}>
                  <p>{t(ui.forewordP1)}</p>
                  <p>{t(ui.forewordP2)}</p>
                  <p>{t(ui.forewordP3)}</p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className={`text-xs font-semibold ${th.forewordSign}`}>{t(ui.forewordSignOff)}</p>
                  <p className="mt-1 text-base font-black tracking-wide text-white">{t(ui.directorName)}</p>
                  <p className="text-xs font-bold text-amber-300">{t(ui.directorRole)}</p>
                </div>
                <div className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-right text-[11px]">
                  <p className="font-bold text-amber-200">{profileData.egpBadgeTitle}</p>
                  <p className="font-mono text-white">{profileData.egpBadgeValue}</p>
                </div>
              </div>
            </div>

            {/* Cột phải: Bảng Hồ sơ Pháp lý chuẩn dự thầu */}
            <div className="print-avoid-break overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
              <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4 ${th.legalHeaderBg}`}>
                <div className="flex items-center gap-2.5">
                  <Landmark className={`h-5 w-5 ${th.legalIcon}`} aria-hidden />
                  <h3 className="text-base font-black text-slate-900">{t(ui.legalCardTitle)}</h3>
                </div>
                <span className={`rounded-md px-2.5 py-1 text-[11px] font-extrabold ${th.legalBadge}`}>
                  {t(ui.legalActiveBadge)}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {profileData.legalRows.map((row) => (
                      <tr key={row.label.vi} className={row.highlight ? th.legalRowHighlight : "hover:bg-slate-50/70"}>
                        <th className="w-[38%] px-5 py-3 align-top font-bold text-slate-600">{t(row.label)}</th>
                        <td
                          className={`px-5 py-3 align-top ${
                            row.highlight ? th.legalValueHighlight : "font-medium text-slate-800"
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
          <div className={`mt-10 rounded-3xl border p-6 sm:p-8 ${th.clusterPanel}`}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className={`text-lg font-black ${th.heading}`}>{t(ui.codesHeading)}</h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">{t(ui.codesSub)}</p>
              </div>
              <span className={`rounded-full px-3.5 py-1 text-xs font-extrabold ${th.primaryBadge}`}>
                {t(ui.primaryCodeBadge)}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profileData.businessClusters.map((cluster) => (
                <article
                  key={cluster.id}
                  className={`print-avoid-break flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition ${th.clusterCardHover}`}
                >
                  <h4 className={`text-sm font-black leading-snug ${th.heading}`}>{t(cluster.title)}</h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {cluster.codes.map((code) => (
                      <span
                        key={code}
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                          code.includes("*") ? th.codeStar : th.codeNormal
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
                        <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${th.checkIcon}`} aria-hidden />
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
      {/* CHƯƠNG 02: TẦM NHÌN, SỨ MỆNH, BÁNH XE 5 GIÁ TRỊ & 4 LỢI THẾ          */}
      {/* ===================================================================== */}
      <section
        id="chuong-2-van-hoa"
        className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-gradient-to-b from-slate-50/80 to-white py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 border-b border-slate-200 pb-5">
            <span className={`inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] uppercase ${th.eyebrow}`}>
              <span className={`inline-block h-2 w-2 rounded-full ${th.eyebrowDot}`} />
              {t(ui.ch2Eyebrow)}
            </span>
            <h2 className={`mt-1.5 text-2xl font-black tracking-tight sm:text-3xl ${th.heading}`}>
              {t(ui.ch2Title)}
            </h2>
          </div>

          <div className="mb-12 grid gap-5 md:grid-cols-3">
            <div className={`print-avoid-break rounded-2xl border bg-white p-6 shadow-xs ${th.visionCardBorder}`}>
              <div className={`mb-3 inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-black text-white ${th.visionTag}`}>
                <Compass className="h-4 w-4" aria-hidden />
                {t(ui.visionTag)}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{t(ui.visionBody)}</p>
            </div>

            <div className={`print-avoid-break rounded-2xl border bg-white p-6 shadow-xs ${th.visionCardBorder}`}>
              <div className={`mb-3 inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-black text-white ${th.missionTag}`}>
                <Target className="h-4 w-4" aria-hidden />
                {t(ui.missionTag)}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{t(ui.missionBody)}</p>
            </div>

            <div className={`print-avoid-break rounded-2xl border bg-white p-6 shadow-xs ${th.visionCardBorder}`}>
              <div className={`mb-3 inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-black text-white ${th.brandTag}`}>
                <ShieldCheck className="h-4 w-4" aria-hidden />
                {t(ui.brandTag)}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{t(ui.brandBody)}</p>
            </div>
          </div>

          {/* BÁNH XE 5 GIÁ TRỊ CỐT LÕI TƯƠNG TÁC */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className={`text-lg font-black ${th.heading}`}>{t(ui.wheelTitle)}</h3>
                <p className="text-xs text-slate-500 print:hidden">{t(ui.wheelHint)}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${isTdc ? "bg-orange-50 text-[#c2410c]" : "bg-slate-100 text-slate-600"}`}>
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
                  <circle cx="180" cy="180" r="168" fill="none" stroke={isTdc ? "#fdba74" : "#cbd5e1"} strokeWidth="1.5" strokeDasharray="5 5" />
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
                  <circle cx="180" cy="180" r="54" fill="#ffffff" stroke={th.wheelCenterStroke} strokeWidth="3" />
                  <text
                    x="180"
                    y="176"
                    textAnchor="middle"
                    fill={th.wheelCenterFill}
                    fontSize="14"
                    fontWeight="900"
                  >
                    {profileData.shortBrand}
                  </text>
                  <text x="180" y="193" textAnchor="middle" fill={isTdc ? "#431407" : "#0c224d"} fontSize="9" fontWeight="700">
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
                        val.id === activeValue.id ? th.wheelBtnActive : th.wheelBtnIdle
                      }`}
                    >
                      {val.number}. {t(val.shortLabel)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div className={`border-l-4 pl-4 ${th.valueBorderLeft}`}>
                  <p className={`text-xs font-black tracking-wider uppercase ${th.eyebrow}`}>
                    {t(ui.valuePrefix)} {activeValue.number}
                  </p>
                  <h4 className={`mt-0.5 text-xl font-black sm:text-2xl ${th.heading}`}>{t(activeValue.title)}</h4>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-600">{t(activeValue.tagline)}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={`rounded-2xl border p-4 ${th.meaningBox}`}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-black text-white ${th.meaningBadge}`}>
                        ✦
                      </span>
                      <span className={`text-xs font-black tracking-wider uppercase ${th.heading}`}>
                        {t(ui.meaningLabel)}
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {activeValue.meaning.map((m) => (
                        <li key={m.vi} className="flex items-start gap-2">
                          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${th.meaningDot}`} />
                          <span>{t(m)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`rounded-2xl border p-4 ${th.actionBox}`}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-black text-white ${th.actionBadge}`}>
                        ✦
                      </span>
                      <span className={`text-xs font-black tracking-wider uppercase ${th.actionTitle}`}>
                        {t(ui.actionLabel)}
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {activeValue.actions.map((a) => (
                        <li key={a.vi} className="flex items-start gap-2">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${th.actionCheck}`} aria-hidden />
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
                  <p className={`text-sm font-black ${th.heading}`}>
                    {val.number}. {t(val.title)} — <span className="font-semibold text-slate-600">{t(val.tagline)}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-700">• {t(val.actions[0])}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className={`mb-5 text-lg font-black ${th.heading}`}>{t(ui.diffHeading)}</h3>
            <div className="grid gap-5 md:grid-cols-2">
              {profileData.differentiators.map((d) => (
                <article
                  key={d.code}
                  className={`print-avoid-break relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition ${th.diffCardHover}`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className={`font-mono text-2xl font-black ${th.diffCode}`}>{d.code}</span>
                    <span className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${th.diffBadge}`}>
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
      {/* CHƯƠNG 03: HỆ SINH THÁI 05 TRỤ CỘT CHUYÊN SÂU                        */}
      {/* ===================================================================== */}
      <section
        id="chuong-3-he-sinh-thai"
        className={`print-break-before scroll-mt-32 border-b border-slate-200/80 py-14 lg:py-18 ${th.ch3SectionBg}`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className={`rounded-[28px] border p-6 shadow-xs sm:p-9 ${th.ch3OuterBox}`}>
            <div className={`mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-5 ${th.ch3HeaderBorder}`}>
              <div>
                <span className={`inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] uppercase ${th.ch3Eyebrow}`}>
                  <Cpu className="h-3.5 w-3.5" aria-hidden />
                  {t(ui.ch3Eyebrow)}
                </span>
                <h2 className={`mt-1.5 text-2xl font-black tracking-tight sm:text-3xl ${th.heading}`}>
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
                      selected ? th.ringTabActive : th.ringTabIdle
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-black ${selected ? th.ringCodeActive : th.ringCodeIdle}`}>
                        {t(ui.ringPrefix)} {ring.code}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: selected ? th.ringDotActive : ring.accent }}
                      />
                    </div>
                    <p className={`mt-1.5 text-xs font-extrabold leading-snug ${selected ? "text-white" : "text-slate-900"}`}>
                      {t(ring.title)}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className={`grid items-center gap-8 rounded-3xl border p-6 sm:p-8 lg:grid-cols-12 print:hidden ${th.ringShowcaseBox}`}>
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

                <h3 className={`text-2xl font-black tracking-tight ${th.heading}`}>{t(activeRing.title)}</h3>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{t(activeRing.description)}</p>

                <div className="space-y-2.5 pt-2">
                  {activeRing.capabilities.map((cap) => (
                    <div
                      key={cap.vi}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs font-semibold text-slate-800 shadow-2xs sm:text-sm"
                    >
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${th.checkIcon}`} aria-hidden />
                      <span>{t(cap)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center lg:col-span-5">
                <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                  <div
                    aria-hidden
                    className={`animate-spin-slow absolute inset-0 rounded-full border border-dashed ${th.orbitOuter}`}
                  />
                  <div aria-hidden className={`absolute inset-3 rounded-full border-2 ${th.orbitInner}`} />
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
              <span className={`inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] uppercase ${th.eyebrow}`}>
                <span className={`inline-block h-2 w-2 rounded-full ${th.eyebrowDot}`} />
                {t(ui.ch4Eyebrow)}
              </span>
              <h2 className={`mt-1.5 text-2xl font-black tracking-tight sm:text-3xl ${th.heading}`}>
                {t(ui.ch4Title)}
              </h2>
            </div>
            <span className={`rounded-full border px-3.5 py-1.5 text-xs font-extrabold ${th.ch4Badge}`}>
              {t(ui.ch4Badge)}
            </span>
          </div>

          <div className="mb-8 flex flex-col items-center">
            <div className={`w-full max-w-md rounded-2xl border-2 px-6 py-4 text-center text-white shadow-lg ${th.orgBoard}`}>
              <p className="text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                {t(ui.orgBoardLabel)}
              </p>
              <p className="mt-1 text-lg font-black">{t(ui.orgDirectorLine)}</p>
              <p className={`mt-0.5 text-xs ${th.orgBoardSub}`}>{t(ui.orgBoardSub)}</p>
            </div>
            <div aria-hidden className={`h-6 w-0.5 ${th.orgLine}`} />
            <div aria-hidden className={`hidden h-0.5 w-3/4 lg:block ${th.orgLine}`} />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {profileData.departments.map((dept) => (
              <article
                key={dept.code}
                className={`print-avoid-break flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs transition ${th.deptCardHover}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-black text-white ${th.deptCode}`}>
                    {dept.code}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${th.deptCount}`}>
                    {t(dept.sopCount)}
                  </span>
                </div>
                <h3 className={`mt-3 text-base font-black ${th.heading}`}>{t(dept.name)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{t(dept.role)}</p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3.5 text-[11.5px] text-slate-700">
                  {dept.sops.map((sop) => (
                    <li key={sop.vi} className="flex items-start gap-1.5">
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${th.deptDot}`} />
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

          <div className={`mt-8 grid gap-4 rounded-2xl border p-5 sm:grid-cols-3 ${th.govStrip}`}>
            <div className="flex items-start gap-3">
              <div className={`rounded-xl bg-white p-2.5 shadow-2xs ${th.govIcon1}`}>
                <Building2 className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className={`text-sm font-black ${th.heading}`}>{t(ui.gov1Title)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(ui.gov1Desc)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className={`rounded-xl bg-white p-2.5 shadow-2xs ${th.govIcon2}`}>
                <HardHat className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className={`text-sm font-black ${th.heading}`}>{t(ui.gov2Title)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(ui.gov2Desc)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className={`rounded-xl bg-white p-2.5 shadow-2xs ${th.govIcon3}`}>
                <Layers className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className={`text-sm font-black ${th.heading}`}>{t(ui.gov3Title)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(ui.gov3Desc)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 05: PHƯƠNG TIỆN THI CÔNG, MÁY MÓC THIẾT BỊ & AN TOÀN HSE       */}
      {/* ===================================================================== */}
      <section
        id="chuong-5-thiet-bi-hse"
        className={`print-break-before scroll-mt-32 border-b border-slate-200/80 py-14 lg:py-18 ${isTdc ? "bg-[#fffaf5]" : "bg-slate-50/70"}`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 border-b border-slate-200 pb-5">
            <span className={`inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] uppercase ${th.eyebrow}`}>
              <span className={`inline-block h-2 w-2 rounded-full ${th.eyebrowDot}`} />
              {t(ui.ch5Eyebrow)}
            </span>
            <h2 className={`mt-1.5 text-2xl font-black tracking-tight sm:text-3xl ${th.heading}`}>
              {t(ui.ch5Title)}
            </h2>
          </div>

          {/* THƯ VIỆN HÌNH ẢNH PHƯƠNG TIỆN THI CÔNG & MÁY MÓC CƠ GIỚI (KHI CÓ) */}
          {profileData.machineryGallery && profileData.machineryGallery.length > 0 && (
            <div className="mb-10">
              {profileData.machineryGalleryTitle && (
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className={`inline-flex items-center gap-2 text-xs font-black uppercase ${th.eyebrow}`}>
                      <Truck className="h-4 w-4" aria-hidden />
                      {profileData.shortBrand} FLEET &amp; MACHINERY
                    </div>
                    <h3 className={`mt-1 text-lg font-black sm:text-xl ${th.heading}`}>
                      {t(profileData.machineryGalleryTitle)}
                    </h3>
                    {profileData.machineryGallerySub && (
                      <p className="mt-1 max-w-3xl text-xs text-slate-600 sm:text-sm">
                        {t(profileData.machineryGallerySub)}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {profileData.machineryGallery.map((item) => (
                  <article
                    key={item.id}
                    className={`print-avoid-break group flex flex-col overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-xs transition ${th.trackCardHover}`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900">
                      <Image
                        src={item.imageUrl}
                        alt={t(item.title)}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent"
                      />
                      <span className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-black text-white shadow-xs ${th.trackScalePill}`}>
                        {t(item.badge)}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="text-xs font-black leading-snug text-slate-900 sm:text-sm">{t(item.title)}</h4>
                      <p className={`mt-1.5 text-[11px] font-semibold leading-relaxed ${th.equipSpec}`}>{t(item.spec)}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            {profileData.equipmentGroups.map((grp) => (
              <div
                key={grp.id}
                className="print-avoid-break overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs"
              >
                <div className={`flex items-center gap-2.5 border-b border-slate-200 px-5 py-4 text-white ${th.equipHeader}`}>
                  <Wrench className={`h-4 w-4 ${th.equipIcon}`} aria-hidden />
                  <h3 className="text-sm font-black sm:text-base">{t(grp.category)}</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {grp.items.map((item) => (
                    <div key={item.name.vi} className="p-5">
                      <p className="text-sm font-extrabold text-slate-900">{t(item.name)}</p>
                      <p className={`mt-1 text-xs font-semibold ${th.equipSpec}`}>{t(item.spec)}</p>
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
                className={`print-avoid-break rounded-2xl border bg-white p-5 shadow-2xs ${th.hseCardBorder}`}
              >
                <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs font-black ${th.hseBadge}`}>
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
              <span className={`inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] uppercase ${th.eyebrow}`}>
                <span className={`inline-block h-2 w-2 rounded-full ${th.eyebrowDot}`} />
                {t(ui.ch6Eyebrow)}
              </span>
              <h2 className={`mt-1.5 text-2xl font-black tracking-tight sm:text-3xl ${th.heading}`}>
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
                    trackFilter === f.key ? th.filterActive : th.filterIdle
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
                className={`print-avoid-break group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition ${th.trackCardHover}`}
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
                  <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-black text-white backdrop-blur ${th.trackScalePill}`}>
                    {t(rec.scale)}
                  </span>
                  <span className={`absolute top-3 right-3 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold backdrop-blur ${th.trackYearPill}`}>
                    {rec.year}
                  </span>
                  <p className="absolute right-3 bottom-2.5 left-3 flex items-center gap-1 text-[11px] font-semibold text-white">
                    <MapPin className={`h-3.5 w-3.5 shrink-0 ${th.trackPinIcon}`} aria-hidden />
                    <span className="truncate">{t(rec.location)}</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className={`text-[11px] font-bold tracking-wide uppercase ${th.trackClient}`}>{t(rec.clientSector)}</p>
                  <h3 className="mt-1 text-base font-black leading-snug text-slate-900">{t(rec.title)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{t(rec.scope)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4 ${th.legalHeaderBg}`}>
              <h3 className={`text-sm font-black sm:text-base ${th.heading}`}>{t(ui.tableTitle)}</h3>
              {isTdc ? (
                <a
                  href="#chuong-5-thiet-bi-hse"
                  className={`inline-flex items-center gap-1 text-xs font-extrabold hover:underline print:hidden ${th.tableLink}`}
                >
                  {t(ui.tableVideoLink)}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : (
                <Link
                  href="/du-an#ap-mai-lumentree"
                  className={`inline-flex items-center gap-1 text-xs font-extrabold hover:underline print:hidden ${th.tableLink}`}
                >
                  {t(ui.tableVideoLink)}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className={`text-[11px] text-white uppercase ${th.tableHead}`}>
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
                      <td className={`px-4 py-3 font-extrabold whitespace-nowrap ${th.tableScale}`}>{t(rec.scale)}</td>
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
        className={`print-avoid-break scroll-mt-32 py-14 text-white lg:py-16 ${th.backCoverBg}`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className={`rounded-[28px] border p-7 backdrop-blur-xs sm:p-10 ${th.backFrame}`}>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase ${th.backBadge}`}>
                  <Zap className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                  {t(ui.backBadge)}
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {settings.companyName}
                </h2>
                <p className={`mt-2 text-sm leading-relaxed ${th.backDesc}`}>{t(ui.backDesc)}</p>

                <div className="mt-6 grid gap-3 text-xs sm:grid-cols-2 sm:text-sm">
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[11px] font-bold text-amber-300 uppercase">{t(ui.backLegalLabel)}</p>
                    <p className="mt-1 font-bold text-white">{profileData.legalIdLine}</p>
                    <p className={`mt-0.5 text-xs ${th.backSub}`}>{profileData.bankShortLine}</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[11px] font-bold text-amber-300 uppercase">{t(ui.backHqLabel)}</p>
                    <p className="mt-1 font-bold text-white">{t(ui.backHqValue)}</p>
                    <a
                      href={isTdc ? TDC_MAPS_URL : GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-0.5 inline-flex items-center gap-1 text-xs font-semibold hover:underline ${th.backLink}`}
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {isTdc ? `Google Maps • ${settings.email}` : `Google Maps • ${settings.website}`}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur lg:col-span-5">
                <p className={`text-xs font-extrabold tracking-wider uppercase ${th.backDesk}`}>
                  {t(ui.backDeskLabel)}
                </p>
                <a
                  href={`tel:${phone1Clean}`}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-black text-white shadow-md transition ${th.backHotline}`}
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
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-black transition ${th.backPrintBtn}`}
                  >
                    <Printer className={`h-3.5 w-3.5 ${th.backPrintIcon}`} aria-hidden />
                    {t(ui.printBtnShort)}
                  </button>
                  {isTdc ? (
                    <a
                      href={`mailto:${settings.email}?subject=${encodeURIComponent("Yêu cầu Báo giá / Mời thầu — Công ty TDC")}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      <Mail className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                      {t(ui.backEstimatorBtn)}
                    </a>
                  ) : (
                    <Link
                      href="/bao-gia#uoc-tinh-nhanh"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      <Calculator className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                      {t(ui.backEstimatorBtn)}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
