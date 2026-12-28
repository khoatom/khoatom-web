import type { Metadata, Viewport } from "next";
import { HashScrollHandler } from "@/components/HashScrollHandler";
import { WindTurbineCursor } from "@/components/WindTurbineCursor";
import { PwaViewportController } from "@/components/PwaViewportController";
import { VisualEffectsController } from "@/components/VisualEffectsController";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#003da5",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "KHOATOM",
  },
  title: {
    default: `${SITE_NAME} – Thi công & bảo trì điện mặt trời Khánh Hòa`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Công ty TNHH TMDV Công nghiệp hóa KHOATOM chuyên thi công, lắp đặt, bảo trì và vệ sinh hệ thống năng lượng mặt trời áp mái, SCADA và hoàn thiện công trình tại Khánh Hòa.",
  keywords: DEFAULT_KEYWORDS,
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} – Thi công & bảo trì điện mặt trời Khánh Hòa`,
    description:
      "Thi công, lắp đặt, bảo trì, vệ sinh pin và sửa inverter hệ thống điện mặt trời tại Khánh Hòa. Khảo sát miễn phí.",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Công ty TNHH TMDV Công nghiệp hóa KHOATOM – Lắp đặt & bảo trì điện mặt trời áp mái Khánh Hòa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} – Thi công & bảo trì điện mặt trời Khánh Hòa`,
    description: "Thi công, bảo trì, vệ sinh pin và giải pháp điện mặt trời trọn gói tại Khánh Hòa.",
    images: ["/hero.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  verification: {
    google: "B7Q3o3ghzuvU2MVPUnBK3zMosvu3EcIuJmd1BYyMwrE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <VisualEffectsController />
        <HashScrollHandler />
        <WindTurbineCursor />
        {children}
        <PwaViewportController />
      </body>
    </html>
  );
}
