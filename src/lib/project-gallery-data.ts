export type GalleryCategoryKey =
  | "all"
  | "solar-farm"
  | "wind-thermal"
  | "rooftop-ci"
  | "rooftop-home";

export interface ProjectGalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategoryKey, "all">;
  categoryLabel: string;
  location: string;
  scale: string;
  description: string;
  imageUrl: string;
}

export const GALLERY_CATEGORIES: { key: GalleryCategoryKey; label: string }[] = [
  { key: "all", label: "Tất cả hình ảnh" },
  { key: "solar-farm", label: "Solar Farm & Trạm biến áp" },
  { key: "wind-thermal", label: "Điện gió & Nhiệt điện" },
  { key: "rooftop-ci", label: "Áp mái Doanh nghiệp" },
  { key: "rooftop-home", label: "Hộ gia đình & Hybrid" },
];

export const PROJECT_GALLERY_PHOTOS: ProjectGalleryPhoto[] = [
  {
    id: "gal-bim2-pano",
    title: "Toàn cảnh NMĐMT BIM 2 – Adani",
    category: "solar-farm",
    categoryLabel: "Solar Farm & Trạm biến áp",
    location: "Ninh Thuận / Nam Trung Bộ",
    scale: "50 – 250 MWp",
    description:
      "Góc chụp Flycam toàn cảnh tổ hợp cánh đồng tấm pin mặt trời quy mô lớn, trạm biến áp nâng áp và đường vận hành nội bộ.",
    imageUrl: "/images/projects/bim2-adani-pano.jpg",
  },
  {
    id: "gal-bim2-substation",
    title: "Trạm nâng áp 110kV & Nhà điều hành Solar",
    category: "solar-farm",
    categoryLabel: "Solar Farm & Trạm biến áp",
    location: "Ninh Thuận / Khánh Hòa",
    scale: "Trạm 110kV • SCADA",
    description:
      "Khu vực sân phân phối trạm biến áp, nhà điều hành trung tâm và các dãy pin PV đấu nối phát điện lên lưới quốc gia.",
    imageUrl: "/images/projects/bim2-substation.jpg",
  },
  {
    id: "gal-myson-field",
    title: "NMĐMT Mỹ Sơn – Vệ sinh pin & Siết lực khung giàn",
    category: "solar-farm",
    categoryLabel: "Solar Farm & Trạm biến áp",
    location: "Mỹ Sơn – Nam Trung Bộ",
    scale: "O&M • Bảo trì PV",
    description:
      "Thực tế công tác kiểm tra, siết bu-lông khung pin, vệ sinh tấm pin định kỳ và đảm bảo độ khả dụng cao trên toàn dự án.",
    imageUrl: "/images/projects/solar-my-son-field.jpg",
  },
  {
    id: "gal-canal-array",
    title: "Hệ thống Solar Farm ven kênh & Chống xói mòn",
    category: "solar-farm",
    categoryLabel: "Solar Farm & Trạm biến áp",
    location: "Thiên Tân / Nam Trung Bộ",
    scale: "Hạ tầng & Xử lý xói mòn",
    description:
      "Thi công gia cố kè, thoát nước và bảo vệ hành lang tuyến pin mặt trời trước mùa mưa bão.",
    imageUrl: "/images/projects/solar-canal-array.jpg",
  },
  {
    id: "gal-wind-dam-nai",
    title: "Nhà máy Điện gió Đầm Nại – Tua-bin & Hạ tầng BOP",
    category: "wind-thermal",
    categoryLabel: "Điện gió & Nhiệt điện",
    location: "Đầm Nại – Ninh Thuận",
    scale: "Wind Power O&M",
    description:
      "Các trụ tua-bin gió vận hành giữa cánh đồng lúa xanh quê hương với đường công vụ và hệ thống tiếp địa chuẩn an toàn.",
    imageUrl: "/images/projects/wind-dam-nai.jpg",
  },
  {
    id: "gal-wind-thuan-bac",
    title: "Trang trại Điện gió Thuận Bắc lúc hoàng hôn",
    category: "wind-thermal",
    categoryLabel: "Điện gió & Nhiệt điện",
    location: "Thuận Bắc – Ninh Thuận",
    scale: "Cụm tua-bin gió",
    description:
      "Kiểm tra, giám sát vận hành và bảo trì hệ thống điện phụ trợ, trạm nâng áp tổ hợp điện gió vùng núi – ven biển.",
    imageUrl: "/images/projects/wind-thuan-bac.jpg",
  },
  {
    id: "gal-thermal-vt4",
    title: "NMNĐ Vĩnh Tân 4 – Hạng mục Cơ điện & Đo đếm",
    category: "wind-thermal",
    categoryLabel: "Điện gió & Nhiệt điện",
    location: "Đông Hải – Vĩnh Tân",
    scale: "Tiểu tu • Trung tu",
    description:
      "Triển khai bảo trì điện – cơ phụ trợ, tủ bảng điện, đo đếm điện năng và hoàn thiện hạ tầng nhà máy ven biển.",
    imageUrl: "/images/projects/thermal-vinh-tan.jpg",
  },
  {
    id: "gal-muoi-quan-the",
    title: "Tổ hợp Đồng muối Quán Thẻ & Hạ tầng BIM",
    category: "wind-thermal",
    categoryLabel: "Điện gió & Nhiệt điện",
    location: "Quán Thẻ – Nam Trung Bộ",
    scale: "Cải tạo & Kè tuyến ống",
    description:
      "Thi công cải tạo hạ tầng, đường ống, kè chống xói mòn khu vực đồng muối công nghiệp kết hợp năng lượng sạch.",
    imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
  },
  {
    id: "gal-mytan-factory",
    title: "Hệ thống ĐMT Áp mái Cảng Mỹ Tân",
    category: "rooftop-ci",
    categoryLabel: "Áp mái Doanh nghiệp",
    location: "Mỹ Tân – Khánh Hòa / Ninh Thuận",
    scale: "Áp mái C&I 3 pha",
    description:
      "Lắp đặt giàn tấm pin công suất lớn trên mái tôn nhà xưởng ven biển, sử dụng kẹp nhôm anod chống ăn mòn muối biển.",
    imageUrl: "/images/projects/rooftop-mytan-factory.jpg",
  },
  {
    id: "gal-tien-than",
    title: "Áp mái Kho Thép – Công ty TNHH Tiền Thân",
    category: "rooftop-ci",
    categoryLabel: "Áp mái Doanh nghiệp",
    location: "Nam Trung Bộ",
    scale: "Nhà xưởng 3 pha",
    description:
      "Hệ thống điện mặt trời áp mái cho nhà kho sản xuất thương mại, giảm mạnh chi phí điện giờ cao điểm ban ngày.",
    imageUrl: "/images/projects/rooftop-tien-than.jpg",
  },
  {
    id: "gal-movenpick",
    title: "Khu Nghỉ dưỡng Mövenpick Resort Cam Ranh",
    category: "rooftop-ci",
    categoryLabel: "Áp mái Doanh nghiệp",
    location: "Bãi Dài, Cam Ranh, Khánh Hòa",
    scale: "Resort & Hạ tầng",
    description:
      "Hạng mục hỗ trợ kỹ thuật, hoàn thiện và bảo trì hệ thống kỹ thuật tiêu chuẩn nghỉ dưỡng 5 sao ven biển Bãi Dài.",
    imageUrl: "/images/projects/movenpick-cam-ranh.jpg",
  },
  {
    id: "gal-nha-tro",
    title: "Áp mái Khu Nhà trọ & Dịch vụ Lưu trú Đô thị",
    category: "rooftop-ci",
    categoryLabel: "Áp mái Doanh nghiệp",
    location: "Khánh Hòa",
    scale: "Áp mái thương mại",
    description:
      "Phủ kín mái nhà lưu trú kết hợp chống nóng tầng thượng và cung cấp nguồn điện ổn định cho sinh hoạt quanh năm.",
    imageUrl: "/images/projects/rooftop-nha-tro.jpg",
  },
  {
    id: "gal-cana-coastal",
    title: "Hệ thống ĐMT Áp mái Ven biển Cà Ná",
    category: "rooftop-home",
    categoryLabel: "Hộ gia đình & Hybrid",
    location: "Cà Ná – Khánh Hòa / Ninh Thuận",
    scale: "6.6 – 10 kWp Hybrid",
    description:
      "Giàn khung giàn mái thép chống rỉ hướng biển Cà Ná vừa tạo bóng mát sân thượng vừa phát điện bền bỉ.",
    imageUrl: "/images/projects/rooftop-cana-coastal.jpg",
  },
  {
    id: "gal-gio-homestay",
    title: "Gió Homestay – Áp mái Kết hợp Du lịch Xanh",
    category: "rooftop-home",
    categoryLabel: "Hộ gia đình & Hybrid",
    location: "Ven biển Khánh Hòa",
    scale: "Homestay Solar",
    description:
      "Thiết kế lắp đặt hài hòa mái ngói homestay ven biển, cấp điện sạch cho hệ thống điều hòa các phòng nghỉ.",
    imageUrl: "/images/projects/gio-homestay.jpg",
  },
  {
    id: "gal-urban-hgd",
    title: "Cụm Áp mái Hộ gia đình Khu Đô thị Ven biển",
    category: "rooftop-home",
    categoryLabel: "Hộ gia đình & Hybrid",
    location: "Phan Rang – Nha Trang",
    scale: "8 – 15 kWp",
    description:
      "Góc nhìn từ trên cao các công trình áp mái dân dụng gọn đẹp, tối ưu diện tích mái bê tông và mái tôn đô thị.",
    imageUrl: "/images/projects/rooftop-urban-residential.jpg",
  },
  {
    id: "gal-hybrid-sofar",
    title: "Lắp đặt Inverter Hybrid Sofar & Pin Lithium 16kWh",
    category: "rooftop-home",
    categoryLabel: "Hộ gia đình & Hybrid",
    location: "Khánh Hòa",
    scale: "Hybrid + Pin 16 kWh",
    description:
      "Thi công tủ điện AC/DC gọn chuẩn kỹ thuật, biến tần Hybrid và pin lưu trữ 16kWh cấp điện liên tục ngày & đêm.",
    imageUrl: "/images/projects/hybrid-sofar-battery.jpg",
  },
];
