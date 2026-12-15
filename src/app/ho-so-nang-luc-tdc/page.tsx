import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { CompanyProfileView, type ProfileCompanySettings } from "@/components/CompanyProfileView";
import { TDC_PROFILE_BUNDLE } from "@/lib/tdc-profile-data";
import { getSiteData } from "@/lib/data";
import { canonical, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Đối tác chiến lược — Công ty TNHH Xây dựng Năng lượng Thương mại TDC (4 Ngôn ngữ)",
  description:
    "Hồ sơ năng lực 4 ngôn ngữ (Việt – Anh – Trung – Nga) của Công ty TNHH Xây dựng Năng lượng Thương mại TDC (TDC TEC CO.,LTD, MST: 4500629058) — 60+ nhân sự, đội máy cơ giới KOMATSU / Leica / 470 kVA, 300+ MWp dự án Solar & 20+ ha đồng muối công nghiệp.",
  alternates: { canonical: canonical("/ho-so-nang-luc-tdc") },
  openGraph: {
    title: "Hồ sơ năng lực Công ty TDC (TDC TEC CO.,LTD) — VI · EN · ZH · RU",
    description:
      "Công ty TNHH Xây dựng Năng lượng Thương mại TDC — Kinh nghiệm từ 2014, đối tác thi công của LILAMA, PowerChina, BIM Group, Vũ Phong Solar, CMX 168 MWp.",
    url: canonical("/ho-so-nang-luc-tdc"),
    images: [{ url: "/images/tdc/tdc-hero-sunset-solar.jpg", width: 1200, height: 630, alt: "Hồ sơ năng lực Công ty TDC 2026" }],
  },
};

const TDC_COMPANY_SETTINGS: ProfileCompanySettings = {
  companyName: "CÔNG TY TNHH XÂY DỰNG NĂNG LƯỢNG THƯƠNG MẠI TDC",
  brandName: "TDC",
  phone1: "0933 309 511",
  phone2: "0867 679 511",
  email: "tdccompany85@gmail.com",
  address: "Đường 702, Thôn Khánh Hội, xã Tri Hải, huyện Ninh Hải, tỉnh Ninh Thuận",
  website: "tdccompany85@gmail.com",
  logoUrl: "/logo-tdc.jpg",
};

export default async function TdcCompanyProfilePage() {
  let data;
  try {
    data = await getSiteData();
  } catch {
    data = null;
  }

  const s = data?.settings ?? null;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: TDC_COMPANY_SETTINGS.companyName,
    alternateName: "TDC Trading Energy Construction Company Limited (TDC TEC CO.,LTD)",
    url: `${SITE_URL}/ho-so-nang-luc-tdc`,
    logo: `${SITE_URL}${TDC_COMPANY_SETTINGS.logoUrl}`,
    taxID: "4500629058",
    telephone: TDC_COMPANY_SETTINGS.phone1,
    email: TDC_COMPANY_SETTINGS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Đường 702, Thôn Khánh Hội, xã Tri Hải, huyện Ninh Hải",
      addressRegion: "Ninh Thuận / Khánh Hòa",
      addressCountry: "VN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {s && (
        <div className="print:hidden">
          <Header settings={s} navItems={data?.navItems ?? []} activeNavLabel="Đối tác chiến lược" />
        </div>
      )}

      <main id="main-content">
        <CompanyProfileView settings={TDC_COMPANY_SETTINGS} profileData={TDC_PROFILE_BUNDLE} />
      </main>

      {s && (
        <div className="print:hidden">
          <Footer settings={s} navItems={data?.navItems ?? []} />
          <FloatingContact settings={s} />
        </div>
      )}
    </>
  );
}
