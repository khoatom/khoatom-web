import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { PartnerLogosStrip } from "@/components/PartnerLogosStrip";
import { CompanyProfileView, type ProfileCompanySettings } from "@/components/CompanyProfileView";
import { TDC_PROFILE_BUNDLE } from "@/lib/tdc-profile-data";
import { getSiteData } from "@/lib/data";
import { canonical, SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hồ sơ năng lực (HSNL) Công ty TDC – 4 Ngôn ngữ Việt · Anh · Trung · Nga",
  description:
    "Hồ sơ năng lực 4 ngôn ngữ (Việt – Anh – Trung – Nga) của Công ty TNHH Xây dựng Năng lượng Thương mại TDC (MST: 4500629058, VĐL: 9 tỷ VNĐ, 60+ nhân sự, đội máy KOMATSU/Leica/470 kVA, 300+ MWp dự án Solar & 20+ ha đồng muối).",
  alternates: { canonical: canonical("/ho-so-nang-luc-tdc") },
  openGraph: {
    title: `Hồ sơ năng lực Công ty TDC (Thành viên Liên danh) — VI · EN · ZH · RU | ${SITE_NAME}`,
    description:
      "Công ty TNHH Xây dựng Năng lượng Thương mại TDC (TDC TEC CO.,LTD) — VĐL 9 tỷ đồng, đối tác thi công của LILAMA, PowerChina, BIM Group, Vũ Phong Solar, CMX 168 MWp.",
    url: canonical("/ho-so-nang-luc-tdc"),
    images: [{ url: "/images/sketchup/real-bim2-progress.jpg", width: 1200, height: 630, alt: "Hồ sơ năng lực Công ty TDC 2026" }],
  },
};

const TDC_COMPANY_SETTINGS: ProfileCompanySettings = {
  companyName: "CÔNG TY TNHH XÂY DỰNG NĂNG LƯỢNG THƯƠNG MẠI TDC",
  brandName: "TDC",
  phone1: "0933 309 511",
  phone2: "0867 679 511",
  email: "tdccompany85@gmail.com",
  address: "Đường 702, Thôn Khánh Hội, xã Tri Hải, huyện Ninh Hải, tỉnh Ninh Thuận",
  website: "www.khoatom.io.vn/ho-so-nang-luc-tdc",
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

      {s && <Header settings={s} navItems={data?.navItems ?? []} activeNavLabel="HSNL TDC" />}

      <main id="main-content">
        <CompanyProfileView settings={TDC_COMPANY_SETTINGS} profileData={TDC_PROFILE_BUNDLE} />
        <div className="print:hidden">
          <PartnerLogosStrip />
        </div>
      </main>

      {s && (
        <>
          <Footer settings={s} navItems={data?.navItems ?? []} />
          <FloatingContact settings={s} />
        </>
      )}
    </>
  );
}
