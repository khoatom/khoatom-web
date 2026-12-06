import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Factory,
  Gauge,
  Hammer,
  Home,
  MapPin,
  Monitor,
  Phone,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactBox } from "@/components/ContactBox";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { AnimatedHeroBackground } from "@/components/AnimatedHeroBackground";
import { BenefitsSection } from "@/components/BenefitsSection";
import { EnergySectorsSection } from "@/components/EnergySectorsSection";
import { PartnerLogosStrip } from "@/components/PartnerLogosStrip";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { RooftopLumentreeShowcase } from "@/components/RooftopLumentreeShowcase";
import { SolarOperationSimulator24h } from "@/components/SolarOperationSimulator24h";
import { FloatingContact } from "@/components/FloatingContact";
import { HomeHashRedirect } from "@/components/HomeHashRedirect";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { ServiceJsonLd } from "@/components/ServiceJsonLd";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { getSiteData, parseHighlights } from "@/lib/data";
import { serviceImageAlt } from "@/lib/imageAlt";
import { canonical, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Thi công & bảo trì điện mặt trời áp mái Khánh Hòa",
  description:
    "KHOATOM thi công, lắp đặt, bảo trì, vệ sinh tấm pin, giám sát SCADA và sửa inverter hệ thống năng lượng mặt trời áp mái tại Khánh Hòa, Nha Trang, Cam Ranh. Khảo sát miễn phí.",
  alternates: { canonical: canonical("/") },
};

const serviceIcons: Record<string, ReactNode> = {
  home: <Home className="h-6 w-6" aria-hidden />,
  sun: <Sun className="h-6 w-6" aria-hidden />,
  wrench: <Wrench className="h-6 w-6" aria-hidden />,
  monitor: <Monitor className="h-6 w-6" aria-hidden />,
  sparkles: <Sparkles className="h-6 w-6" aria-hidden />,
  building: <Building2 className="h-6 w-6" aria-hidden />,
  factory: <Factory className="h-6 w-6" aria-hidden />,
  hammer: <Hammer className="h-6 w-6" aria-hidden />,
  zap: <Zap className="h-6 w-6" aria-hidden />,
  shield: <Shield className="h-6 w-6" aria-hidden />,
  cpu: <Cpu className="h-6 w-6" aria-hidden />,
  farm: <Sun className="h-6 w-6" aria-hidden />,
};

function resolveServiceIcon(iconKey: string, title: string): ReactNode {
  const t = title.toLowerCase();
  if (iconKey && iconKey !== "home" && serviceIcons[iconKey]) return serviceIcons[iconKey];
  if (t.includes("mặt trời") || t.includes("solar")) return serviceIcons.sun;
  if (t.includes("scada") || t.includes("giám sát")) return serviceIcons.monitor;
  if (t.includes("vệ sinh")) return serviceIcons.sparkles;
  if (t.includes("muối") || t.includes("hạ tầng")) return serviceIcons.factory;
  if (t.includes("hoàn thiện")) return serviceIcons.building;
  if (t.includes("sửa chữa")) return serviceIcons.hammer;
  if (t.includes("vận hành") || t.includes("bảo trì")) return serviceIcons.wrench;
  return serviceIcons[iconKey] || serviceIcons.home;
}

function resolveServiceHref(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("bảo trì") || t.includes("vệ sinh") || t.includes("sửa chữa")) {
    return "/thi-cong-bao-tri-dien-mat-troi-khanh-hoa";
  }
  if (t.includes("lắp đặt") || t.includes("áp mái")) {
    return "/lap-dat-dien-mat-troi-khanh-hoa";
  }
  if (t.includes("giám sát") || t.includes("scada")) {
    return "/ap-mai";
  }
  return "/dich-vu";
}

function resolveServiceFallbackImage(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("giám sát") || t.includes("scada")) return "/images/sectors/sector-scada-om.jpg";
  if (t.includes("bảo trì") || t.includes("vệ sinh") || t.includes("sửa chữa")) {
    return "/images/sectors/sector-cleaning-testing.jpg";
  }
  if (t.includes("farm") || t.includes("nhà máy") || t.includes("nmdmt")) {
    return "/images/sectors/sector-nmdmt.jpg";
  }
  if (t.includes("gió") || t.includes("muối")) return "/images/sectors/sector-nmdg.jpg";
  if (t.includes("nhiệt điện") || t.includes("thủy điện") || t.includes("trạm")) {
    return "/images/sectors/sector-nmnd-nmtd.jpg";
  }
  return "/images/sectors/sector-rooftop-hybrid.jpg";
}

function toReadableHeading(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  // Chuyển dòng ALL-CAPS quá dài sang dạng câu dễ đọc hơn nhưng vẫn giữ nguyên thương hiệu/từ viết tắt
  const isAllUpper = trimmed === trimmed.toUpperCase() && trimmed.length > 14;
  if (!isAllUpper) return trimmed;
  const lower = trimmed.toLowerCase();
  const sentence = lower.charAt(0).toUpperCase() + lower.slice(1);
  return sentence
    .replace(/\bkhoatom\b/gi, "KHOATOM")
    .replace(/\bscada\b/gi, "SCADA")
    .replace(/\bevn\b/gi, "EVN");
}

const heroTrustPillars = [
  { icon: Sun, title: "Năng lượng tái tạo", desc: "Tấm pin Tier 1 hiệu suất cao" },
  { icon: Shield, title: "An toàn tiêu chuẩn", desc: "Thiết kế đúng chuẩn IEC / TCVN" },
  { icon: Gauge, title: "Giám sát thông minh", desc: "Theo dõi sản lượng 24/7 online" },
  { icon: Settings, title: "Vận hành hiệu quả", desc: "Bảo trì O&M chủ động tại chỗ" },
];

const SERVICE_AREAS = [
  "TP. Nha Trang",
  "TP. Cam Ranh",
  "TX. Ninh Hòa",
  "Huyện Cam Lâm",
  "Huyện Diên Khánh",
  "Huyện Vạn Ninh",
  "Khánh Sơn & Khánh Vĩnh",
  "Ninh Thuận & Nam Trung Bộ",
];

const HOME_FAQS = [
  {
    question: "Chi phí lắp đặt điện mặt trời áp mái tại Khánh Hòa khoảng bao nhiêu?",
    answer:
      "Với hộ gia đình (5–10 kWp hòa lưới hoặc Hybrid có lưu trữ), tổng mức đầu tư thường từ 65 đến 185 triệu đồng tùy cấu hình pin lưu trữ và hãng Inverter. Với nhà xưởng 3 pha (50–500 kWp), suất đầu tư tối ưu hơn nhiều và có thể ước tính nhanh trực tiếp tại mục Báo giá trên website.",
  },
  {
    question: "Lắp điện mặt trời ở Khánh Hòa bao lâu thì hoàn vốn?",
    answer:
      "Khánh Hòa là một trong những địa phương có số giờ nắng cao nhất cả nước (trung bình 4,5–5,2 giờ nắng đỉnh/ngày). Hệ thống điện mặt trời áp mái cho nhà xưởng và cơ sở kinh doanh thường hoàn vốn sau 3–4,5 năm, còn hộ gia đình khoảng 4–5,5 năm, trong khi tuổi thọ tấm pin lên tới 25+ năm.",
  },
  {
    question: "Hệ thống lắp gần biển Khánh Hòa có bị ăn mòn muối không?",
    answer:
      "KHOATOM sử dụng khung nhôm anod chống ăn mòn, bu-lông inox 304/316, tủ điện đạt chuẩn IP65 trở lên và thiết kế tiếp địa – chống sét lan truyền đúng TCVN. Ngoài ra, chúng tôi có dịch vụ vệ sinh tấm pin & bảo trì O&M định kỳ giúp duy trì sản lượng ổn định nhiều năm.",
  },
  {
    question: "KHOATOM có hỗ trợ khảo sát mái và lập phương án miễn phí không?",
    answer:
      "Có. Đội ngũ kỹ sư KHOATOM tại Khánh Hòa trực tiếp khảo sát kết cấu mái, đo đạc hướng nắng, phân tích hóa đơn điện 3 tháng gần nhất và gửi bảng mô phỏng sản lượng – dòng tiền hoàn vốn 10 năm hoàn toàn miễn phí trước khi khách hàng quyết định.",
  },
];

function EmptyDataView({ dbError }: { dbError?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-8 text-center">
      <p className="text-lg font-semibold text-khoatom-blue">Website đang tải dữ liệu…</p>
      <p className="max-w-md text-sm text-slate-600">
        {dbError
          ? "Kết nối cơ sở dữ liệu tạm thời gián đoạn. Vui lòng tải lại trang sau vài giây."
          : "Chưa có dữ liệu trên máy chủ. Liên hệ quản trị để khởi tạo nội dung."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg bg-khoatom-blue px-5 py-2 text-sm font-bold text-white">
          Tải lại trang chủ
        </Link>
        <Link href="/dich-vu" className="rounded-lg border px-5 py-2 text-sm font-semibold text-khoatom-blue">
          Dịch vụ
        </Link>
        <Link href="/bao-gia" className="rounded-lg border px-5 py-2 text-sm font-semibold text-khoatom-blue">
          Báo giá
        </Link>
      </div>
    </div>
  );
}

export default async function HomePage() {
  let data;
  try {
    data = await getSiteData();
  } catch {
    return <EmptyDataView dbError />;
  }

  if (!data.settings) {
    return <EmptyDataView />;
  }

  const s = data.settings;
  const highlights = parseHighlights(s.heroHighlights);
  const phoneClean = s.phone1.replace(/[^\d+]/g, "");

  const isDefaultHeroTitle =
    s.heroTitleBlue.trim().toLowerCase().includes("điện mặt trời") &&
    s.heroTitleRed.trim().toLowerCase().includes("năng lượng bền vững");

  const heroPrimaryLine =
    s.heroTitleBlue.trim().toUpperCase() === s.brandName.trim().toUpperCase()
      ? toReadableHeading(s.heroTitleRed)
      : toReadableHeading(s.heroTitleBlue);
  const heroSecondaryLine =
    s.heroTitleBlue.trim().toUpperCase() === s.brandName.trim().toUpperCase()
      ? ""
      : toReadableHeading(s.heroTitleRed);

  const heroImageSrc =
    s.heroImage && s.heroImage !== "/khoatom-future-hero.png" ? s.heroImage : "/hero.png";

  return (
    <>
      <LocalBusinessJsonLd
        name={s.companyName}
        phone={s.phone1}
        email={s.email}
        address={s.address}
      />
      <ServiceJsonLd
        name="Thi công, lắp đặt và bảo trì điện mặt trời áp mái Khánh Hòa"
        description="Tư vấn, thiết kế, lắp đặt, vệ sinh tấm pin, giám sát SCADA và bảo trì O&M hệ thống điện mặt trời áp mái cho doanh nghiệp, nhà xưởng và hộ gia đình tại Khánh Hòa."
        serviceType="Solar Energy System Installation & Maintenance"
        url={SITE_URL}
        providerName={s.companyName}
        phone={s.phone1}
        areaServed={["Khánh Hòa", "Nha Trang", "Cam Ranh", "Cam Lâm", "Ninh Hòa", "Diên Khánh"]}
      />
      <FaqJsonLd faqs={HOME_FAQS} />
      <HomeHashRedirect />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-khoatom-blue focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        Chuyển tới nội dung chính
      </a>

      <Header settings={s} navItems={data.navItems} />

      <main id="main-content">
        {/* HERO SECTION — Nền động năng lượng SVG, sáng rõ, chuẩn LCP & SEO */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#eef5ff] via-white to-[#ecfdf5]/80"
        >
          <AnimatedHeroBackground />

          <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-12 lg:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Cột trái: Nội dung chính & CTA */}
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold tracking-wide text-khoatom-blue shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-khoatom-green" aria-hidden />
                  <span>{s.brandName} • ĐIỆN MẶT TRỜI &amp; HẠ TẦNG NĂNG LƯỢNG KHÁNH HÒA</span>
                </div>

                <h1
                  id="hero-heading"
                  className="text-3xl font-black leading-[1.16] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem]"
                >
                  {isDefaultHeroTitle ? (
                    <>
                      <span className="block">Giải pháp Điện mặt trời áp mái</span>
                      <span className="mt-1 block text-khoatom-blue">&amp; Năng lượng bền vững</span>
                      <span className="mt-1 block text-khoatom-blue">
                        cho Hộ gia đình <span className="text-khoatom-green">+</span> Doanh nghiệp
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block">{heroPrimaryLine}</span>
                      {heroSecondaryLine && (
                        <span className="mt-1.5 block text-khoatom-blue">{heroSecondaryLine}</span>
                      )}
                    </>
                  )}
                </h1>

                {s.heroSubtitle && (
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 lg:text-[1.0625rem]">
                    {s.heroSubtitle}
                  </p>
                )}

                {highlights.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Ưu điểm nổi bật">
                    {highlights.map((h) => (
                      <li
                        key={h}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-khoatom-green" aria-hidden />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/bao-gia#uoc-tinh-nhanh"
                    className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-900/15 transition hover:bg-khoatom-navy sm:text-base"
                  >
                    <Calculator className="h-4 w-4" aria-hidden />
                    Ước tính chi phí ngay
                  </Link>
                  <Link
                    href="/dich-vu"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-xs transition hover:border-khoatom-blue hover:text-khoatom-blue sm:text-base"
                  >
                    Xem giải pháp
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <a
                    href={`tel:${phoneClean}`}
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-khoatom-green transition hover:bg-emerald-50 sm:text-base"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    {s.phone1}
                  </a>
                </div>
              </div>

              {/* Cột phải: Ảnh công trình điện mặt trời thực tế với hiệu ứng chuyển động mượt */}
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xl shadow-slate-900/10">
                    <Image
                      src={heroImageSrc}
                      alt="Hệ thống điện mặt trời áp mái do KHOATOM thiết kế và thi công tại Khánh Hòa"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 44vw"
                      className="animate-ken-burns object-cover"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/70 to-transparent"
                    />
                    <Link
                      href="/ap-mai"
                      className="animate-float-gentle absolute top-3 right-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/75 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg backdrop-blur transition hover:bg-emerald-700"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                      </span>
                      Giám sát Lumentree 24/7
                    </Link>
                    <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/75 px-3 py-1 backdrop-blur">
                        <MapPin className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
                        Khảo sát miễn phí tại Khánh Hòa
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-khoatom-green/90 px-3 py-1 backdrop-blur">
                        <Award className="h-3.5 w-3.5" aria-hidden />
                        Bảo hành 25 năm
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 trụ cột năng lực nằm gọn trong khung nhìn above-the-fold */}
            <div className="mt-8 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-4 lg:gap-4">
              {heroTrustPillars.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white/90 p-3.5 shadow-xs backdrop-blur"
                >
                  <div className="rounded-lg bg-blue-50 p-2 text-khoatom-blue">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 sm:text-sm">{title}</p>
                    <p className="mt-0.5 text-xs leading-snug text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DẢI ĐIỀU HƯỚNG SEO ĐỊA PHƯƠNG KHÁNH HÒA (Internal Linking chuẩn mực, không trùng anchor) */}
        <section aria-label="Chuyên môn và khu vực phục vụ" className="border-b border-slate-100 bg-white py-6">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <p className="text-sm leading-7 text-slate-600 md:text-[0.95rem]">
              <strong className="font-bold text-slate-900">{s.companyName}</strong> chuyên{" "}
              <Link
                href="/lap-dat-dien-mat-troi-khanh-hoa"
                className="font-semibold text-khoatom-blue underline decoration-blue-300 underline-offset-4 transition hover:text-khoatom-green"
              >
                lắp đặt điện mặt trời Khánh Hòa
              </Link>
              ,{" "}
              <Link
                href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa"
                className="font-semibold text-khoatom-blue underline decoration-blue-300 underline-offset-4 transition hover:text-khoatom-green"
              >
                thi công &amp; bảo trì điện mặt trời O&amp;M
              </Link>
              , vệ sinh tấm pin, giám sát SCADA và{" "}
              <Link
                href="/bao-gia"
                className="font-semibold text-khoatom-blue underline decoration-blue-300 underline-offset-4 transition hover:text-khoatom-green"
              >
                báo giá hệ thống năng lượng mặt trời
              </Link>{" "}
              tại Nha Trang, Cam Ranh, Ninh Hòa và khu vực Nam Trung Bộ.
            </p>
          </div>
        </section>

        {/* DẢI LOGO THƯƠNG HIỆU INVERTER & TẤM PIN MẶT TRỜI TIER 1 */}
        <PartnerLogosStrip />

        {/* LĨNH VỰC QUẢN LÝ VẬN HÀNH ĐA NĂNG LƯỢNG (NMĐMT · NMĐG · NMNĐ · NMTĐ · SCADA) */}
        <EnergySectorsSection />

        {/* HỆ THỐNG ÁP MÁI ĐÃ LẮP ĐẶT & GIÁM SÁT TRỰC QUAN LUMENTREE (HÌNH ĐỘNG LUỒNG ĐIỆN) */}
        <RooftopLumentreeShowcase compact />

        {/* MÔ PHỎNG TRỰC QUAN 24H (HÒA LƯỚI / HYBRID CHỐNG MẤT ĐIỆN / ĐỘC LẬP OFF-GRID) */}
        <SolarOperationSimulator24h />

        {/* DỊCH VỤ CỦA CHÚNG TÔI */}
        <section
          id="dich-vu-tom-tat"
          aria-labelledby="services-heading"
          className="section-auto scroll-mt-24 bg-white py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-12 text-center">
              <span className="section-eyebrow">Giải pháp trọn gói</span>
              <h2 id="services-heading" className="section-title">
                Dịch vụ điện mặt trời &amp; kỹ thuật của {s.brandName}
              </h2>
              <p className="section-subtitle">
                Đồng hành từ khảo sát, thiết kế cấu hình tối ưu đến thi công nghiệm thu và bảo trì dài hạn
                cho doanh nghiệp, nhà xưởng và hộ gia đình.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.services.map((svc) => {
                const detailHref = resolveServiceHref(svc.title);
                const svcImage = svc.imageUrl || resolveServiceFallbackImage(svc.title);
                return (
                  <article
                    key={svc.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      <Image
                        src={svcImage}
                        alt={serviceImageAlt(svc.title, s.brandName)}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-2.5 left-2.5 rounded-xl bg-white/90 p-2 text-khoatom-blue shadow-sm backdrop-blur">
                        {resolveServiceIcon(svc.icon, svc.title)}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold leading-snug text-slate-900 group-hover:text-khoatom-blue">
                        {svc.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{svc.description}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <Link
                          href={detailHref}
                          aria-label={`Xem chi tiết dịch vụ ${svc.title}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-khoatom-blue transition hover:text-khoatom-green"
                        >
                          Xem chi tiết
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* LỢI ÍCH VƯỢT TRỘI */}
        <BenefitsSection benefits={data.benefits} />

        {/* DỰ ÁN TIÊU BIỂU */}
        <ProjectsShowcase projects={data.projects} brandName={s.brandName} phone={s.phone1} />

        {/* QUY TRÌNH BẢO TRÌ & THI CÔNG */}
        <ProcessSection steps={data.processSteps} />

        {/* BANNER CTA CHUYỂN ĐỔI — Dẫn trực tiếp vào công cụ ước tính 30 giây */}
        <section aria-labelledby="cta-estimator-heading" className="section-auto bg-white py-14">
          <div className="mx-auto max-w-7xl px-4">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-khoatom-navy via-khoatom-blue to-[#0b4bb8] px-6 py-10 text-white shadow-xl sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:px-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl"
              />
              <div className="relative max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Công cụ tính toán miễn phí v2.0
                </p>
                <h2 id="cta-estimator-heading" className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
                  Ước tính công suất, chi phí &amp; hoàn vốn chỉ trong 30 giây
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100 sm:text-base">
                  Hỗ trợ đầy đủ điện sinh hoạt gia đình, hộ kinh doanh và điện sản xuất 3 pha nhà xưởng theo
                  biểu giá EVN mới nhất — xuất ngay báo giá PDF chuyên nghiệp.
                </p>
              </div>
              <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
                <Link
                  href="/bao-gia#uoc-tinh-nhanh"
                  className="inline-flex items-center gap-2 rounded-xl bg-khoatom-green px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-green-600 sm:text-base"
                >
                  <Calculator className="h-4 w-4" aria-hidden />
                  Tính toán ngay
                </Link>
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20 sm:text-base"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {s.phone1}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CÂU HỎI THƯỜNG GẶP (FAQ CHUẨN SEO — Native <details> accessible 100%) */}
        <section
          id="cau-hoi-thuong-gap"
          aria-labelledby="faq-heading"
          className="section-auto scroll-mt-24 border-y border-slate-100 bg-slate-50/70 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-10 text-center">
              <span className="section-eyebrow">Giải đáp kỹ thuật &amp; đầu tư</span>
              <h2 id="faq-heading" className="section-title">
                Câu hỏi thường gặp về điện mặt trời tại Khánh Hòa
              </h2>
              <p className="section-subtitle">
                Những thông tin quan trọng giúp chủ đầu tư và hộ gia đình ra quyết định chính xác trước khi lắp đặt.
              </p>
            </div>

            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  name="khoatom-faq"
                  open={idx === 0}
                  className="faq-item group rounded-2xl border border-slate-200/90 bg-white shadow-xs transition open:border-blue-200 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 select-none sm:px-6 sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="faq-chevron h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:text-khoatom-blue"
                      aria-hidden
                    />
                  </summary>
                  <div className="border-t border-slate-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* LIÊN HỆ TƯ VẤN & BẢN ĐỒ */}
        <section
          id="lien-he"
          aria-labelledby="contact-heading"
          className="section-auto scroll-mt-24 bg-white py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-10 text-center">
              <span className="section-eyebrow">Khảo sát &amp; tư vấn miễn phí</span>
              <h2 id="contact-heading" className="section-title">
                Liên hệ đội ngũ kỹ sư {s.brandName}
              </h2>
              <p className="section-subtitle">
                Gọi trực tiếp hoặc nhắn Zalo để được tư vấn cấu hình phù hợp và đặt lịch khảo sát hiện trường.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
              <ContactBox settings={s} />
              <GoogleMapEmbed address={s.address} />
            </div>
          </div>
        </section>

        {/* GIỚI THIỆU DOANH NGHIỆP & KHU VỰC PHỤC VỤ (E-E-A-T & Local SEO) */}
        <section
          id="gioi-thieu"
          aria-labelledby="about-heading"
          className="section-auto scroll-mt-24 bg-gradient-to-b from-khoatom-navy to-[#081736] py-16 text-white"
        >
          <div className="mx-auto max-w-6xl px-4 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-100">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
              Về doanh nghiệp
            </span>
            <h2 id="about-heading" className="text-2xl font-black tracking-tight md:text-3xl">
              {s.companyName}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-blue-100">{s.tagline}</p>
            <p className="mx-auto mt-1.5 text-xs font-medium text-blue-200/80 sm:text-sm">
              Mã số thuế: 4500670190 • Địa chỉ: {s.address}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Zap, text: "Giải pháp tối ưu – Hiệu quả cao" },
                { icon: Building2, text: "Thi công chuẩn kỹ thuật" },
                { icon: Shield, text: "Vận hành an toàn bền vững" },
                { icon: Factory, text: "Đồng hành O&M dài lâu" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-semibold text-white"
                >
                  <Icon className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-200/80">
                Khu vực thi công &amp; bảo trì trọng điểm
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-blue-100"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={s} navItems={data.navItems} />
      <FloatingContact settings={s} />
    </>
  );
}
