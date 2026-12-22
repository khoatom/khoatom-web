import type { Project } from "@prisma/client";

export type ProjectCategoryKey = "all" | "solar" | "wind" | "rooftop-ci" | "rooftop-home";

export interface ProjectSlideImage {
  url: string;
  caption: string;
}

export interface UnifiedProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategoryKey, "all">;
  categoryLabel: string;
  location: string;
  capacity: string;
  scope: string;
  images: ProjectSlideImage[];
  videoUrl: string | null;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: { key: ProjectCategoryKey; label: string }[] = [
  { key: "all", label: "Tất cả dự án" },
  { key: "solar", label: "Solar Farm & SCADA" },
  { key: "wind", label: "Điện gió & Nhà máy điện" },
  { key: "rooftop-ci", label: "Áp mái DN & Trạm sạc" },
  { key: "rooftop-home", label: "Áp mái Gia đình & Hybrid" },
];

const CURATED_FLAGSHIP_PROJECTS: UnifiedProject[] = [
  {
    id: "unified-solar-sm31-bim2",
    title: "NMĐMT Sơn Mỹ 3.1 (50 MWp) & Tổ hợp BIM 2 – Adani · Mỹ Sơn",
    category: "solar",
    categoryLabel: "Solar Farm & SCADA",
    location: "Sơn Mỹ · Ninh Thuận · Nam Trung Bộ",
    capacity: "50 – 250 MWp",
    scope:
      "Vệ sinh tấm pin PV quy mô lớn, siết bu-lông khung giàn A01–A18, quét nhiệt FLIR phát hiện Hotspot, kiểm tra trạm biến áp nâng áp 110kV và bảo dưỡng hệ thống O&M chuẩn EVN.",
    featured: true,
    videoUrl: null,
    images: [
      {
        url: "/images/projects/bim2-adani-pano.jpg",
        caption: "Toàn cảnh Flycam cánh đồng pin BIM 2 – Adani & trạm nâng áp",
      },
      {
        url: "/images/projects/bim2-substation.jpg",
        caption: "Sân phân phối Trạm nâng áp 110kV & Nhà điều hành Solar",
      },
      {
        url: "/images/projects/solar-my-son-field.jpg",
        caption: "Kiểm tra dãy tấm pin & siết lực khung giàn tại NMĐMT Mỹ Sơn",
      },
      {
        url: "/images/projects/solar-farm-myson.jpg",
        caption: "Quản lý vận hành & kiểm tra chuỗi pin ngoài hiện trường",
      },
      {
        url: "/images/sectors/sector-nmdmt.jpg",
        caption: "Kỹ sư KHOATOM nghiệm thu tủ Combiner & đóng điện nhà máy",
      },
    ],
  },
  {
    id: "unified-wind-damnai-thuanbac",
    title: "Nhà máy Điện gió Đầm Nại & Cụm Điện gió Thuận Bắc",
    category: "wind",
    categoryLabel: "Điện gió & Nhà máy điện",
    location: "Đầm Nại · Thuận Bắc, Ninh Thuận / Khánh Hòa",
    capacity: "Wind Farm O&M",
    scope:
      "Hỗ trợ quản lý vận hành BOP, kiểm tra trạm nâng áp 22/110/220kV, tủ RMU chân trụ tua-bin, tiếp địa chống sét, sơn chống ăn mòn muối biển và bảo trì hạ tầng công vụ ven biển.",
    videoUrl: null,
    images: [
      {
        url: "/images/projects/wind-dam-nai.jpg",
        caption: "Tua-bin Điện gió Đầm Nại giữa đồng lúa xanh quê hương",
      },
      {
        url: "/images/projects/wind-thuan-bac.jpg",
        caption: "Trang trại Điện gió Thuận Bắc ráng chiều bên sườn núi",
      },
      {
        url: "/images/projects/wind-farm-real.jpg",
        caption: "Hệ thống tua-bin gió & lưới truyền tải khu vực ven biển",
      },
      {
        url: "/images/sectors/sector-nmdg.jpg",
        caption: "Kỹ sư kiểm tra trạm biến áp nâng áp trang trại gió",
      },
    ],
  },
  {
    id: "unified-scada-traco",
    title: "Quản lý vận hành (O&M) & SCADA Cụm ĐMT Trà Co (6 Trạm)",
    category: "solar",
    categoryLabel: "Solar Farm & SCADA",
    location: "Bác Ái, Khánh Hòa",
    capacity: "6 Trạm · SCADA 24/7",
    scope:
      "Quản lý vận hành O&M, giám sát SCADA tập trung 24/7, bảo dưỡng định kỳ Inverter và thí nghiệm chuỗi pin cho 6 trạm Cụm ĐMT Trà Co – Tăng Trưởng Xanh (OAC, Sunvital, Agrisol, Greentech, Biofer, Nitatech).",
    videoUrl: null,
    images: [
      {
        url: "/images/sectors/sector-scada-om.jpg",
        caption: "Trung tâm giám sát SCADA 24/7 phân tích sản lượng & cảnh báo sớm",
      },
      {
        url: "/images/sectors/sector-cleaning-testing.jpg",
        caption: "Bay Drone quét nhiệt FLIR & vệ sinh pin chuẩn phòng ngừa",
      },
      {
        url: "/images/projects/solar-canal-array.jpg",
        caption: "Hành lang tuyến pin & công tác bảo trì hiện trường cụm trạm",
      },
    ],
  },
  {
    id: "unified-thermal-vt4",
    title: "Chung cư CC1 & Hạng mục Cơ điện – Đo đếm NMNĐ Vĩnh Tân 4",
    category: "wind",
    categoryLabel: "Điện gió & Nhà máy điện",
    location: "Phường Đông Hải, Khánh Hòa · Vĩnh Tân",
    capacity: "Đo đếm & Tiểu/Trung tu",
    scope:
      "Lắp đặt, kiểm định công tơ đo đếm điện năng, bảo dưỡng hệ thống bơm công nghiệp, máng cáp động lực, tủ phân phối và hạng mục hoàn thiện cơ – điện tại Chung cư CC1 & NMNĐ Vĩnh Tân 4.",
    videoUrl: null,
    images: [
      {
        url: "/images/projects/thermal-vinh-tan.jpg",
        caption: "Toàn cảnh tổ hợp nhà máy nhiệt điện ven biển",
      },
      {
        url: "/images/projects/vinh-tan-4.jpg",
        caption: "Thi công hạ tầng điện & cơ khí phụ trợ tại khu vực Vĩnh Tân",
      },
      {
        url: "/images/sectors/sector-nmnd-nmtd.jpg",
        caption: "Kiểm tra tủ hợp bộ trung/hạ thế và rơ-le bảo vệ trong nhà máy",
      },
    ],
  },
  {
    id: "unified-rooftop-ci-factory",
    title: "Áp mái Doanh nghiệp 3 pha (Cảng Mỹ Tân · Tiền Thân · Nhà máy Gạo)",
    category: "rooftop-ci",
    categoryLabel: "Áp mái DN & Trạm sạc",
    location: "Mỹ Tân · Khánh Hòa · Nam Trung Bộ",
    capacity: "50 – 500 kWp / 3 Pha",
    scope:
      "Thiết kế 3D & thi công trọn gói hệ thống điện mặt trời áp mái thương mại/nhà xưởng (Công ty TNHH Tiền Thân, Cảng Mỹ Tân, Nhà máy Gạo), dùng kẹp nhôm anod chống muối biển, cắt đỉnh giá điện cao điểm.",
    videoUrl: "/videos/tien-than.mp4",
    images: [
      {
        url: "/images/projects/rooftop-mytan-factory.jpg",
        caption: "Hệ thống ĐMT áp mái doanh nghiệp khu vực Cảng Mỹ Tân",
      },
      {
        url: "/images/projects/rooftop-tien-than.jpg",
        caption: "Dàn pin 3 pha mái tôn nhà xưởng Công ty TNHH Tiền Thân",
      },
      {
        url: "/images/projects/rooftop-commercial-done.jpg",
        caption: "Công trình áp mái thương mại công suất lớn hoàn thiện bàn giao",
      },
      {
        url: "/images/projects/my-tan-rooftop.jpg",
        caption: "Nghiệm thu hiện trường & quét nhiệt FLIR hộ kinh doanh",
      },
    ],
  },
  {
    id: "unified-salt-thientan",
    title: "Cải tạo hạ tầng Tổ hợp Muối BIM – Quán Thẻ & NMĐMT Thiên Tân 1.4",
    category: "wind",
    categoryLabel: "Điện gió & Nhà máy điện",
    location: "Quán Thẻ, Ninh Thuận / Khánh Hòa",
    capacity: "Hạ tầng · Kè chống xói mòn",
    scope:
      "Thi công cải tạo hạ tầng giao thông, đường ống, xây kè thoát nước & xử lý xói mòn công trường tại Tổ hợp Cánh đồng Muối BIM – Quán Thẻ và NMĐMT Thiên Tân 1.4.",
    videoUrl: null,
    images: [
      {
        url: "/images/projects/muoi-bim-quan-the.jpg",
        caption: "Thi công mương kè bê tông & gia cố chống xói mòn tại Quán Thẻ",
      },
      {
        url: "/images/projects/solar-canal-array.jpg",
        caption: "Hạng mục xử lý sạt lở & bảo vệ hành lang NMĐMT Thiên Tân 1.4",
      },
      {
        url: "/images/sketchup/real-bim2-progress.jpg",
        caption: "Kiểm tra nghiệm thu chất lượng kết cấu ngoài công trường",
      },
    ],
  },
  {
    id: "unified-resort-commercial",
    title: "Mövenpick Cam Ranh · Bệnh viện Thái Hòa & Khu Lưu trú Đô thị",
    category: "rooftop-ci",
    categoryLabel: "Áp mái DN & Trạm sạc",
    location: "Bãi Dài, Cam Ranh · Khánh Hòa",
    capacity: "Resort & Y tế · 50+ kWp",
    scope:
      "Hỗ trợ kỹ thuật cơ điện tại Mövenpick Resort Cam Ranh, thiết kế khung giàn thép mái 3 pha Bệnh viện Thái Hòa và hệ thống áp mái chống nóng cho các cơ sở dịch vụ lưu trú đô thị.",
    videoUrl: null,
    images: [
      {
        url: "/images/projects/movenpick-cam-ranh.jpg",
        caption: "Khu nghỉ dưỡng 5 sao Mövenpick Cam Ranh ven biển Bãi Dài",
      },
      {
        url: "/images/projects/rooftop-nha-tro.jpg",
        caption: "Công trình áp mái hoàn thiện phủ kín mái cơ sở lưu trú đô thị",
      },
      {
        url: "/images/sketchup/real-bv-thai-hoa.jpg",
        caption: "Khảo sát & bố trí mặt bằng khung giàn mái Bệnh viện Thái Hòa",
      },
    ],
  },
  {
    id: "unified-ev-vinfast",
    title: "Hạ tầng nguồn & Trạm sạc ô tô điện VinFast Bảo An",
    category: "rooftop-ci",
    categoryLabel: "Áp mái DN & Trạm sạc",
    location: "Bảo An, Khánh Hòa",
    capacity: "150 kWp · Trụ sạc nhanh EV",
    scope:
      "Khảo sát phụ tải, kéo nguồn điện 3 pha công suất lớn, hệ thống tiếp địa an toàn, mái che Solar Carport kết hợp lắp đặt trạm sạc ô tô điện VinFast.",
    videoUrl: "/videos/tram-sac-vinfast.mp4",
    images: [
      {
        url: "/images/sketchup/sketchup-solar-canopy.png",
        caption: "Thiết kế 3D mái che Solar Carport tích hợp trạm sạc nhanh EV",
      },
      {
        url: "/images/hero-models/model-4-workshop-ev.jpg",
        caption: "Mô hình xưởng kết hợp điện mặt trời và trạm sạc phương tiện điện",
      },
    ],
  },
  {
    id: "unified-rooftop-hybrid-home",
    title: "Áp mái Hộ gia đình, Homestay & Hybrid Lưu trữ (Cà Ná · Gió Homestay)",
    category: "rooftop-home",
    categoryLabel: "Áp mái Gia đình & Hybrid",
    location: "Cà Ná · Phan Rang · Nha Trang",
    capacity: "6.6 – 15 kWp · Pin 16 kWh",
    scope:
      "Tư vấn thiết kế 3D, lắp đặt Inverter Hybrid (Sofar / Lumentree / Deye) và pin lưu trữ Lithium cho hộ gia đình (Chú Xuân Cà Ná, 34 Lê Quang Đạo), Gió Homestay & cụm nhà phố đô thị.",
    videoUrl: "/videos/chu-xuan-ca-na.mp4",
    images: [
      {
        url: "/images/projects/rooftop-cana-coastal.jpg",
        caption: "Dàn pin áp mái sân thượng hướng biển Cà Ná chống ăn mòn",
      },
      {
        url: "/images/projects/gio-homestay.jpg",
        caption: "Gió Homestay tích hợp ĐMT phục vụ điều hòa du lịch xanh",
      },
      {
        url: "/images/projects/rooftop-urban-residential.jpg",
        caption: "Cụm nhà phố dân dụng lắp ĐMT áp mái từ góc nhìn Flycam",
      },
      {
        url: "/images/projects/hybrid-sofar-battery.jpg",
        caption: "Lắp đặt gọn chuẩn kỹ thuật Inverter Hybrid Sofar & pin 16 kWh",
      },
      {
        url: "/images/projects/chu-xuan-ca-na.jpg",
        caption: "Hệ thống Hybrid 6.6 kWp + 10.2 kWh nhà Chú Xuân – Cà Ná",
      },
    ],
  },
];

function matchDbProjectToUnified(p: Project): string | null {
  const hay = `${p.title} ${p.location || ""}`.toLowerCase();
  if (hay.includes("sơn mỹ") || hay.includes("bim 2") || hay.includes("mỹ sơn")) {
    return "unified-solar-sm31-bim2";
  }
  if (hay.includes("trà co") || hay.includes("trà cổ") || hay.includes("bác ái")) {
    return "unified-scada-traco";
  }
  if (hay.includes("vĩnh tân") || hay.includes("cc1") || hay.includes("vt4")) {
    return "unified-thermal-vt4";
  }
  if (hay.includes("vinfast") || hay.includes("trạm sạc")) {
    return "unified-ev-vinfast";
  }
  if (hay.includes("muối") || hay.includes("quán thẻ") || hay.includes("thiên tân")) {
    return "unified-salt-thientan";
  }
  if (hay.includes("gió") || hay.includes("đầm nại") || hay.includes("thuận bắc")) {
    return "unified-wind-damnai-thuanbac";
  }
  if (hay.includes("hybrid") || hay.includes("hộ gia đình") || hay.includes("áp mái") || hay.includes("cà ná")) {
    return "unified-rooftop-hybrid-home";
  }
  return null;
}

/**
 * Hợp nhất các dự án DB + dự án thực tế & bộ ảnh từ 5. Hinh anh,
 * tự động khử trùng lặp và gán bộ ảnh nhiều slide cho từng dự án.
 */
export function buildUnifiedProjects(dbProjects: Project[]): UnifiedProject[] {
  const merged = CURATED_FLAGSHIP_PROJECTS.map((item) => ({
    ...item,
    images: [...item.images],
  }));
  const matchedIds = new Set<string>();

  for (const dbp of dbProjects) {
    const targetId = matchDbProjectToUnified(dbp);
    if (targetId) {
      matchedIds.add(dbp.id);
      const existing = merged.find((m) => m.id === targetId);
      if (existing && dbp.imageUrl && !existing.images.some((img) => img.url === dbp.imageUrl)) {
        existing.images.unshift({ url: dbp.imageUrl, caption: dbp.title });
      }
    }
  }

  // Append any custom admin-added DB project that is distinct from curated list
  for (const dbp of dbProjects) {
    if (matchedIds.has(dbp.id)) continue;
    const imgUrl = dbp.imageUrl || "/images/projects/rooftop-commercial-done.jpg";
    merged.push({
      id: dbp.id,
      title: dbp.title,
      category: "rooftop-ci",
      categoryLabel: "Dự án KHOATOM",
      location: dbp.location || "Khánh Hòa / Nam Trung Bộ",
      capacity: dbp.capacity || "Hoàn thiện kỹ thuật",
      scope: `Công trình thực tế do KHOATOM triển khai lắp đặt và bàn giao vận hành (${dbp.location || "Khánh Hòa"}).`,
      images: [{ url: imgUrl, caption: dbp.title }],
      videoUrl: null,
    });
  }

  return merged;
}
