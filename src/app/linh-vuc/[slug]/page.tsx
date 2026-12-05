import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { ServiceJsonLd } from "@/components/ServiceJsonLd";
import { getSiteData } from "@/lib/data";
import { ENERGY_SECTORS, getEnergySectorBySlug } from "@/lib/rooftop-systems";
import { canonical, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export function generateStaticParams() {
  return ENERGY_SECTORS.filter((s) => s.href.startsWith("/linh-vuc/")).map((s) => ({
    slug: s.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getEnergySectorBySlug(slug);
  if (!sector) {
    return { title: "Lĩnh vực hoạt động" };
  }
  return {
    title: sector.title,
    description: sector.summary,
    alternates: { canonical: canonical(`/linh-vuc/${sector.id}`) },
    openGraph: {
      title: `${sector.title} | KHOATOM`,
      description: sector.summary,
      images: [{ url: sector.imageUrl, width: 1200, height: 675, alt: sector.imageAlt }],
    },
  };
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getEnergySectorBySlug(slug);
  if (!sector) notFound();

  const data = await getSiteData();
  const s = data.settings;
  const phone1 = s?.phone1 || "0856 264 686";
  const phone2 = s?.phone2 || "0345 264 686";
  const phoneClean = phone1.replace(/[^\d+]/g, "");
  const zaloClean = phone2.replace(/[^\d]/g, "");
  const otherSectors = ENERGY_SECTORS.filter((item) => item.id !== sector.id);

  return (
    <>
      <ServiceJsonLd
        name={sector.title}
        description={sector.summary}
        serviceType={sector.badge}
        url={`${SITE_URL}/linh-vuc/${sector.id}`}
        providerName={s?.companyName || "CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA KHOATOM"}
        phone={phone1}
        areaServed={["Khánh Hòa", "Ninh Thuận", "Bình Thuận", "Tây Nguyên", "Nam Trung Bộ"]}
      />

      {s && <Header settings={s} navItems={data.navItems} activeNavLabel="Dịch vụ" />}

      <main id="main-content">
        {/* Hero riêng biệt cho từng lĩnh vực — hình ảnh đúng ngành nghề & kỹ sư Việt Nam */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#0a1d42] via-[#0f2f6b] to-[#0a3d4a] py-12 text-white lg:py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-blue-200">
              <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                Trang chủ
              </Link>
              <span>/</span>
              <Link href="/#linh-vuc-nang-luong" className="hover:text-white">
                Lĩnh vực năng lượng
              </Link>
              <span>/</span>
              <span className="font-bold text-emerald-300">{sector.code}</span>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                  {sector.code} • {sector.badge}
                </span>
                <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-4xl">
                  {sector.title}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">
                  {sector.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-blue-50">
                  {sector.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`tel:${phoneClean}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-khoatom-green px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-green-600"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    Tư vấn kỹ thuật {phone1}
                  </a>
                  <a
                    href={`https://zalo.me/${zaloClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Nhắn Zalo nhận hồ sơ năng lực
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
                  <Image
                    src={sector.imageUrl}
                    alt={sector.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4 chỉ số nổi bật riêng của lĩnh vực */}
            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {sector.typicalMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur"
                >
                  <p className="text-xs font-medium text-blue-200">{m.label}</p>
                  <p className="mt-1 text-base font-black text-white sm:text-lg">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tổng quan chuyên sâu & Hạng mục triển khai chi tiết */}
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-4xl space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <h2 className="text-2xl font-black text-slate-900">
                Tổng quan năng lực triển khai — {sector.shortTitle}
              </h2>
              {sector.detailedOverview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {sector.scopeGroups.map((group, idx) => (
                <article
                  key={group.title}
                  className="flex flex-col rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 shadow-xs"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-khoatom-blue text-sm font-black text-white">
                      0{idx + 1}
                    </span>
                    <ClipboardCheck className="h-5 w-5 text-khoatom-blue/70" aria-hidden />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{group.title}</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-khoatom-green" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Tiêu chuẩn kỹ thuật & Cam kết HSE */}
            <div className="mt-10 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-khoatom-blue">
                <ShieldCheck className="h-5 w-5" aria-hidden />
                <h2 className="text-lg font-black">Quy chuẩn, Tiêu chuẩn kỹ thuật &amp; An toàn áp dụng</h2>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {sector.standards.map((std) => (
                  <div
                    key={std}
                    className="flex items-start gap-2 rounded-xl border border-blue-100 bg-white p-3.5 text-xs font-semibold text-slate-700 shadow-xs sm:text-sm"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-khoatom-blue" aria-hidden />
                    <span>{std}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Khám phá các lĩnh vực khác của KHOATOM */}
        <section className="border-t border-slate-200 bg-slate-50/70 py-14">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="mb-6 text-center text-xl font-black text-slate-900 sm:text-2xl">
              Các lĩnh vực kỹ thuật &amp; năng lượng khác của KHOATOM
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {otherSectors.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-khoatom-blue hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] bg-slate-900">
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 20vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-khoatom-blue/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {item.code}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-khoatom-blue">
                      {item.shortTitle}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[11px] font-bold text-khoatom-blue">
                      Xem chi tiết <ArrowRight className="h-3 w-3" aria-hidden />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {s && (
        <>
          <Footer settings={s} navItems={data.navItems} />
          <FloatingContact settings={s} />
        </>
      )}
    </>
  );
}
