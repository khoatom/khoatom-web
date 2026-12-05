import { SITE_URL } from "@/lib/seo";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

type Props = {
  name: string;
  phone: string;
  email: string;
  address: string;
};

export function LocalBusinessJsonLd({ name, phone, email, address }: Props) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpg`,
    image: `${SITE_URL}/hero.png`,
    telephone: phone,
    email,
    taxID: "4500670190",
    priceRange: "$$",
    openingHours: "Mo-Sa 08:00-17:30",
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressRegion: "Khánh Hòa",
      addressCountry: "VN",
    },
    areaServed: ["Khánh Hòa", "Nha Trang", "Cam Ranh", "Cam Lâm", "Ninh Hòa", "Diên Khánh", "Vạn Ninh", "Phan Rang"],
    description:
      "Công ty TNHH TMDV Công nghiệp hóa KHOATOM chuyên thi công, lắp đặt, bảo trì, vệ sinh tấm pin và hệ thống SCADA điện mặt trời áp mái tại Khánh Hòa.",
    sameAs: [SITE_URL, GOOGLE_MAPS_URL],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
