import type { Metadata } from "next";
import type { SiteSettings } from "@prisma/client";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { QuanTriPortalClient } from "@/components/QuanTriPortalClient";
import { getSiteData } from "@/lib/data";
import { isQuanTriAuthenticated } from "@/lib/quan-tri-auth";
import { getQuanTriDashboardData } from "@/lib/quan-tri-data-loader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quản trị Nội bộ — Dashboard Tài liệu & Thuế KHOATOM",
  description:
    "Cổng quản trị tài liệu, quy trình SOP 2026, dòng tiền VAT, hóa đơn và thư viện pháp luật nội bộ KHOATOM.",
  robots: { index: false, follow: false },
};

const FALLBACK_SETTINGS: SiteSettings = {
  id: "main",
  companyName: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
  brandName: "KHOATOM",
  tagline: "Lắp đặt & Bảo trì Điện mặt trời Chuyên nghiệp",
  heroTitleBlue: "ĐIỆN MẶT TRỜI",
  heroTitleRed: "KHOATOM",
  heroSubtitle: "Giải pháp năng lượng sạch toàn diện",
  heroImage: "/hero.png",
  logoUrl: "/logo.jpg",
  phone1: "0856 264 686",
  phone2: "0856 264 686",
  email: "anhkhoa.phr.07@gmail.com",
  address: "Tân Sơn 1, phường Bảo An, tỉnh Khánh Hòa",
  website: "www.khoatom.io.vn",
  hours: "Thứ 2 – Thứ 7: 8:00 – 17:30",
  heroHighlights: "",
  pricingHeroTitle: "",
  pricingHeroSubtitle: "",
  specsHeroTitle: "",
  specsHeroSubtitle: "",
  ctaText: "Nhận tư vấn",
};

export default async function QuanTriPage() {
  const [siteData, authenticated] = await Promise.all([
    getSiteData().catch(() => null),
    isQuanTriAuthenticated(),
  ]);

  const s = siteData?.settings ?? FALLBACK_SETTINGS;
  const navItems = siteData?.navItems ?? [];
  const initialData = authenticated ? getQuanTriDashboardData() : null;

  return (
    <>
      <Header settings={s} navItems={navItems} activeNavLabel="Quản trị" />
      <main id="main-content">
        <QuanTriPortalClient
          initialAuthenticated={authenticated}
          initialData={initialData}
        />
      </main>
      <Footer settings={s} navItems={navItems} />
      <FloatingContact settings={s} />
    </>
  );
}
