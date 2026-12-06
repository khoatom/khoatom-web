"use client";

import { useMemo, useState } from "react";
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
  BUSINESS_LINE_CLUSTERS,
  CONTRACT_TRACK_RECORDS,
  CORE_VALUES,
  DEPARTMENTS_ORG,
  DIFFERENTIATORS,
  EQUIPMENT_GROUPS,
  HERO_METRICS,
  HSE_COMMITMENTS,
  LEGAL_PROFILE_ROWS,
  ORBITAL_ECOSYSTEM,
  type BilingualText,
  type ContractTrackRecord,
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

const CHAPTER_NAV: { id: string; num: string; label: BilingualText }[] = [
  { id: "chuong-1-phap-ly", num: "01", label: { vi: "Thư ngỏ & Pháp lý", en: "Foreword & Legal" } },
  { id: "chuong-2-van-hoa", num: "02", label: { vi: "Văn hóa & Lợi thế", en: "Culture & Edge" } },
  { id: "chuong-3-he-sinh-thai", num: "03", label: { vi: "Hệ sinh thái", en: "Ecosystem" } },
  { id: "chuong-4-to-chuc", num: "04", label: { vi: "Tổ chức & 21 SOP", en: "Org & 21 SOPs" } },
  { id: "chuong-5-thiet-bi-hse", num: "05", label: { vi: "Thiết bị & HSE", en: "Equipment & HSE" } },
  { id: "chuong-6-du-an", num: "06", label: { vi: "Kinh nghiệm Dự án", en: "Track Record" } },
  { id: "chuong-7-lien-he", num: "07", label: { vi: "Liên hệ Mời thầu", en: "Tender Contact" } },
];

type TrackFilter = "all" | ContractTrackRecord["category"];

const TRACK_FILTERS: { key: TrackFilter; label: BilingualText }[] = [
  { key: "all", label: { vi: "Tất cả hợp đồng", en: "All Contracts" } },
  { key: "power-plant", label: { vi: "Nhà máy Điện & O&M", en: "Power Plants & O&M" } },
  { key: "infra", label: { vi: "Hạ tầng & Xây lắp", en: "Civil & Infrastructure" } },
  { key: "rooftop-ev", label: { vi: "Áp mái Hybrid & EV", en: "Rooftop Hybrid & EV" } },
];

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

export function CompanyProfileView({ settings }: { settings: ProfileCompanySettings }) {
  const [lang, setLang] = useState<ProfileLang>("vi");
  const [activeValueId, setActiveValueId] = useState<string>(CORE_VALUES[0].id);
  const [activeRingId, setActiveRingId] = useState<string>(ORBITAL_ECOSYSTEM[0].id);
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");

  const t = (text: BilingualText) => text[lang];

  const activeValue = useMemo(
    () => CORE_VALUES.find((v) => v.id === activeValueId) ?? CORE_VALUES[0],
    [activeValueId],
  );

  const activeRing = useMemo(
    () => ORBITAL_ECOSYSTEM.find((r) => r.id === activeRingId) ?? ORBITAL_ECOSYSTEM[0],
    [activeRingId],
  );

  const filteredRecords = useMemo(() => {
    if (trackFilter === "all") return CONTRACT_TRACK_RECORDS;
    return CONTRACT_TRACK_RECORDS.filter((r) => r.category === trackFilter);
  }, [trackFilter]);

  const phone1Clean = settings.phone1.replace(/[^\d+]/g, "");
  const phone2Digits = settings.phone2.replace(/[^\d]/g, "");

  return (
    <div className="bg-white text-slate-900">
      {/* ===================================================================== */}
      {/* TRANG BÌA HỒ SƠ NĂNG LỰC (FUSION ROSATOM ARCHITECTURAL + EVN ENERGY) */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="hsnl-cover-heading"
        className="relative overflow-hidden bg-[#07193a] text-white print:bg-[#07193a]"
      >
        {/* Ảnh nền nhà máy năng lượng thực tế của KHOATOM */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/sectors/sector-nmdmt.jpg"
            alt="Nhà máy điện mặt trời và hạ tầng năng lượng do KHOATOM vận hành"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#061533]/95 via-[#0a2458]/88 to-[#063244]/88" />
        </div>

        {/* Họa tiết chùm tia sao năng lượng (cảm hứng EVN) + Vòng quỹ đạo nguyên tử (cảm hứng Rosatom) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] opacity-25"
        >
          <circle cx="300" cy="300" r="240" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="300" cy="300" r="175" fill="none" stroke="#93c5fd" strokeWidth="1" />
          <circle cx="300" cy="300" r="110" fill="none" stroke="#e31e24" strokeWidth="1.2" strokeOpacity="0.65" />
          <ellipse cx="300" cy="300" rx="250" ry="95" fill="none" stroke="#60a5fa" strokeWidth="1" transform="rotate(-28 300 300)" />
          <ellipse cx="300" cy="300" rx="250" ry="95" fill="none" stroke="#38bdf8" strokeWidth="1" transform="rotate(32 300 300)" />
          <circle cx="540" cy="300" r="5" fill="#38bdf8" />
          <circle cx="175" cy="148" r="4" fill="#e31e24" />
          <circle cx="425" cy="450" r="4" fill="#34d399" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:py-16">
          {/* Khung viền hairline kiến trúc kiểu Rosatom */}
          <div className="rounded-[28px] border border-sky-200/25 bg-white/[0.03] p-6 backdrop-blur-xs sm:p-9 lg:p-11">
            {/* Thanh tiêu đề trên cùng: Nhãn HSNL + Chuyển ngữ VI/EN + Xuất PDF A4 */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-1.5 shadow-md">
                  <Image
                    src={settings.logoUrl}
                    alt={settings.brandName}
                    width={46}
                    height={46}
                    priority
                    className="h-11 w-11 object-contain"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-sky-300 uppercase">
                    {lang === "vi" ? "HỒ SƠ NĂNG LỰC DOANH NGHIỆP • ẤN BẢN 2026" : "CORPORATE CAPABILITY PROFILE • 2026 EDITION"}
                  </p>
                  <p className="text-sm font-black tracking-wide text-white sm:text-base">
                    {settings.brandName} — MST: 4500670190 • e-GP: vn4500670190
                  </p>
                </div>
              </div>

              {/* Bộ điều khiển Song ngữ + In PDF (ẩn khi in) */}
              <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                <div
                  role="group"
                  aria-label={lang === "vi" ? "Chọn ngôn ngữ Hồ sơ năng lực" : "Select Company Profile language"}
                  className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 p-1 backdrop-blur"
                >
                  <button
                    type="button"
                    onClick={() => setLang("vi")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                      lang === "vi" ? "bg-white text-khoatom-navy shadow-xs" : "text-blue-100 hover:text-white"
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden />
                    Tiếng Việt
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                      lang === "en" ? "bg-white text-khoatom-navy shadow-xs" : "text-blue-100 hover:text-white"
                    }`}
                  >
                    English
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-khoatom-red px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-red-950/30 transition hover:bg-red-700 sm:text-sm"
                >
                  <Printer className="h-4 w-4" aria-hidden />
                  {lang === "vi" ? "In / Xuất PDF A4 Dự thầu" : "Print / Export A4 PDF"}
                </button>
              </div>
            </div>

            {/* Nội dung Trang bìa */}
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-200 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                  {lang === "vi"
                    ? "Đa dạng · Đa năng · Đáng tin cậy • Chuẩn Mạng Đấu Thầu Quốc Gia"
                    : "Diverse · Versatile · Reliable • National e-GP Registered Contractor"}
                </div>

                <h1
                  id="hsnl-cover-heading"
                  className="text-3xl font-black leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]"
                >
                  {lang === "vi" ? (
                    <>
                      ĐỐI TÁC CÔNG NGHIỆP &amp;{" "}
                      <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                        NĂNG LƯỢNG TOÀN DIỆN
                      </span>
                    </>
                  ) : (
                    <>
                      COMPREHENSIVE INDUSTRIAL &amp;{" "}
                      <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                        ENERGY ENGINEERING PARTNER
                      </span>
                    </>
                  )}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/95 sm:text-base">
                  {lang === "vi"
                    ? "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM — Đơn vị cung cấp giải pháp trọn gói về Thi công lắp đặt, Quản lý vận hành O&M nhà máy điện (NMĐMT, NMĐG, NMNĐ, NMTĐ), Điện mặt trời áp mái Hybrid, SCADA – AI và Cải tạo hạ tầng công nghiệp tại Khánh Hòa, Nam Trung Bộ & toàn quốc."
                    : "KHOATOM INDUSTRIALIZATION TRADING SERVICES CO., LTD — Delivering turnkey EPC construction, multi-source Power Plant O&M (Solar, Wind, Thermal, Hydro), Hybrid Rooftop Solar, SCADA & AI monitoring, and Industrial Infrastructure upgrades across Vietnam."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 print:hidden">
                  <a
                    href="#chuong-1-phap-ly"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-khoatom-navy shadow-md transition hover:bg-sky-50"
                  >
                    <FileCheck2 className="h-4 w-4 text-khoatom-blue" aria-hidden />
                    {lang === "vi" ? "Xem Hồ sơ Pháp lý & e-GP" : "Legal & Bidding Credentials"}
                  </a>
                  <a
                    href="#chuong-6-du-an"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    {lang === "vi" ? "Kinh nghiệm Hợp đồng tiêu biểu" : "Verified Project Track Record"}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>

              {/* 4 Thẻ chỉ số kính mờ (Frosted Glass KPI Cards — phong cách Rosatom Brochure) */}
              <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                {HERO_METRICS.map((m) => (
                  <div
                    key={m.label.vi}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition hover:border-sky-300/50 hover:bg-white/15"
                  >
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black tracking-tight text-white sm:text-4xl">{m.value}</span>
                      {m.unit && <span className="text-sm font-extrabold text-sky-300">{m.unit}</span>}
                    </div>
                    <div className="my-2 h-0.5 w-10 bg-gradient-to-r from-sky-300 to-emerald-400" />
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
      {/* THANH ĐIỀU HƯỚNG NHANH 07 CHƯƠNG HỒ SƠ NĂNG LỰC (STICKY, ẨN KHI IN)  */}
      {/* ===================================================================== */}
      <nav
        aria-label={lang === "vi" ? "Mục lục Hồ sơ năng lực KHOATOM" : "Company Profile Chapters"}
        className="sticky top-[73px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5">
          {CHAPTER_NAV.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-khoatom-blue hover:bg-blue-50 hover:text-khoatom-blue"
            >
              <span className="font-black text-khoatom-blue">{ch.num}</span>
              <span>{t(ch.label)}</span>
            </a>
          ))}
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
                {lang === "vi" ? "CHƯƠNG 01 • TỔNG QUAN & PHÁP LÝ" : "CHAPTER 01 • EXECUTIVE OVERVIEW & LEGAL"}
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                {lang === "vi" ? "Thư ngỏ Giám đốc & Hồ sơ Pháp lý Dự thầu" : "Director's Foreword & Bidding Legal Profile"}
              </h2>
            </div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-extrabold text-khoatom-blue">
              {lang === "vi" ? "Tư cách Nhà thầu hợp lệ trên Hệ thống e-GP Quốc gia" : "Verified Contractor on Vietnam National e-GP"}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Cột trái: Thư ngỏ Giám đốc */}
            <div className="print-avoid-break flex flex-col justify-between rounded-3xl border border-blue-900/15 bg-gradient-to-br from-[#0b2355] via-[#103276] to-[#0a214a] p-7 text-white shadow-xl lg:col-span-5">
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                    {lang === "vi" ? "THƯ NGỎ / LỜI MỞ ĐẦU" : "DIRECTOR'S FOREWORD"}
                  </span>
                  <Award className="h-5 w-5 text-sky-300" aria-hidden />
                </div>

                <p className="text-lg font-extrabold leading-snug text-sky-200">
                  {lang === "vi"
                    ? "“KHOATOM – Đối tác công nghiệp toàn diện, kiến tạo giải pháp kỹ thuật – xây dựng – công nghệ đáng tin cậy và bền vững.”"
                    : "“KHOATOM — Your all-in-one industrial partner delivering reliable, sustainable engineering, construction, and smart energy solutions.”"}
                </p>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-blue-100/95">
                  {lang === "vi" ? (
                    <>
                      <p>
                        Kính gửi Quý Chủ đầu tư, Quý Đối tác và Quý Khách hàng,
                      </p>
                      <p>
                        Trong bối cảnh chuyển dịch năng lượng xanh và công nghiệp hóa hiện đại đang diễn ra mạnh mẽ tại Việt Nam,
                        <strong> Công ty TNHH TMDV Công nghiệp hóa KHOATOM</strong> ra đời tại tâm điểm năng lượng Nam Trung Bộ
                        với khát vọng trở thành nhà thầu kỹ thuật <em>“Đa dạng – Đa năng – Đáng tin cậy”</em>.
                      </p>
                      <p>
                        Kế thừa kinh nghiệm thực chiến từ các nhà máy điện quy mô công nghiệp (NMNĐ Vĩnh Tân 4, NMĐMT Sơn Mỹ 3.1,
                        Cụm ĐMT Trà Co, Thiên Tân 1.4, Tổ hợp BIM) kết hợp với tư duy số hóa SCADA – AI và hệ thống quản trị
                        chuẩn 21 Quy trình ISO SOP, chúng tôi cam kết đồng hành cùng Quý Đối tác bằng kỷ luật <strong>An toàn tuyệt đối</strong>,
                        <strong> Chất lượng chuẩn mực</strong> và <strong>Tiến độ minh bạch</strong>.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>Dear Valued Investors, Partners, and Clients,</p>
                      <p>
                        Amid Vietnam&apos;s accelerating clean energy transition and industrial modernization,{" "}
                        <strong>KHOATOM Industrialization Trading Services Co., Ltd</strong> was established in the heart of South Central
                        Vietnam&apos;s energy hub with a clear purpose: to serve as a <em>Diverse, Versatile, and Reliable</em> technical contractor.
                      </p>
                      <p>
                        Backed by hands-on execution across utility power plants (Vinh Tan 4 Thermal, Son My 3.1 Solar, Tra Co Cluster,
                        Thien Tan 1.4, BIM Complex), integrated SCADA–AI diagnostics, and 21 ISO-aligned SOPs, KHOATOM stands committed to{" "}
                        <strong>Zero-Incident HSE</strong>, <strong>IEC/EVN Engineering Quality</strong>, and <strong>Transparent Delivery</strong>.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className="text-xs font-semibold text-blue-200">
                    {lang === "vi" ? "Trân trọng hợp tác," : "Respectfully yours,"}
                  </p>
                  <p className="mt-1 text-base font-black tracking-wide text-white">NGUYỄN LÊ PHƯƠNG</p>
                  <p className="text-xs font-bold text-amber-300">
                    {lang === "vi" ? "Giám đốc • Người đại diện theo pháp luật" : "Director • Legal Representative"}
                  </p>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-right text-[11px]">
                  <p className="font-bold text-emerald-300">e-GP Verified</p>
                  <p className="font-mono text-white">vn4500670190</p>
                </div>
              </div>
            </div>

            {/* Cột phải: Bảng Hồ sơ Pháp lý chuẩn dự thầu */}
            <div className="print-avoid-break overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <Landmark className="h-5 w-5 text-khoatom-blue" aria-hidden />
                  <h3 className="text-base font-black text-slate-900">
                    {lang === "vi" ? "Thông tin Pháp nhân & Tư cách Dự thầu" : "Corporate Identity & Tender Eligibility"}
                  </h3>
                </div>
                <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                  {lang === "vi" ? "Đang hoạt động • Minh bạch Thuế" : "Active • Tax Compliant"}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {LEGAL_PROFILE_ROWS.map((row) => (
                      <tr key={row.label.vi} className={row.highlight ? "bg-blue-50/45" : "hover:bg-slate-50/70"}>
                        <th className="w-[38%] px-5 py-3 font-bold text-slate-600 align-top">{t(row.label)}</th>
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

          {/* 6 Cụm Ngành nghề Đăng ký Kinh doanh (42 Mã ngành) */}
          <div className="mt-10 rounded-3xl border border-slate-200/90 bg-[#f6f9fd] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-khoatom-navy">
                  {lang === "vi"
                    ? "Phạm vi 42 Mã ngành nghề Đăng ký Hợp pháp phục vụ Đấu thầu"
                    : "42 Licensed Business Codes Supporting Multi-Discipline Tenders"}
                </h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  {lang === "vi"
                    ? "Đã công khai đồng bộ trên Cổng thông tin Quốc gia về ĐKDN và Hệ thống Mạng Đấu thầu Quốc gia (vn4500670190)."
                    : "Synchronized on the National Business Registration Portal and Vietnam National e-Procurement System (vn4500670190)."}
                </p>
              </div>
              <span className="rounded-full bg-khoatom-blue px-3.5 py-1 text-xs font-extrabold text-white">
                {lang === "vi" ? "Ngành chính: 4330" : "Primary Code: 4330"}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BUSINESS_LINE_CLUSTERS.map((cluster) => (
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
                          code.includes("*")
                            ? "bg-khoatom-red text-white"
                            : "bg-blue-50 text-khoatom-blue"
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
              {lang === "vi" ? "CHƯƠNG 02 • BẢN SẮC VĂN HÓA & ĐỊNH VỊ" : "CHAPTER 02 • CORPORATE CULTURE & EDGE"}
            </span>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
              {lang === "vi"
                ? "Tầm nhìn, Sứ mệnh, 5 Giá trị Cốt lõi & 4 Lợi thế Cạnh tranh"
                : "Vision, Mission, 5 Core Values & 4 Competitive Differentiators"}
            </h2>
          </div>

          {/* 3 Thẻ Tầm nhìn – Sứ mệnh – Triết lý (kiểu EVN p.06) */}
          <div className="mb-12 grid gap-5 md:grid-cols-3">
            <div className="print-avoid-break rounded-2xl border border-blue-200/80 bg-white p-6 shadow-xs">
              <div className="mb-3 inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-3 py-1.5 text-xs font-black text-white">
                <Compass className="h-4 w-4" aria-hidden />
                {lang === "vi" ? "01. TẦM NHÌN" : "01. VISION"}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {lang === "vi"
                  ? "Trở thành đơn vị hàng đầu tại Việt Nam trong lĩnh vực dịch vụ công nghiệp tổng hợp, tiên phong ứng dụng công nghệ mới và chuyển đổi số trong xây dựng, bảo trì – sửa chữa – vận hành hệ thống năng lượng, hướng tới phát triển bền vững và hội nhập quốc tế."
                  : "To become a leading Vietnamese integrated industrial services company, pioneering digital transformation and advanced engineering in power construction, O&M, and repair toward sustainable international standards."}
              </p>
            </div>

            <div className="print-avoid-break rounded-2xl border border-blue-200/80 bg-white p-6 shadow-xs">
              <div className="mb-3 inline-flex items-center gap-2 rounded-xl bg-khoatom-red px-3 py-1.5 text-xs font-black text-white">
                <Target className="h-4 w-4" aria-hidden />
                {lang === "vi" ? "02. SỨ MỆNH" : "02. MISSION"}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {lang === "vi"
                  ? "Cung cấp giải pháp toàn diện trong thi công, sửa chữa, lắp đặt và vận hành hệ thống kỹ thuật – công nghiệp – công nghệ nhằm nâng cao hiệu quả hoạt động, độ bền tài sản và giá trị đầu tư cho khách hàng trên mọi lĩnh vực."
                  : "Delivering comprehensive engineering, construction, repair, and O&M solutions across technical and energy systems to elevate asset uptime, reliability, and long-term investor value."}
              </p>
            </div>

            <div className="print-avoid-break rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-xs">
              <div className="mb-3 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-black text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                {lang === "vi" ? "03. ĐỊNH VỊ THƯƠNG HIỆU" : "03. BRAND POSITIONING"}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {lang === "vi"
                  ? "Ba trụ cột nhận diện: Đa dạng – Đa năng – Đáng tin cậy. Khách hàng là trung tâm của sự phát triển, đội ngũ kỹ sư là tài sản cốt lõi, và an toàn HSE là nguyên tắc bất di bất dịch trong mọi dự án."
                  : "Three brand pillars: Diverse – Versatile – Reliable. Client outcomes anchor our growth, engineers are our greatest asset, and HSE safety is our non-negotiable foundation."}
              </p>
            </div>
          </div>

          {/* BÁNH XE 5 GIÁ TRỊ CỐT LÕI TƯƠNG TÁC (CẢM HỨNG VĂN HÓA EVN) */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-black text-khoatom-navy">
                  {lang === "vi" ? "5 Giá trị Cốt lõi & Chuẩn mực Thực thi KHOATOM" : "KHOATOM's 5 Core Values & Execution Standards"}
                </h3>
                <p className="text-xs text-slate-500 print:hidden">
                  {lang === "vi"
                    ? "Nhấn vào từng cánh trên vòng tròn hoặc nút bên cạnh để xem Ý nghĩa và Chuẩn mực hành động."
                    : "Click any sector on the wheel to explore its corporate meaning and field execution standards."}
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                {lang === "vi" ? "Chuẩn Văn hóa Ngành Điện" : "Power-Sector Culture Model"}
              </span>
            </div>

            {/* Khối tương tác trên màn hình */}
            <div className="grid items-center gap-8 lg:grid-cols-12 print:hidden">
              {/* Bánh xe SVG 5 cánh */}
              <div className="flex flex-col items-center lg:col-span-5">
                <svg viewBox="0 0 360 360" className="h-72 w-72 sm:h-80 sm:w-80" role="img" aria-label="Bánh xe 5 giá trị cốt lõi KHOATOM">
                  <circle cx="180" cy="180" r="168" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 5" />
                  {CORE_VALUES.map((val, idx) => {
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
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          {t(val.shortLabel)}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="180" cy="180" r="54" fill="#ffffff" stroke="#003da5" strokeWidth="3" />
                  <text x="180" y="176" textAnchor="middle" fill="#e31e24" fontSize="14" fontWeight="900">
                    KHOATOM
                  </text>
                  <text x="180" y="193" textAnchor="middle" fill="#0c224d" fontSize="9.5" fontWeight="700">
                    {lang === "vi" ? "5 GIÁ TRỊ" : "5 VALUES"}
                  </text>
                </svg>

                {/* Nút chọn nhanh trên mobile */}
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {CORE_VALUES.map((val) => (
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

              {/* Panel 2 cột EVN: Ý nghĩa (Xanh) vs Điều chúng ta thực thi (Đỏ) */}
              <div className="space-y-5 lg:col-span-7">
                <div className="border-l-4 border-khoatom-blue pl-4">
                  <p className="text-xs font-black tracking-wider text-khoatom-red uppercase">
                    {lang === "vi" ? `GIÁ TRỊ ${activeValue.number}` : `CORE VALUE ${activeValue.number}`}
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
                        {lang === "vi" ? "Ý nghĩa cốt lõi" : "Core Philosophy"}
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
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-khoatom-red text-xs font-black text-white">
                        ✦
                      </span>
                      <span className="text-xs font-black tracking-wider text-khoatom-red uppercase">
                        {lang === "vi" ? "Chuẩn mực thực thi" : "Execution Standards"}
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {activeValue.actions.map((a) => (
                        <li key={a.vi} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-khoatom-red" aria-hidden />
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
              {CORE_VALUES.map((val) => (
                <div key={val.id} className="print-avoid-break rounded-xl border border-slate-200 p-3.5">
                  <p className="text-sm font-black text-khoatom-navy">
                    {val.number}. {t(val.title)} — <span className="font-semibold text-slate-600">{t(val.tagline)}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-700">• {t(val.actions[0])}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 ĐIỂM MẠNH VƯỢT TRỘI SO VỚI ĐỐI THỦ */}
          <div className="mt-10">
            <h3 className="mb-5 text-lg font-black text-khoatom-navy">
              {lang === "vi"
                ? "4 Thế mạnh Khác biệt Tạo Nên Lợi thế Đấu thầu của KHOATOM"
                : "4 Strategic Differentiators Behind KHOATOM's Bidding Advantage"}
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {DIFFERENTIATORS.map((d) => (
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
          {/* Khung viền mảnh phong cách Rosatom */}
          <div className="rounded-[28px] border border-sky-200/90 bg-white/85 p-6 shadow-xs sm:p-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-sky-100 pb-5">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-blue uppercase">
                  <Cpu className="h-3.5 w-3.5" aria-hidden />
                  {lang === "vi" ? "CHƯƠNG 03 • CHUỖI GIÁ TRỊ CÔNG NGHỆ" : "CHAPTER 03 • INTEGRATED TECHNOLOGY ECOSYSTEM"}
                </span>
                <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                  {lang === "vi"
                    ? "Hệ sinh thái 05 Vòng Năng lực Kỹ thuật – Năng lượng KHOATOM"
                    : "KHOATOM's 5-Ring Energy & Industrial Capability Ecosystem"}
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-600">
                {lang === "vi"
                  ? "Kiến trúc mở rộng đồng tâm từ Năng lượng nền (Nhà máy điện) → Năng lượng phân tán → Xây lắp hạ tầng → Số hóa SCADA/AI → Nguồn lực Điện Hạt Nhân tương lai."
                  : "Concentric expansion from Utility Power Plants → Distributed Solar/EV → Industrial Construction → Digital SCADA/AI → Future Nuclear Energy Readiness."}
              </p>
            </div>

            {/* Thanh chọn 5 Vòng quỹ đạo tương tác (cảm hứng Rosatom p.03) */}
            <div
              className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 print:hidden"
              role="tablist"
              aria-label={lang === "vi" ? "Chọn vòng năng lực KHOATOM" : "Select KHOATOM capability ring"}
            >
              {ORBITAL_ECOSYSTEM.map((ring) => {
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
                        {lang === "vi" ? `VÒNG ${ring.code}` : `RING ${ring.code}`}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: selected ? "#38bdf8" : ring.accent }}
                      />
                    </div>
                    <p className={`mt-1.5 text-xs font-extrabold leading-snug ${selected ? "text-white" : "text-slate-900"}`}>
                      {t(ring.title)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Trình diễn chi tiết Vòng đang chọn với Khung ảnh tròn Quỹ đạo (Rosatom Medallion) */}
            <div className="grid items-center gap-8 rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f8fbff] via-white to-[#eef6ff] p-6 sm:p-8 lg:grid-cols-12 print:hidden">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-black text-white"
                    style={{ backgroundColor: activeRing.accent }}
                  >
                    {lang === "vi" ? `TRỤ CỘT ${activeRing.code}` : `PILLAR ${activeRing.code}`}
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

              {/* Khung ảnh tròn đồng tâm Rosatom */}
              <div className="flex items-center justify-center lg:col-span-5">
                <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                  <div
                    aria-hidden
                    className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-sky-400/60"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-3 rounded-full border-2 border-sky-200/90"
                  />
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
                    KHOATOM • {activeRing.code}
                  </span>
                </div>
              </div>
            </div>

            {/* Lưới tổng hợp 5 trụ cột (hiển thị đẹp cả trên web và khi in PDF A4) */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ORBITAL_ECOSYSTEM.map((ring) => (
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
      {/* CHƯƠNG 04: SƠ ĐỒ TỔ CHỨC 04 PHÒNG BAN & HỆ THỐNG 21 QUY TRÌNH ISO    */}
      {/* ===================================================================== */}
      <section id="chuong-4-to-chuc" className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
                <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
                {lang === "vi" ? "CHƯƠNG 04 • QUẢN TRỊ & NHÂN SỰ" : "CHAPTER 04 • ORGANIZATION & ISO GOVERNANCE"}
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                {lang === "vi"
                  ? "Cơ cấu Tổ chức 04 Phòng ban & Hệ thống 21 Quy trình Chuẩn hóa"
                  : "4-Department Structure & 21 Standardized ISO SOP System"}
              </h2>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
              {lang === "vi" ? "01 Quy chế Phân quyền (DOA) + 20 SOP + 21 Biểu mẫu" : "01 DOA Charter + 20 SOPs + 21 Templates"}
            </span>
          </div>

          {/* Sơ đồ cấp lãnh đạo -> 4 Phòng ban */}
          <div className="mb-8 flex flex-col items-center">
            <div className="w-full max-w-md rounded-2xl border-2 border-khoatom-blue bg-khoatom-navy px-6 py-4 text-center text-white shadow-lg">
              <p className="text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                {lang === "vi" ? "BAN GIÁM ĐỐC • QUY CHẾ PHÂN QUYỀN QC.KHOATOM.00" : "EXECUTIVE BOARD • DOA CHARTER QC.KHOATOM.00"}
              </p>
              <p className="mt-1 text-lg font-black">
                {lang === "vi" ? "Giám đốc: Ông Nguyễn Lê Phương" : "Director: Mr. Nguyen Le Phuong"}
              </p>
              <p className="mt-0.5 text-xs text-blue-200">
                {lang === "vi"
                  ? "Kiểm soát chiến lược, an toàn HSE, tài chính & phê duyệt gói thầu"
                  : "Strategic oversight, HSE accountability, finance & tender approval"}
              </p>
            </div>
            <div aria-hidden className="h-6 w-0.5 bg-khoatom-blue/40" />
            <div aria-hidden className="hidden h-0.5 w-3/4 bg-khoatom-blue/40 lg:block" />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS_ORG.map((dept) => (
              <article
                key={dept.code}
                className="print-avoid-break flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs transition hover:border-khoatom-blue hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-khoatom-blue px-2.5 py-1 font-mono text-xs font-black text-white">
                    {dept.code}
                  </span>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-extrabold text-khoatom-blue">
                    {dept.sopCount}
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

          {/* Dải chứng nhận năng lực nhân sự & quản trị dự án */}
          <div className="mt-8 grid gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2.5 text-khoatom-blue shadow-2xs">
                <Building2 className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-black text-khoatom-navy">
                  {lang === "vi" ? "Quản trị theo Mã Dự án (Job Code)" : "Job-Code Project Governance"}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {lang === "vi"
                    ? "Mọi dự án được theo dõi xuyên suốt từ Báo giá → Xuất kho S/N → Nhật ký thi công → Nghiệm thu → HĐĐT."
                    : "End-to-end traceability from Quotation → S/N Dispatch → Field Logs → Commissioning → E-Invoicing."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2.5 text-khoatom-red shadow-2xs">
                <HardHat className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-black text-khoatom-navy">
                  {lang === "vi" ? "Chứng chỉ An toàn Điện & Nhà máy" : "Electrical & Plant Safety Certified"}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {lang === "vi"
                    ? "Đội ngũ kỹ sư điện, tự động hóa, xây dựng có Thẻ An toàn điện bậc 3/5–5/5 & đào tạo HSE nhà máy."
                    : "Power, automation & civil engineers holding Grade 3/5–5/5 Electrical Safety Cards and plant HSE clearance."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2.5 text-emerald-700 shadow-2xs">
                <Layers className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-black text-khoatom-navy">
                  {lang === "vi" ? "Sẵn sàng Mở rộng Chi nhánh & Liên danh" : "Branch & Consortium Ready"}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {lang === "vi"
                    ? "Mô hình 21 SOP cho phép nhân bản nhanh lực lượng khi tham gia các gói thầu tổng thầu EPC/O&M lớn."
                    : "Modular 21-SOP framework enables rapid crew scaling and joint-venture execution for major tenders."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHƯƠNG 05: NĂNG LỰC THIẾT BỊ ĐO KIỂM, THI CÔNG & AN TOÀN HSE         */}
      {/* ===================================================================== */}
      <section
        id="chuong-5-thiet-bi-hse"
        className="print-break-before scroll-mt-32 border-b border-slate-200/80 bg-slate-50/70 py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 border-b border-slate-200 pb-5">
            <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.18em] text-khoatom-red uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-khoatom-red" />
              {lang === "vi" ? "CHƯƠNG 05 • THIẾT BỊ & AN TOÀN HSE" : "CHAPTER 05 • EQUIPMENT & HSE STANDARDS"}
            </span>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
              {lang === "vi"
                ? "Năng lực Trang thiết bị Chuyên dụng & Kỷ luật An toàn HSE"
                : "Specialized Testing Fleet & Zero-Incident HSE Protocol"}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {EQUIPMENT_GROUPS.map((grp) => (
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

          {/* 4 Chuẩn mực HSE bắt buộc */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HSE_COMMITMENTS.map((hse) => (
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
                {lang === "vi" ? "CHƯƠNG 06 • NĂNG LỰC KINH NGHIỆM" : "CHAPTER 06 • VERIFIED TRACK RECORD"}
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-khoatom-navy sm:text-3xl">
                {lang === "vi"
                  ? "Các Dự án & Hợp đồng Thực tế Tiêu biểu của KHOATOM"
                  : "Flagship Executed Contracts & Industrial Track Record"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 print:hidden" role="tablist" aria-label="Lọc dự án theo lĩnh vực">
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

          {/* Lưới thẻ dự án hình ảnh thực tế */}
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
                  <span className="absolute top-3 left-3 rounded-full bg-khoatom-blue/95 px-3 py-1 text-[11px] font-black text-white backdrop-blur">
                    {rec.scale}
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

          {/* Bảng Tổng hợp Kinh nghiệm Dự thầu (Chuẩn mẫu nộp HSMT) */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
              <h3 className="text-sm font-black text-khoatom-navy sm:text-base">
                {lang === "vi"
                  ? "Bảng Tóm tắt Danh mục Dự án & Năng lực Thực hiện (Mẫu đối chiếu HSMT)"
                  : "Summary Contract Experience Table (Tender Evaluation Reference)"}
              </h3>
              <Link
                href="/ap-mai#video-thuc-te"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-khoatom-blue hover:underline print:hidden"
              >
                {lang === "vi" ? "Xem thêm Video & 3D SketchUp thực tế" : "View Site Videos & 3D SketchUp"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-khoatom-navy text-[11px] text-white uppercase">
                  <tr>
                    <th className="px-4 py-3">STT</th>
                    <th className="px-4 py-3">{lang === "vi" ? "Dự án / Hạng mục" : "Project / Package"}</th>
                    <th className="px-4 py-3">{lang === "vi" ? "Lĩnh vực / Chủ đầu tư" : "Sector / Client"}</th>
                    <th className="px-4 py-3">{lang === "vi" ? "Quy mô" : "Scale"}</th>
                    <th className="px-4 py-3">{lang === "vi" ? "Địa điểm" : "Location"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CONTRACT_TRACK_RECORDS.map((rec, i) => (
                    <tr key={`row-${rec.id}`} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono font-bold text-slate-500">0{i + 1}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{t(rec.title)}</td>
                      <td className="px-4 py-3 text-slate-600">{t(rec.clientSector)}</td>
                      <td className="px-4 py-3 font-extrabold whitespace-nowrap text-khoatom-blue">{rec.scale}</td>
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
        className="print-avoid-break scroll-mt-32 bg-gradient-to-br from-[#07193a] via-[#0c275f] to-[#083344] py-14 text-white lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="rounded-[28px] border border-sky-200/25 bg-white/[0.04] p-7 backdrop-blur-xs sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/15 px-3.5 py-1 text-xs font-extrabold tracking-wider text-sky-200 uppercase">
                  <Zap className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                  {lang === "vi" ? "SẴN SÀNG THAM GIA MỜI THẦU & HỢP TÁC CHIẾN LƯỢC" : "READY FOR TENDERS & STRATEGIC PARTNERSHIPS"}
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {settings.companyName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                  {lang === "vi"
                    ? "Kính mời Quý Chủ đầu tư, Tổng thầu EPC và Đối tác gửi Hồ sơ mời thầu (HSMT), yêu cầu khảo sát kỹ thuật hoặc đề nghị báo giá dự án. Đội ngũ kỹ sư KHOATOM phản hồi trong vòng 24 giờ."
                    : "We welcome Tender Invitations (RFP/RFQ), site survey requests, and EPC/O&M subcontracting inquiries. KHOATOM's engineering team responds within 24 hours."}
                </p>

                <div className="mt-6 grid gap-3 text-xs sm:grid-cols-2 sm:text-sm">
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[11px] font-bold text-amber-300 uppercase">
                      {lang === "vi" ? "Pháp lý & Đấu thầu" : "Legal & Procurement"}
                    </p>
                    <p className="mt-1 font-bold text-white">MST: 4500670190 • e-GP: vn4500670190</p>
                    <p className="mt-0.5 text-xs text-blue-200">Vietcombank: 7003248888 (CN Ninh Thuận)</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[11px] font-bold text-amber-300 uppercase">
                      {lang === "vi" ? "Trụ sở & Địa bàn" : "Headquarters"}
                    </p>
                    <p className="mt-1 font-bold text-white">Tân Sơn 1, P. Bảo An, Khánh Hòa</p>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      Google Maps • www.khoatom.io.vn
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur lg:col-span-5">
                <p className="text-xs font-extrabold tracking-wider text-sky-200 uppercase">
                  {lang === "vi" ? "ĐẦU MỐI TIẾP NHẬN HỒ SƠ MỜI THẦU" : "DIRECT BIDDING DESK"}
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
                    Zalo Kỹ thuật: {settings.phone2}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={`mailto:${settings.email}?subject=${encodeURIComponent("Mời thầu / Yêu cầu báo giá dự án — KHOATOM")}`}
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
                    {lang === "vi" ? "Xuất PDF A4" : "Export PDF A4"}
                  </button>
                  <Link
                    href="/bao-gia#uoc-tinh-nhanh"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    <Calculator className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                    {lang === "vi" ? "Ước tính nhanh" : "Quick Estimator"}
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
