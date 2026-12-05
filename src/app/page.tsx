import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle,
  Cpu,
  Factory,
  Gauge,
  Hammer,
  Home,
  Monitor,
  Phone,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactBox } from "@/components/ContactBox";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { BenefitsSection } from "@/components/BenefitsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { FloatingContact } from "@/components/FloatingContact";
import { HomeHashRedirect } from "@/components/HomeHashRedirect";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { getSiteData, parseHighlights } from "@/lib/data";
import { serviceImageAlt } from "@/lib/imageAlt";
import { canonical } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Thi công & bảo trì điện mặt trời áp mái Khánh Hòa",
  description:
    "KHOATOM thi công, lắp đặt, bảo trì, vệ sinh tấm pin và sửa inverter hệ thống năng lượng mặt trời tại Khánh Hòa, Nha Trang, Cam Ranh.",
  alternates: { canonical: canonical("/") },
};

const serviceIcons: Record<string, ReactNode> = {
  home: <Home className="h-7 w-7" />,
  sun: <Sun className="h-7 w-7" />,
  wrench: <Wrench className="h-7 w-7" />,
  monitor: <Monitor className="h-7 w-7" />,
  sparkles: <Sparkles className="h-7 w-7" />,
  building: <Building2 className="h-7 w-7" />,
  factory: <Factory className="h-7 w-7" />,
  hammer: <Hammer className="h-7 w-7" />,
  zap: <Zap className="h-7 w-7" />,
  shield: <Shield className="h-7 w-7" />,
  cpu: <Cpu className="h-7 w-7" />,
  farm: <Sun className="h-7 w-7" />,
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

const heroFeatureCards = [
  { icon: Sun, title: "NĂNG LƯỢNG", subtitle: "TÁI TẠO" },
  { icon: Shield, title: "HỆ THỐNG", subtitle: "AN TOÀN" },
  { icon: Gauge, title: "GIÁM SÁT", subtitle: "THÔNG MINH" },
  { icon: Settings, title: "VẬN HÀNH", subtitle: "HIỆU QUẢ" },
];

function EmptyDataView({ dbError }: { dbError?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-8 text-center">
      <p className="text-lg font-semibold text-khoatom-blue">Website đang tải dữ liệu…</p>
      <p className="max-w-md text-sm text-gray-600">
        {dbError
          ? "Kết nối cơ sở dữ liệu tạm thời gián đoạn. Vui lòng tải lại trang sau vài giây."
          : "Chưa có dữ liệu trên máy chủ. Liên hệ quản trị để khởi tạo nội dung."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg bg-khoatom-green px-5 py-2 text-sm font-bold text-white">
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
  const heroTitle =
    s.heroTitleBlue.trim().toUpperCase() === s.brandName.trim().toUpperCase()
      ? s.heroTitleRed
      : `${s.heroTitleBlue} ${s.heroTitleRed}`.trim();

  return (
    <>
      <LocalBusinessJsonLd
        name={s.companyName}
        phone={s.phone1}
        email={s.email}
        address={s.address}
      />
      <HomeHashRedirect />
      <Header settings={s} navItems={data.navItems} />

      <section className="relative min-h-[560px] overflow-hidden bg-khoatom-navy text-white md:min-h-[620px]">
        <Image
          src={s.heroImage && s.heroImage !== "/hero.png" ? s.heroImage : "/khoatom-future-hero.png"}
          alt="Thi công và bảo trì hệ thống năng lượng mặt trời KHOATOM tại Khánh Hòa"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061329]/95 via-[#061329]/75 to-[#061329]/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_86%,rgba(0,119,255,0.36),transparent_34%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061329]/85 to-transparent" />

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-12 md:min-h-[620px] lg:py-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-4xl font-black tracking-wide text-white drop-shadow-lg md:text-5xl lg:text-6xl">
              {s.brandName}
            </p>
            <h1 className="mb-5 text-3xl font-black uppercase leading-[1.08] tracking-tight text-red-400 drop-shadow-lg md:text-5xl lg:text-6xl">
              {heroTitle}
            </h1>
            {s.heroSubtitle && (
              <p className="mb-6 max-w-xl text-sm leading-6 text-blue-50 drop-shadow md:text-base">
                {s.heroSubtitle}
              </p>
            )}
            <ul className="mb-7 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm md:text-base">
                  <CheckCircle className="h-5 w-5 shrink-0 text-khoatom-green drop-shadow" />
                  <span className="text-blue-50">{h}</span>
                </li>
              ))}
            </ul>

            <div className="mb-6 flex flex-wrap gap-3">
              <Link
                href="/bao-gia#uoc-tinh-nhanh"
                className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-5 py-3 font-bold text-white shadow-lg transition hover:bg-green-600"
              >
                <Calculator className="h-4 w-4" /> Ước tính chi phí
              </Link>
              <Link
                href="/dich-vu"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-bold text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] transition hover:bg-blue-500"
              >
                Xem giải pháp <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${s.phone1.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/60 bg-white/10 px-5 py-3 font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" /> Liên hệ ngay
              </a>
            </div>

            <div className="grid max-w-xl grid-cols-2 overflow-hidden rounded-xl border border-cyan-300/40 bg-cyan-950/20 shadow-[0_0_28px_rgba(34,211,238,0.25)] backdrop-blur md:grid-cols-4">
              {heroFeatureCards.map(({ icon: Icon, title, subtitle }) => (
                <div
                  key={title}
                  className="flex min-h-20 flex-col items-center justify-center border-cyan-300/30 px-3 py-3 text-center text-cyan-50 odd:border-r md:border-r md:last:border-r-0"
                >
                  <Icon className="mb-1 h-7 w-7 text-cyan-200" />
                  <p className="text-[10px] font-black leading-tight">{title}</p>
                  <p className="text-[10px] font-black leading-tight">{subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-sm leading-7 text-gray-600 md:text-base">
            <strong className="text-khoatom-blue">KHOATOM</strong> chuyên{" "}
            <Link
              href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa"
              className="font-semibold text-khoatom-blue underline decoration-khoatom-green/60 underline-offset-2 hover:text-khoatom-green"
            >
              thi công điện mặt trời Khánh Hòa
            </Link>
            ,{" "}
            <Link
              href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa"
              className="font-semibold text-khoatom-blue underline decoration-khoatom-green/60 underline-offset-2 hover:text-khoatom-green"
            >
              bảo trì điện mặt trời Khánh Hòa
            </Link>
            , vệ sinh tấm pin, hệ thống SCADA và hoàn thiện công trình tại Nha Trang, Cam Ranh và toàn tỉnh.
          </p>
        </div>
      </section>

      <section id="dich-vu-tom-tat" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="section-title mb-10">DỊCH VỤ CỦA CHÚNG TÔI</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.services.map((svc) => (
              <div key={svc.id} className="group flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="relative h-36 bg-gradient-to-br from-blue-100 to-blue-50">
                  {svc.imageUrl ? (
                    <Image
                      src={svc.imageUrl}
                      alt={serviceImageAlt(svc.title, s.brandName)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-khoatom-blue opacity-30">
                      {resolveServiceIcon(svc.icon, svc.title)}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 inline-flex w-fit rounded-lg bg-blue-50 p-2 text-khoatom-blue">
                    {resolveServiceIcon(svc.icon, svc.title)}
                  </div>
                  <h3 className="font-bold text-khoatom-blue">{svc.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-gray-600">{svc.description}</p>
                  <Link href="/dich-vu" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-khoatom-blue hover:underline">
                    Tìm hiểu thêm <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BenefitsSection benefits={data.benefits} />

      <ProjectsShowcase projects={data.projects} brandName={s.brandName} phone={s.phone1} />

      <ProcessSection steps={data.processSteps} />

      <section id="lien-he" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="section-title mb-8">LIÊN HỆ TƯ VẤN</h2>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            <ContactBox settings={s} />
            <GoogleMapEmbed address={s.address} />
          </div>
        </div>
      </section>

      <section id="gioi-thieu" className="scroll-mt-24 bg-khoatom-blue py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-black md:text-3xl">GIỚI THIỆU {s.brandName}</h2>
          <p className="mx-auto mb-2 max-w-2xl text-blue-100">{s.tagline}</p>
          <p className="mx-auto mb-10 max-w-3xl text-sm text-blue-100/90">
            {s.companyName} • MST: 4500670190
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              { icon: Zap, text: "Giải pháp tối ưu – Hiệu quả cao" },
              { icon: Building2, text: "Thi công chuyên nghiệp" },
              { icon: Shield, text: "Vận hành bền vững" },
              { icon: Factory, text: "Đồng hành dài lâu" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="h-6 w-6 text-khoatom-green" />
                <span className="font-semibold">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer settings={s} navItems={data.navItems} />
      <FloatingContact settings={s} />
    </>
  );
}
