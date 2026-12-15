import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactBox } from "@/components/ContactBox";
import { QuickEstimator } from "@/components/QuickEstimator";
import { PricingPageClient } from "@/components/PricingPageClient";
import { SolarOperationSimulator24h } from "@/components/SolarOperationSimulator24h";
import { FloatingContact } from "@/components/FloatingContact";
import { getSiteData } from "@/lib/data";
import { loadCalculatorParams } from "@/lib/calculator-params";
import { canonical } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Báo giá thi công & lắp đặt điện mặt trời",
  description:
    "Bảng báo giá lắp đặt điện mặt trời áp mái và công cụ ước tính nhanh. KHOATOM tư vấn công suất, pin lưu trữ và chi phí thi công tại Khánh Hòa.",
  alternates: { canonical: canonical("/bao-gia") },
};

const trustItems = [
  "Thiết bị chính hãng CO/CQ 100%",
  "Bảo hành / bảo trì lắp đặt 02 năm",
  "Hỗ trợ bảo hành theo Nhà sản xuất",
  "Kiểm tra, khắc phục & sửa chữa theo yêu cầu",
  "Giám sát online 24/7",
];

export default async function BaoGiaPage() {
  const [data, calculatorParams] = await Promise.all([getSiteData(), loadCalculatorParams()]);
  if (!data.settings) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-gray-600">Không tải được dữ liệu. Vui lòng thử lại sau.</p>
        <Link href="/" className="font-semibold text-khoatom-blue">
          Về trang chủ
        </Link>
      </div>
    );
  }
  const s = data.settings;

  return (
    <>
      <Header settings={s} navItems={data.navItems} />

      <section className="relative min-h-[320px]">
        <Image src={s.heroImage} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-14">
          <h1 className="text-3xl font-black text-khoatom-blue md:text-4xl">
            {s.pricingHeroTitle.includes("lắp đặt") ? (
              <>
                {s.pricingHeroTitle.split("lắp đặt")[0]}
                <span className="text-khoatom-red">lắp đặt{s.pricingHeroTitle.split("lắp đặt")[1]}</span>
              </>
            ) : (
              s.pricingHeroTitle
            )}
          </h1>
          <p className="mt-2 text-gray-600">{s.pricingHeroSubtitle}</p>
          <ul className="mt-6 flex flex-wrap gap-4">
            {[
              "Tiết kiệm đến 95% tiền điện",
              "Hoàn vốn 3–5 năm",
              "Bảo hành/bảo trì lắp đặt 02 năm · Hỗ trợ BH theo NSX",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle className="h-4 w-4 text-khoatom-green" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <PricingPageClient packages={data.pricingPackages} comparisonRows={data.comparisonRows} />
            </div>
            <div className="space-y-6 lg:col-span-4">
              <QuickEstimator params={calculatorParams} />
              <ContactBox settings={s} title="Liên hệ tư vấn & Báo giá" />
            </div>
          </div>
        </div>
      </section>

      <SolarOperationSimulator24h compact />

      <section className="border-t bg-gray-50 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-6 px-4">
          {trustItems.map((t) => (
            <div key={t} className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <CheckCircle className="h-5 w-5 text-khoatom-green" />
              {t}
            </div>
          ))}
        </div>
      </section>

      <Footer settings={s} navItems={data.navItems} />
      <FloatingContact settings={s} />
    </>
  );
}
