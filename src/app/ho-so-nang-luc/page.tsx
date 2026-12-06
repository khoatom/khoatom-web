import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { PartnerLogosStrip } from "@/components/PartnerLogosStrip";
import { CompanyProfileView, type ProfileCompanySettings } from "@/components/CompanyProfileView";
import { getSiteData } from "@/lib/data";
import { canonical, SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hồ sơ năng lực (HSNL) Dự thầu – Company Profile 2026",
  description:
    "Hồ sơ năng lực song ngữ Việt – Anh chính thức của Công ty TNHH TMDV Công nghiệp hóa KHOATOM (MST: 4500670190, e-GP: vn4500670190). Năng lực pháp lý, 42 mã ngành nghề, 21 quy trình SOP, thiết bị đo kiểm, chuẩn HSE và dự án NMĐMT, NMĐG, NMNĐ, áp mái Hybrid.",
  alternates: { canonical: canonical("/ho-so-nang-luc") },
  openGraph: {
    title: `Hồ sơ năng lực (HSNL) 2026 | ${SITE_NAME}`,
    description:
      "Đa dạng · Đa năng · Đáng tin cậy — Hồ sơ năng lực dự thầu & hợp tác chiến lược của KHOATOM (MST 4500670190, e-GP vn4500670190).",
    url: canonical("/ho-so-nang-luc"),
    images: [{ url: "/images/sectors/sector-nmdmt.jpg", width: 1200, height: 630, alt: "Hồ sơ năng lực KHOATOM 2026" }],
  },
};

const FALLBACK_SETTINGS: ProfileCompanySettings = {
  companyName: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
  brandName: "KHOATOM",
  phone1: "0856 264 686",
  phone2: "0345 264 686",
  email: "anhkhoa.phr.07@gmail.com",
  address: "Tân Sơn 1, phường Bảo An, tỉnh Khánh Hòa",
  website: "www.khoatom.io.vn",
  logoUrl: "/logo.jpg",
};

export default async function CompanyProfilePage() {
  let data;
  try {
    data = await getSiteData();
  } catch {
    data = null;
  }

  const s = data?.settings ?? null;
  const profileSettings: ProfileCompanySettings = s
    ? {
        companyName: s.companyName,
        brandName: s.brandName,
        phone1: s.phone1,
        phone2: s.phone2,
        email: s.email,
        address: s.address,
        website: s.website,
        logoUrl: s.logoUrl,
      }
    : FALLBACK_SETTINGS;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: profileSettings.companyName,
    alternateName: "KHOATOM Industrialization Trading Services Co., Ltd",
    url: `${SITE_URL}/ho-so-nang-luc`,
    logo: `${SITE_URL}${profileSettings.logoUrl}`,
    taxID: "4500670190",
    telephone: profileSettings.phone1,
    email: profileSettings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tân Sơn 1, phường Bảo An",
      addressRegion: "Khánh Hòa",
      addressCountry: "VN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {s && <Header settings={s} navItems={data?.navItems ?? []} activeNavLabel="Hồ sơ năng lực" />}

      <main id="main-content">
        <CompanyProfileView settings={profileSettings} />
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
