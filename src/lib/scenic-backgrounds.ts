export interface ScenicBackgroundConfig {
  imageSrc: string;
  alt: string;
  videoSrc?: string;
}

/**
 * Bộ hình nền mờ đặc trưng (Điện mặt trời, Điện gió, Quê hương Khánh Hòa – Ninh Thuận)
 * được chọn lọc từ kho ảnh thực tế P.KH-VT\5. Hinh anh.
 * Mỗi màn hình / tab sử dụng một bối cảnh riêng biệt.
 */
export const SCENIC_BACKGROUNDS = {
  homeHero: {
    imageSrc: "/images/backgrounds/bg-solar-sunset.jpg",
    videoSrc: "/videos/bg-energy-loop.mp4",
    alt: "Hoàng hôn trên cánh đồng Điện mặt trời, Điện gió và quê hương Khánh Hòa",
  },
  tabSectors: {
    imageSrc: "/images/backgrounds/bg-solar-farm-pano.jpg",
    alt: "Toàn cảnh đại dự án Nhà máy Điện mặt trời quy mô lớn",
  },
  tabProjects: {
    imageSrc: "/images/backgrounds/bg-wind-paddy.jpg",
    alt: "Cánh đồng lúa xanh quê hương bên tua-bin Nhà máy Điện gió Đầm Nại",
  },
  tabProcess: {
    imageSrc: "/images/backgrounds/bg-solar-sunset.jpg",
    alt: "Nắng chiều trên trang trại điện mặt trời ven biển Nhơn Hải",
  },
  tabContact: {
    imageSrc: "/images/backgrounds/bg-countryside-twilight.jpg",
    alt: "Ráng chiều bình yên trên dãy núi và trang trại điện gió Thuận Bắc",
  },
  projectsPage: {
    imageSrc: "/images/backgrounds/bg-solar-strings.jpg",
    alt: "Những dãy tấm pin năng lượng mặt trời trải dài tại Nam Trung Bộ",
  },
  builderPage: {
    imageSrc: "/images/backgrounds/bg-coastal-homeland.jpg",
    alt: "Khung cảnh vịnh biển và kiến trúc đô thị xanh Khánh Hòa",
  },
  pricingPage: {
    imageSrc: "/images/backgrounds/bg-solar-rows-gold.jpg",
    alt: "Nắng vàng phản chiếu trên bề mặt các dãy tấm pin năng lượng mặt trời",
  },
  hsnlKhoatom: {
    imageSrc: "/images/backgrounds/bg-solar-substation.jpg",
    alt: "Trạm biến áp nâng áp và nhà máy điện mặt trời đấu nối lưới cao thế",
  },
  hsnlTdc: {
    imageSrc: "/images/backgrounds/bg-salt-wind-coast.jpg",
    alt: "Cánh đồng muối ven biển, đường dây truyền tải và tua-bin điện gió",
  },
  quanTriPortal: {
    imageSrc: "/images/backgrounds/bg-wind-mist.jpg",
    alt: "Tua-bin điện gió trong sương mai trên cánh đồng quê hương",
  },
} as const satisfies Record<string, ScenicBackgroundConfig>;

export type ScenicBackgroundKey = keyof typeof SCENIC_BACKGROUNDS;
