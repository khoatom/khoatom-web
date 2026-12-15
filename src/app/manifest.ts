import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KHOATOM – Điện Mặt Trời Áp Mái & Thiết Kế 3D",
    short_name: "KHOATOM",
    description:
      "Ứng dụng Web PWA KHOATOM: Tự tay thiết kế mái nhà năng lượng 3D, ước tính nhanh chi phí – hoàn vốn, xem dự án & giám sát hệ thống điện mặt trời.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#003da5",
    orientation: "any",
    lang: "vi",
    icons: [
      {
        src: "/logo.jpg",
        sizes: "192x192",
        type: "image/jpeg",
        purpose: "any",
      },
      {
        src: "/logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Tự tay thiết kế 3D",
        short_name: "Thiết kế 3D",
        url: "/tu-tay-thiet-ke",
        description: "Xếp pin mặt trời 3D, xem dòng điện & báo giá tức thì",
      },
      {
        name: "Dự án & Áp mái",
        short_name: "Dự án",
        url: "/du-an",
        description: "Xem công trình thực tế & giám sát Lumentree",
      },
      {
        name: "Ước tính & Báo giá",
        short_name: "Báo giá",
        url: "/bao-gia",
        description: "Tính chi phí lắp đặt & thời gian hoàn vốn",
      },
    ],
  };
}
