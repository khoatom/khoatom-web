import type { Project } from "@prisma/client";

export type ProjectCategoryKey =
  | "nmdmt"
  | "rooftop"
  | "nmdg"
  | "vscn"
  | "dvsc"
  | "muoi"
  | "om"
  | "kstk"
  | "video";

export interface ProjectSlideImage {
  url: string;
  caption: string;
}

export interface UnifiedProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategoryKey, "video">;
  categoryLabel: string;
  location: string;
  capacity: string;
  scope: string;
  images: ProjectSlideImage[];
  videoUrl: string | null;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: { key: ProjectCategoryKey; label: string }[] = [
  { key: "nmdmt", label: "NMĐMT" },
  { key: "rooftop", label: "Solar Rooftop" },
  { key: "nmdg", label: "NMĐG" },
  { key: "vscn", label: "VSCN (Vệ sinh CN)" },
  { key: "dvsc", label: "DVSC (Sửa chữa & Cải tạo)" },
  { key: "muoi", label: "Cánh đồng muối" },
  { key: "om", label: "O&M (Vận hành & Bảo trì)" },
  { key: "kstk", label: "KSTK (Khảo sát & Thiết kế)" },
  { key: "video", label: "Video Flycam KHOATOM" },
];

const CURATED_FLAGSHIP_PROJECTS: UnifiedProject[] = [
  // =========================================================================
  // 1. NMĐMT — Nhà máy Điện Mặt Trời (7 dự án tách riêng, 2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "nmdmt-bim2",
    title: "NMĐMT BIM 2 – Phước Minh (Siết bu-lông A01–A18 & Trạm PĐK)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Phước Minh, Thuận Nam · Khánh Hòa / Ninh Thuận",
    capacity: "250 MWp · A01–A18",
    scope:
      "Thi công hoàn thiện 100% khối lượng siết bu-lông khung giàn khu A01–A18, lắp mái che Inverter, kiểm tra đấu nối chuỗi pin và nhà điều hành PĐK.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/bim2-pano.jpg", caption: "Toàn cảnh Flycam Panorama đại dự án NMĐMT BIM 2" },
      { url: "/images/projects/bim2-array-1.jpg", caption: "Hệ thống dãy tấm pin trải dài tại phân khu BIM 2" },
      { url: "/images/projects/bim2-tba-area.jpg", caption: "Khu vực trạm nâng áp và nhà điều hành kỹ thuật" },
      { url: "/images/tdc/tdc-bim2-lilama.jpg", caption: "Kỹ sư thi công kiểm tra, siết bu-lông khung giàn tấm pin" },
      { url: "/images/projects/bim2-pdk.jpg", caption: "Nhà điều khiển Trạm Biến áp NMĐMT BIM 2 (BIMACRenewables)" },
    ],
  },
  {
    id: "nmdmt-adani",
    title: "NMĐMT Adani Phước Minh (Tổ hợp Năng lượng Tái tạo 50+ MWp)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Phước Minh · Ninh Thuận / Nam Trung Bộ",
    capacity: "50+ MWp Solar – Wind",
    scope:
      "Kiểm tra hiện trường cánh đồng pin PV, rà soát khung giá đỡ hệ thống tracker/cố định và phối hợp bảo dưỡng công trình tổ hợp năng lượng Adani.",
    videoUrl: null,
    images: [
      { url: "/images/projects/adani-pano.jpg", caption: "Toàn cảnh Flycam cánh đồng pin mặt trời Adani Phước Minh" },
      { url: "/images/projects/adani-wind-pv.jpg", caption: "Góc nhìn từ trên cao các phân khu pin đấu nối về trạm trung tâm" },
      { url: "/images/projects/adani-field.jpg", caption: "Dãy tấm pin công suất lớn tại công trường Adani" },
      { url: "/images/projects/adani-engineer.jpg", caption: "Kỹ sư kiểm tra bề mặt tấm pin và hệ thống kẹp giữ" },
      { url: "/images/projects/adani-turbine-check.jpg", caption: "Kiểm tra tuyến cáp kết nối và hành lang kỹ thuật" },
    ],
  },
  {
    id: "nmdmt-my-son",
    title: "NMĐMT Mỹ Sơn (Phân khu Mở rộng & Trang trại Solar)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Mỹ Sơn · Ninh Sơn, Ninh Thuận",
    capacity: "50+ MWp",
    scope:
      "Kiểm tra, bảo dưỡng tuyến pin, phát quang hành lang và rà soát tiếp địa kết cấu tại Nhà máy Điện Mặt Trời Mỹ Sơn kèm quay Flycam giám sát.",
    videoUrl: "/videos/khoatom-farm-myson.mp4",
    images: [
      { url: "/images/projects/myson-main.jpg", caption: "Hàng tấm pin sạch đẹp tại phân khu NMĐMT Mỹ Sơn" },
      { url: "/images/projects/farmmyson-vid_1.jpg", caption: "Flycam toàn cảnh dãy pin trang trại Mỹ Sơn dưới nắng" },
      { url: "/images/projects/farmmyson-vid_2.jpg", caption: "Tuyến kết cấu khung giàn thép và đường vận hành nội bộ" },
      { url: "/images/projects/solar-my-son-field.jpg", caption: "Hệ thống khung giàn thép mạ kẽm và tuyến đường nội bộ" },
      { url: "/images/projects/farmmyson-vid_3.jpg", caption: "Góc nhìn trên cao toàn khu trang trại Solar Mỹ Sơn" },
    ],
  },
  {
    id: "nmdmt-xuan-thien",
    title: "NMĐMT Xuân Thiện (Cánh đồng Pin & Hồ điều hòa)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Nam Trung Bộ · Tây Nguyên",
    capacity: "Solar Farm Utility",
    scope:
      "Khảo sát, ghi nhận dữ liệu hiện trường bằng Flycam và phối hợp các hạng mục kỹ thuật vận hành, kiểm tra dãy pin tại Nhà máy Điện Mặt Trời Xuân Thiện.",
    videoUrl: null,
    images: [
      { url: "/images/projects/xuanthien-1.jpg", caption: "Hoàng hôn rực rỡ trên đại công trường NMĐMT Xuân Thiện" },
      { url: "/images/projects/xuanthien-2.jpg", caption: "Những dãy tấm pin đón nắng chiều đồng bộ toàn khu vực" },
      { url: "/images/projects/xuanthien-3.jpg", caption: "Toàn cảnh thung lũng núi bao quanh các phân khu Solar" },
      { url: "/images/projects/xuanthien-4.jpg", caption: "Góc chụp cao trình chiếu hệ thống giàn pin quy mô lớn" },
    ],
  },
  {
    id: "nmdmt-nhon-hai",
    title: "NMĐMT Nhơn Hải (Khu vực Đầm Vua – Ven biển)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Nhơn Hải · Ninh Hải, Khánh Hòa",
    capacity: "35 MWp",
    scope:
      "Bay Flycam khảo sát tổng thể mặt bằng phân khu, kiểm tra kết cấu chống ăn mòn hơi muối biển và công tác bảo trì hạ tầng nhà máy.",
    videoUrl: null,
    images: [
      { url: "/images/projects/nhonhai-1.jpg", caption: "Toàn cảnh Flycam NMĐMT Nhơn Hải từ trên cao" },
      { url: "/images/projects/nhonhai-2.jpg", caption: "Các dãy pin bố trí bám sát địa hình khu vực ven biển" },
      { url: "/images/projects/nhonhai-3.jpg", caption: "Cánh đồng pin Nhơn Hải hướng về dãy núi lúc hoàng hôn" },
    ],
  },
  {
    id: "nmdmt-son-my-31",
    title: "NMĐMT Sơn Mỹ 3.1 (50 MWp – Hàm Tân)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Sơn Mỹ · Nam Trung Bộ",
    capacity: "50 MWp",
    scope:
      "Triển khai gói dịch vụ kỹ thuật, kiểm tra phân khu PV, tủ Combiner, trạm nâng áp và công tác vận hành chuẩn EVN tại NMĐMT Sơn Mỹ 3.1.",
    videoUrl: null,
    images: [
      { url: "/images/projects/sonmy-31.jpg", caption: "Toàn cảnh Flycam cánh đồng pin và trạm nâng áp NMĐMT Sơn Mỹ 3.1" },
      { url: "/images/sectors/sector-nmdmt.jpg", caption: "Kỹ sư KHOATOM kiểm tra tủ phân phối và thông số vận hành" },
      { url: "/images/projects/bim2-substation.jpg", caption: "Sân phân phối trạm biến áp đấu nối lưới điện quốc gia" },
    ],
  },
  {
    id: "nmdmt-thien-tan-14",
    title: "NMĐMT Thiên Tân 1.4 (Hồ chứa & Tuyến kênh dẫn)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Phước Hữu · Ninh Phước, Ninh Thuận",
    capacity: "100 MWp",
    scope:
      "Khảo sát, kiểm tra tuyến pin ven kênh thoát nước và công tác bảo vệ hạ tầng công trường Nhà máy Điện Mặt Trời Thiên Tân 1.4.",
    videoUrl: null,
    images: [
      { url: "/images/projects/thientan-14.jpg", caption: "Toàn cảnh Flycam NMĐMT Thiên Tân 1.4 bên tuyến kênh dẫn" },
      { url: "/images/projects/solar-canal-array.jpg", caption: "Hành lang kỹ thuật và dãy tấm pin sát bờ kênh" },
      { url: "/images/tdc/tdc-hero-sunset-solar.jpg", caption: "Hệ thống tấm pin năng lượng mặt trời đón nắng chiều" },
    ],
  },

  // =========================================================================
  // 2. Solar Rooftop — Tách riêng từng công trình dân dụng & DN (2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "rooftop-tienthan",
    title: "Solar Rooftop Kho VLXD Tiến Thân (3 Pha Công suất lớn)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "100+ kWp · 3 Pha",
    scope:
      "Lắp đặt trọn gói hệ thống điện mặt trời áp mái kho VLXD & thép Hòa Phát – Công ty TNHH Tiến Thân, dùng rail & kẹp nhôm anod chịu gió biển.",
    featured: true,
    videoUrl: "/videos/tien-than.mp4",
    images: [
      { url: "/images/projects/tienthan-vlxd-1.jpg", caption: "Flycam toàn cảnh mái kho VLXD Tiến Thân phủ kín pin mặt trời" },
      { url: "/images/projects/tienthan-vid_1.jpg", caption: "Toàn tuyến mái tôn nhà kho và hệ thống pin 3 pha" },
      { url: "/images/projects/tienthan-vid_2.jpg", caption: "Góc bay Flycam nghiệm thu kết cấu rail nhôm đồng bộ" },
      { url: "/images/projects/rooftop-tien-than.jpg", caption: "Dàn tấm pin lắp đặt thẳng tuyến trên mái tôn công nghiệp" },
    ],
  },
  {
    id: "rooftop-nha-ha-lai-dua",
    title: "Solar Rooftop Nhà Hà – Lái Dừa (Phan Rang)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Lái Dừa · TP. Phan Rang – Tháp Chàm",
    capacity: "Áp mái Bám tải",
    scope:
      "Thiết kế, thi công trọn gói dàn pin áp mái tôn xanh hộ gia đình & cơ sở Nhà Hà – Lái Dừa kèm quay Flycam bàn giao công trình.",
    videoUrl: "/videos/khoatom-lai-dua.mp4",
    images: [
      { url: "/images/projects/nhaha-laidua-1.jpg", caption: "Cận cảnh bề mặt dàn pin áp mái Nhà Hà – Lái Dừa sáng bóng" },
      { url: "/images/projects/laidua-vid_1.jpg", caption: "Flycam toàn cảnh khu vực đô thị & mái Solar Lái Dừa" },
      { url: "/images/projects/laidua-vid_2.jpg", caption: "Góc nhìn trên cao cụm mái pin dân dụng khu Lái Dừa" },
      { url: "/images/projects/laidua-vid_3.jpg", caption: "Tổng thể bố trí hướng nắng tối ưu tại công trình" },
    ],
  },
  {
    id: "rooftop-nha-tro-ha-huy-tap",
    title: "Solar Rooftop Nhà trọ Hà Huy Tập (Phan Rang)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Đường Hà Huy Tập, Phan Rang – Tháp Chàm",
    capacity: "15 kWp · Lưu trú",
    scope:
      "Phủ kín mái tôn khu nhà trọ Hà Huy Tập giúp giảm nhiệt mái trực tiếp và cấp điện cho hệ thống điều hòa các phòng.",
    videoUrl: "/videos/khoatom-ha-huy-tap.mp4",
    images: [
      { url: "/images/projects/hahuytap-1.jpg", caption: "Flycam công trình hoàn thiện phủ kín toàn bộ mái Nhà trọ Hà Huy Tập" },
      { url: "/images/projects/hahuytap-vid_1.jpg", caption: "Góc bay Flycam mặt trên hệ thống tấm pin song song" },
      { url: "/images/projects/hahuytap-vid_2.jpg", caption: "Toàn cảnh mái khu trọ và đường dây đấu nối an toàn" },
      { url: "/images/projects/hahuytap-vid_3.jpg", caption: "Bố trí dãy pin gọn gàng, tối đa hóa diện tích mái sử dụng" },
    ],
  },
  {
    id: "rooftop-chu-xuan-ca-na",
    title: "Solar Rooftop & Hybrid Nhà Chú Xuân – Cà Ná",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Cà Ná · Thuận Nam, Khánh Hòa",
    capacity: "6.6 kWp · Pin 10.2 kWh",
    scope:
      "Thiết kế lắp đặt hệ thống Solar Hybrid lưu trữ Lithium 10.24 kWh hướng biển Cà Ná, sử dụng vật tư inox/nhôm chống ăn mòn muối biển.",
    videoUrl: "/videos/chu-xuan-ca-na.mp4",
    images: [
      { url: "/images/projects/chu-xuan-ca-na.jpg", caption: "Hệ thống khung giàn chắc chắn chống gió bão ven biển Nhà Chú Xuân" },
      { url: "/images/projects/chuxuan-vid_1.jpg", caption: "Flycam mái nhà Chú Xuân và cụm mái lân cận ven biển" },
      { url: "/images/projects/chuxuan-vid_2.jpg", caption: "Góc quay cận cảnh giàn tấm pin trên mái tôn xanh" },
      { url: "/images/projects/chuxuan-vid_3.jpg", caption: "Bề mặt dàn pin Cà Ná vận hành ổn định 24/7" },
      { url: "/images/projects/rooftop-cana-coastal.jpg", caption: "Công trình hoàn thiện sát bờ biển Cà Ná" },
    ],
  },
  {
    id: "rooftop-cc1-phanrang",
    title: "Solar Rooftop Tòa nhà Chung cư CC1 – VT4 Phan Rang",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "TP. Phan Rang – Tháp Chàm, Ninh Thuận",
    capacity: "Hệ mái + Inverter ABB",
    scope:
      "Lắp đặt hoàn thiện dàn pin mái tòa nhà Chung cư CC1, thi công máng cáp, lắp biến tần ABB, tủ công tơ đo đếm và kiểm tra nghiệm thu bởi kỹ sư KHOATOM.",
    videoUrl: null,
    images: [
      { url: "/images/projects/cc1-5.jpg", caption: "Kỹ sư KHOATOM trực tiếp kiểm tra dàn pin & tủ inverter tại CC1 – VT4" },
      { url: "/images/projects/cc1-1.jpg", caption: "Dàn tấm pin lắp đặt trên mái tòa nhà Chung cư CC1" },
      { url: "/images/projects/cc1-2.jpg", caption: "Mặt đứng tòa nhà Chung cư CC1 kết hợp hệ thống điện mặt trời" },
      { url: "/images/projects/cc1-3.jpg", caption: "Kỹ sư KHOATOM kiểm tra đấu nối tủ công tơ & bảo vệ" },
      { url: "/images/projects/cc1-4.jpg", caption: "Hoàn thiện lắp đặt biến tần ABB và tủ phân phối AC/DC" },
    ],
  },
  {
    id: "rooftop-comga-chungo",
    title: "Solar Rooftop Quán Cơm gà Chú Ngộ (20 kWp – 70 Nguyễn Văn Cừ)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "70 Nguyễn Văn Cừ, Phan Rang – Tháp Chàm",
    capacity: "20 kWp · Khung giàn cao",
    scope:
      "Thiết kế 3D, dựng hệ khung giàn thép mạ kẽm vượt dàn nóng điều hòa sân thượng và lắp đặt hoàn thiện hệ thống 20 kWp giảm hóa đơn điện ban ngày.",
    videoUrl: null,
    images: [
      { url: "/images/tdc/tdc-chu-ngo-20kw.jpg", caption: "Flycam toàn cảnh mái pin 20 kWp Quán Cơm gà Chú Ngộ" },
      { url: "/images/projects/comga-1.jpg", caption: "Bề mặt tấm pin thẳng hàng phủ trên khu vực sân thượng" },
      { url: "/images/projects/comga-2.jpg", caption: "Kết cấu giàn khung thép cao ráo che nắng cho hệ điều hòa" },
    ],
  },
  {
    id: "rooftop-anh-thuong-homestay",
    title: "Solar Rooftop Nhà & Homestay Anh Thương",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Cà Ná · Ven biển Nam Trung Bộ",
    capacity: "Áp mái Ven biển",
    scope:
      "Thiết kế lắp đặt hệ thống điện mặt trời kết hợp không gian sân thượng & Homestay view biển cho công trình Anh Thương.",
    videoUrl: null,
    images: [
      { url: "/images/projects/anhthuong-1.jpg", caption: "Dàn pin áp mái Nhà anh Thương nhìn thẳng ra vịnh biển xanh" },
      { url: "/images/projects/anhthuong-2.jpg", caption: "Sân thượng kết hợp không gian nghỉ dưỡng Homestay anh Thương" },
    ],
  },
  {
    id: "rooftop-34-le-quang-dao",
    title: "Solar Rooftop Nhà phố 34 Lê Quang Đạo (Phan Rang)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "34 Lê Quang Đạo, Phan Rang – Tháp Chàm",
    capacity: "10 kWp · Hybrid",
    scope:
      "Lắp đặt hệ thống điện mặt trời áp mái cho nhà phố đô thị 34 Lê Quang Đạo, tối ưu hóa tiết kiệm điện sinh hoạt bậc cao.",
    videoUrl: "/videos/khoatom-le-quang-dao.mp4",
    images: [
      { url: "/images/projects/phanrang-1.jpg", caption: "Flycam khu dân cư đô thị và hệ áp mái 34 Lê Quang Đạo" },
      { url: "/images/projects/lequangdao-vid_1.jpg", caption: "Góc quay Flycam trên cao toàn tuyến phố lắp Solar" },
      { url: "/images/projects/lequangdao-vid_2.jpg", caption: "Mặt bằng mái tôn & bê tông lắp đặt dãy tấm pin thẳng tắp" },
      { url: "/images/projects/lequangdao-vid_3.jpg", caption: "Nghiệm thu vận hành ổn định tại khu vực trung tâm" },
    ],
  },
  {
    id: "rooftop-nha-anh-trung",
    title: "Solar Rooftop Nhà Anh Trung (Hệ Áp mái Hybrid)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "10 kWp · Lưu trữ",
    scope:
      "Thi công trọn gói hệ thống điện mặt trời gia đình nhà Anh Trung từ khâu khảo sát khung mái, lắp đặt tấm pin và bàn giao nghiệm thu Flycam.",
    videoUrl: "/videos/nha-anh-trung.mp4",
    images: [
      { url: "/images/projects/antrung-vid_1.jpg", caption: "Mặt bằng khảo sát vị trí lắp đặt hệ thống nhà Anh Trung" },
      { url: "/images/projects/antrung-vid_2.jpg", caption: "Góc thi công hoàn thiện kết cấu bảo vệ khu vực mái" },
      { url: "/images/projects/antrung2-vid_1.jpg", caption: "Flycam toàn cảnh khuôn viên nhà Anh Trung từ trên cao" },
      { url: "/images/projects/antrung2-vid_2.jpg", caption: "Hệ thống điện mặt trời hòa lưới bám tải vận hành ổn định" },
    ],
  },
  {
    id: "rooftop-nha-may-gao",
    title: "Solar Rooftop Nhà máy Gạo (Hệ Điện mặt trời 3 Pha)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Ninh Thuận",
    capacity: "Hệ 3 Pha Nhà xưởng",
    scope:
      "Cung cấp giải pháp năng lượng sạch cho máy xay xát và dây chuyền sản xuất ban ngày tại Nhà máy Gạo.",
    videoUrl: "/videos/nha-may-gao.mp4",
    images: [
      { url: "/images/projects/nhamaygao-vid_1.jpg", caption: "Toàn cảnh cánh đồng lúa & khu nhà máy Gạo từ Flycam" },
      { url: "/images/projects/nhamaygao-vid_2.jpg", caption: "Góc bay tiếp cận mặt bằng mái tôn nhà xưởng sản xuất" },
      { url: "/images/projects/nhamaygao-vid_3.jpg", caption: "Khung cảnh tổng thể nhà máy tiếp nhận nguồn điện mặt trời" },
    ],
  },
  {
    id: "rooftop-nha-anh-vuong",
    title: "Solar Rooftop Nhà Anh Vương (Áp mái Mái tôn Hộ gia đình)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "6 – 8 kWp",
    scope:
      "Lắp đặt hệ thống pin mặt trời áp sát mái tôn tím nhà Anh Vương kèm hoàn thiện chống thấm và tuyến dây DC gọn đẹp.",
    videoUrl: "/videos/khoatom-nha-a-vuong.mp4",
    images: [
      { url: "/images/projects/anhvuong-vid_1.jpg", caption: "Flycam toàn cảnh ngôi nhà vườn lắp đặt hệ thống nhà Anh Vương" },
      { url: "/images/projects/anhvuong-vid_2.jpg", caption: "Góc nhìn chếch mái tôn lợp đồng bộ tấm pin mặt trời" },
      { url: "/images/projects/anhvuong-vid_3.jpg", caption: "Khuôn viên thoáng rộng kết nối điện sạch cho gia đình" },
    ],
  },
  {
    id: "rooftop-nha-anh-huy",
    title: "Solar Rooftop Nhà Anh Huy (Khảo sát & Thi công Mái đô thị)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Ninh Thuận",
    capacity: "8 – 10 kWp",
    scope:
      "Đồng hành từ giai đoạn xây dựng kết cấu nhà ở, đi sẵn ống chờ cáp DC/AC âm tường và lắp đặt dàn pin tối ưu cho nhà Anh Huy.",
    videoUrl: null,
    images: [
      { url: "/images/projects/anhhuy-vid_1.jpg", caption: "Giai đoạn chuẩn bị mặt bằng kết cấu mái công trình nhà Anh Huy" },
      { url: "/images/projects/anhhuy-vid_2.jpg", caption: "Thi công đồng bộ cùng kiến trúc xây dựng dân dụng" },
      { url: "/images/projects/anhhuy2-vid_1.jpg", caption: "Hệ giàn giáo lắp đặt kỹ thuật điện nước & dây chờ năng lượng" },
      { url: "/images/projects/anhhuy2-vid_2.jpg", caption: "Kiểm tra an toàn kết cấu trước khi gác rail và tấm pin" },
    ],
  },
  {
    id: "rooftop-truong-lam-ha",
    title: "Solar Rooftop Trường học ở Lâm Hà (Lâm Đồng)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Lâm Hà, Lâm Đồng",
    capacity: "Hệ mái Trường học",
    scope:
      "Khảo sát, thiết kế và lắp đặt hệ thống điện mặt trời áp mái cho cơ sở giáo dục tại Lâm Hà, cấp điện ổn định cho phòng học và thiết bị.",
    videoUrl: null,
    images: [
      { url: "/images/projects/lamha-school-1.jpg", caption: "Cổng và khối nhà tầng lắp đặt hệ thống điện mặt trời Trường Lâm Hà" },
      { url: "/images/projects/lamha-school-2.jpg", caption: "Góc nhìn khối công trình mái lắp pin phục vụ cơ sở giáo dục" },
    ],
  },
  {
    id: "rooftop-homestay-myhiep",
    title: "Solar Rooftop Homestay Mỹ Hiệp (Ven biển Ninh Thuận)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Mỹ Hiệp · Ninh Hải, Khánh Hòa",
    capacity: "Áp mái Lưu trú Biển",
    scope:
      "Thi công lắp đặt hệ thống điện mặt trời áp mái cho khu lưu trú Homestay Mỹ Hiệp phục vụ tải điều hòa và nước nóng ban ngày.",
    videoUrl: null,
    images: [
      { url: "/images/projects/myhiep-1.jpg", caption: "Cụm công trình Homestay Mỹ Hiệp sát bờ biển đang hoàn thiện" },
      { url: "/images/projects/myhiep-2.jpg", caption: "Mặt bằng dàn tấm pin bố trí trên mái khu dịch vụ du lịch" },
      { url: "/images/projects/myhiep-3.jpg", caption: "Toàn cảnh dàn pin hướng biển đón bức xạ nắng dồi dào" },
    ],
  },
  {
    id: "rooftop-gio-homestay",
    title: "Solar Rooftop Gió Homestay",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Ninh Thuận",
    capacity: "12 kWp · Hybrid",
    scope:
      "Thiết kế lắp đặt điện mặt trời mái nghiêng thẩm mỹ cao cho Gió Homestay kèm tủ điện Hybrid bảo vệ và giám sát qua app.",
    videoUrl: null,
    images: [
      { url: "/images/projects/gio-1.jpg", caption: "Mặt tiền kiến trúc ấm cúng của Gió Homestay với mái pin" },
      { url: "/images/projects/gio-homestay.jpg", caption: "Công trình hoàn thiện đưa vào phục vụ khách du lịch" },
    ],
  },
  {
    id: "rooftop-sofar-hybrid",
    title: "Hệ thống Hybrid Sofar & Pin Lithium 16 kWh Hộ gia đình",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "6 – 12 kWp · Pin 16 kWh",
    scope:
      "Thi công lắp đặt trọn gói biến tần Hybrid Sofar, pin lưu trữ Lithium 51.2V 16 kWh và tủ điện đóng cắt ATS/SPD đi nẹp thẩm mỹ.",
    videoUrl: null,
    images: [
      { url: "/images/projects/sofar-sr-05.jpg", caption: "Combo Hybrid Sofar + Pin Lithium 16 kWh & tủ điện kỹ thuật" },
      { url: "/images/projects/sofar-sr-07.jpg", caption: "Đi máng nẹp cáp AC/DC kín gọn với đèn báo pha & đồng hồ" },
      { url: "/images/projects/sofar-sr-08.jpg", caption: "Lắp đặt tủ Hybrid Sofar trong nhà tối ưu tản nhiệt" },
      { url: "/images/projects/sofar-sr-09.jpg", caption: "Tủ Inverter + tủ AC/DC + Pin Lithium có bánh xe di động" },
      { url: "/images/projects/sofar-sr-10.jpg", caption: "Hệ thống Hybrid vận hành ổn định, chống mất điện ban đêm" },
    ],
  },
  {
    id: "rooftop-offgrid-truongtho",
    title: "Hệ thống Solar Off-grid Rẫy Trường Thọ & Mái nhà dân",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Trường Thọ · Nam Trung Bộ",
    capacity: "Off-grid Độc lập",
    scope:
      "Cung cấp nguồn điện mặt trời độc lập (Off-grid) cho khu nhà sàn, mái nhà dân vùng rẫy chưa có lưới điện quốc gia tại Trường Thọ.",
    videoUrl: "/videos/khoatom-ray-truong-tho.mp4",
    images: [
      { url: "/images/projects/truongtho-mai-offgrid.jpg", caption: "Mái nhà dân lắp đặt hệ thống tấm pin Off-grid bền vững" },
      { url: "/images/projects/truongtho-offgrid.jpg", caption: "Nhà sàn vùng rẫy Trường Thọ vận hành 100% điện mặt trời độc lập" },
      { url: "/images/projects/truongtho-vid_1.jpg", caption: "Lắp đặt pin cung cấp điện bơm tưới & sinh hoạt tại rẫy" },
      { url: "/images/projects/nhasan-vid_1.jpg", caption: "Flycam toàn cảnh khu vực đồng ruộng và nhà sàn Trường Thọ" },
      { url: "/images/projects/dongruong-vid_1.jpg", caption: "Hệ thống nhà kính và khu nhà rẫy dùng điện mặt trời" },
    ],
  },
  {
    id: "rooftop-tanhoi",
    title: "Hệ thống Solar Tân Hội & Inverter Lưu trữ Ecopower",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Tân Hội · Ninh Thuận / Lâm Đồng",
    capacity: "5 – 8 kWp Hybrid",
    scope:
      "Thi công dàn tấm pin áp mái kết hợp biến tần Lumentree / Ecopower giúp chủ nhà tự chủ điện ban ngày và dự phòng ban đêm.",
    videoUrl: null,
    images: [
      { url: "/images/projects/tanhoi-solar.jpg", caption: "Dàn tấm pin công trình Solar Tân Hội đón nắng sớm" },
      { url: "/images/projects/sofar-sr-02.jpg", caption: "Đấu nối biến tần Lumentree Off-grid & bộ chống sét DC/AC" },
      { url: "/images/projects/sofar-sr-03.jpg", caption: "Hệ thống biến tần kèm tủ pin lưu trữ LiFePO4 Ecopower" },
    ],
  },

  // =========================================================================
  // 3. NMĐG — Nhà máy Điện Gió (4 dự án tách riêng, 2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "nmdg-dam-nai",
    title: "NMĐG Đầm Nại (Cụm Tua-bin trên cánh đồng lúa xanh)",
    category: "nmdg",
    categoryLabel: "NMĐG",
    location: "Thuận Bắc · Ninh Thuận / Khánh Hòa",
    capacity: "Wind Farm 40+ MW",
    scope:
      "Hỗ trợ kỹ thuật kiểm tra trạm biến áp, tủ RMU chân trụ tua-bin, tiếp địa chống sét và bảo trì hạ tầng tại Nhà máy Điện Gió Đầm Nại.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/damnai-1.jpg", caption: "Bình minh trên cánh đồng lúa xanh và các trụ tua-bin Đầm Nại" },
      { url: "/images/projects/damnai-2.jpg", caption: "Cụm tua-bin gió vận hành giữa thung lũng đồng ruộng" },
      { url: "/images/projects/damnai-3.jpg", caption: "Tuyến đường công vụ nối liền các trụ tua-bin gió" },
      { url: "/images/projects/damnai-4.jpg", caption: "Toàn cảnh cánh đồng quê hương và hệ thống điện gió" },
      { url: "/images/projects/wind-dam-nai.jpg", caption: "Góc nhìn cận cảnh tua-bin đón gió tự nhiên" },
    ],
  },
  {
    id: "nmdg-trung-nam",
    title: "NMĐG Trung Nam (Trang trại Gió Quy mô lớn)",
    category: "nmdg",
    categoryLabel: "NMĐG",
    location: "Thuận Bắc · Khánh Hòa / Ninh Thuận",
    capacity: "152 MW Wind Farm",
    scope:
      "Phối hợp công tác kiểm tra hiện trường, tuyến đường dây truyền tải và hạng mục kỹ thuật phụ trợ tại tổ hợp Nhà máy Điện Gió Trung Nam.",
    videoUrl: null,
    images: [
      { url: "/images/projects/trungnam-1.jpg", caption: "Hoàng hôn tím ráng chiều tại Nhà máy Điện Gió Trung Nam" },
      { url: "/images/projects/trungnam-2.jpg", caption: "Tuyến trụ tua-bin gió trải dài dưới chân dãy núi" },
      { url: "/images/projects/trungnam-3.jpg", caption: "Bầu trời chuyển sắc cam vàng trên trang trại điện gió" },
      { url: "/images/projects/trungnam-4.jpg", caption: "Đèn báo không tỏa sáng trên hàng chục trụ gió lúc chạng vạng" },
    ],
  },
  {
    id: "nmdg-thuan-bac",
    title: "NMĐG Thuận Bắc (Thung lũng Gió & Tổ hợp Năng lượng)",
    category: "nmdg",
    categoryLabel: "NMĐG",
    location: "Thuận Bắc, Khánh Hòa",
    capacity: "Wind & Solar Valley",
    scope:
      "Bay Flycam khảo sát địa hình tuyến tua-bin gió, đường dây trung/cao áp và kiểm tra hành lang vận hành khu vực Thuận Bắc.",
    videoUrl: null,
    images: [
      { url: "/images/projects/thuanbac-1.jpg", caption: "Hoàng hôn rực rỡ tại thung lũng Điện Gió Thuận Bắc" },
      { url: "/images/projects/thuanbac-2.jpg", caption: "Toàn cảnh cụm tua-bin gió sườn núi nhìn từ Flycam" },
      { url: "/images/projects/thuanbac-3.jpg", caption: "Góc nhìn kết hợp điện gió và cánh đồng pin mặt trời bên dưới" },
      { url: "/images/projects/thuanbac-4.jpg", caption: "Hàng tua-bin gió vươn cao trên đồng bằng ven núi" },
      { url: "/images/projects/wind-thuan-bac.jpg", caption: "Cảnh quan tuyến truyền tải và trụ tua-bin Thuận Bắc" },
    ],
  },
  {
    id: "nmdg-savan-2",
    title: "NMĐG Savan 2 – Tua-bin GWH171-6.25MW (Cẩu lắp & Siêu trường)",
    category: "nmdg",
    categoryLabel: "NMĐG",
    location: "Savan · Công trường Điện gió",
    capacity: "Tua-bin 6.25 MW/trụ",
    scope:
      "Nhân sự KHOATOM trực tiếp tham gia công tác bốc dỡ thiết bị siêu trường, kiểm tra đốt tháp/nacelle GWH171-6.25MW và hỗ trợ cẩu lắp tua-bin gió.",
    videoUrl: null,
    images: [
      { url: "/images/projects/savan-1.jpg", caption: "Nhân sự KHOATOM kiểm tra đốt tháp gió Ø4981 GWH171-6.25MW" },
      { url: "/images/projects/savan-2.jpg", caption: "Công tác tiếp nhận thiết bị tua-bin gió tại bãi tập kết" },
      { url: "/images/projects/savan-3.jpg", caption: "Siêu cẩu bánh xích cẩu lắp trụ tua-bin giữa sương mù" },
      { url: "/images/tdc/tdc-cau-lap-dung-dien-gio.jpg", caption: "Thi công lắp dựng tổ máy điện gió công suất lớn" },
    ],
  },

  // =========================================================================
  // 4. VSCN — Vệ sinh Công nghiệp (3 dự án tách riêng, 2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "vscn-movenpick",
    title: "VSCN Vệ sinh & Bảo dưỡng Mái Solar Mövenpick Resort Cam Ranh",
    category: "vscn",
    categoryLabel: "VSCN",
    location: "Bãi Dài, Cam Ranh · Khánh Hòa",
    capacity: "Resort 5 sao · Hệ mái lớn",
    scope:
      "Vệ sinh công nghiệp bề mặt tấm pin trên mái khối kỹ thuật, kiểm tra chống ăn mòn hơi muối và bảo dưỡng hệ thống điện tại Mövenpick Resort.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/movenpick-mai.jpg", caption: "Toàn cảnh mái khu kỹ thuật Mövenpick Resort nhìn từ trên cao" },
      { url: "/images/projects/movenpick-kdl.jpg", caption: "Tổng thể khu du lịch Mövenpick Resort ven biển Bãi Dài" },
      { url: "/images/projects/movenpick-vscn.jpg", caption: "Kỹ sư kiểm tra, vệ sinh hệ thống tấm pin trên mái kỹ thuật" },
      { url: "/images/projects/movenpick-phongdien.jpg", caption: "Kiểm tra, vệ sinh công nghiệp phòng tủ điện trung tâm Resort" },
      { url: "/images/projects/movenpick-resort.jpg", caption: "Không gian xanh đẳng cấp vận hành nguồn điện ổn định" },
    ],
  },
  {
    id: "vscn-hondo",
    title: "VSCN Vệ sinh tấm pin Mái Solar Homestay Hòn Đỏ",
    category: "vscn",
    categoryLabel: "VSCN",
    location: "Hòn Đỏ · Ninh Hải, Khánh Hòa",
    capacity: "Rửa pin & Bảo dưỡng mái",
    scope:
      "Vệ sinh công nghiệp bề mặt tấm pin bám muối biển và bụi bẩn bằng chổi chuyên dụng mềm giúp phục hồi 15–22% sản lượng phát điện.",
    videoUrl: "/videos/khoatom-vscn-hondo.mp4",
    images: [
      { url: "/images/projects/hondo-vscn-1.jpg", caption: "Kỹ thuật viên trực tiếp chà rửa tấm pin bằng chổi chuyên dụng" },
      { url: "/images/projects/hondo-vscn-2.jpg", caption: "Làm sạch từng hàng pin bám muối biển trên mái Homestay" },
      { url: "/images/projects/hondo-vscn-3.jpg", caption: "Dàn tấm pin sau khi vệ sinh sạch bóng, khôi phục hiệu suất" },
    ],
  },
  {
    id: "vscn-son-my",
    title: "VSCN Rửa pin công nghiệp & Bay nhiệt FLIR quy mô MWp",
    category: "vscn",
    categoryLabel: "VSCN",
    location: "Nam Trung Bộ",
    capacity: "Gói VSCN MWp",
    scope:
      "Kết hợp vệ sinh tấm pin công nghiệp bằng máy bơm áp lực chuyên dụng với kiểm tra camera nhiệt FLIR phát hiện điểm nóng (Hotspot).",
    videoUrl: null,
    images: [
      { url: "/images/sectors/sector-cleaning-testing.jpg", caption: "Vệ sinh tấm pin quy mô công nghiệp và kiểm tra nhiệt" },
      { url: "/images/maintenance/step-thermal-inspection.jpg", caption: "Quét nhiệt hồng ngoại FLIR định kỳ trên giàn pin áp mái" },
      { url: "/images/projects/sonmy-31.jpg", caption: "Triển khai đồng bộ trên các phân khu nhà máy điện mặt trời" },
    ],
  },

  // =========================================================================
  // 5. DVSC — Dịch vụ Sửa chữa & Cải tạo (6 dự án tách riêng, 2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "dvsc-sua-chua-canh-quat",
    title: "DVSC Sửa chữa Cánh quạt & Tháp Tua-bin Điện gió",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "Công trường Điện gió · Nam Trung Bộ",
    capacity: "Cẩu sửa chữa Turbine",
    scope:
      "Huy động siêu cẩu chuyên dụng xử lý tháo lắp, bảo dưỡng sửa chữa cánh quạt tua-bin và kết cấu thân trụ tháp điện gió an toàn tuyệt đối.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/dvsc-blade-repair.jpg", caption: "Siêu cẩu sửa chữa, tháo lắp cánh quạt tua-bin điện gió trên mặt nước" },
      { url: "/images/projects/dvsc-tower-repair.jpg", caption: "Kỹ thuật viên xử lý lắp dựng và gia cố phần chân trụ tháp gió" },
      { url: "/images/projects/savan-4.jpg", caption: "Kiểm tra, sửa chữa cầu thang sàn thao tác bên trong trụ tua-bin" },
    ],
  },
  {
    id: "dvsc-thiet-bi-thoi-tiet",
    title: "DVSC Sửa chữa Thiết bị Quan trắc Thời tiết & Cột đo gió",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "NMĐMT BIM & Trạm Tri Hải",
    capacity: "SCADA · Quan trắc Meteo",
    scope:
      "Kiểm tra, sửa chữa bộ thu thập dữ liệu thời tiết (Datalogger, cảm biến bức xạ, tốc độ gió), đấu nối lại dây tín hiệu và truy xuất dữ liệu quan trắc.",
    videoUrl: null,
    images: [
      { url: "/images/projects/dvsc-weather-station.jpg", caption: "Kỹ sư sửa chữa tủ thu thập dữ liệu quan trắc thời tiết tại trạm Solar" },
      { url: "/images/projects/trihai-windmast-1.jpg", caption: "Kiểm tra cảm biến gió trên cao và dây cáp tín hiệu cột đo gió" },
    ],
  },
  {
    id: "dvsc-thao-do-pin-sieu-thi",
    title: "DVSC Tháo dỡ & Di dời Hệ thống Pin Mặt trời Siêu thị GO!",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "TTTM Siêu thị GO! · Khánh Hòa / Ninh Thuận",
    capacity: "Tháo dỡ · Di dời mái",
    scope:
      "Thực hiện quy trình tháo dỡ, phân loại, đóng gói và di dời toàn bộ hệ thống tấm pin mặt trời trên mái Siêu thị GO! đảm bảo an toàn công trình.",
    videoUrl: null,
    images: [
      { url: "/images/projects/dvsc-supermarket-remove.jpg", caption: "Toàn cảnh mặt bằng mái Siêu thị GO! thi công tháo dỡ hệ pin Solar" },
      { url: "/images/projects/dvsc-supermarket-detail.jpg", caption: "Cận cảnh dãy tấm pin mái siêu thị trước khi hạ xuống và thu hồi rail" },
    ],
  },
  {
    id: "dvsc-bim2-pdk",
    title: "DVSC Cải tạo Phòng Điều Khiển (PĐK) & Tủ nhị thứ BIM 2",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "Phước Minh, Thuận Nam",
    capacity: "Cải tạo PĐK · Nhị thứ",
    scope:
      "Cải tạo không gian vận hành Phòng Điều Khiển (PĐK), sắp xếp lại hệ thống máy trạm SCADA, kiểm tra tủ bảng nhị thứ và rơ-le bảo vệ.",
    videoUrl: null,
    images: [
      { url: "/images/projects/bim2-caipdk.jpg", caption: "Cải tạo Phòng Điều Khiển (PĐK) & bố trí hệ thống trạm giám sát" },
      { url: "/images/projects/bim2-tu-nhi-thu.jpg", caption: "Kiểm tra, đánh giá hệ thống tủ bảo vệ nhị thứ trong nhà trạm" },
      { url: "/images/projects/bim2-pdk.jpg", caption: "Mặt ngoài Nhà điều hành Trạm Biến áp NMĐMT BIM 2" },
    ],
  },
  {
    id: "dvsc-vinh-tan-4",
    title: "DVSC Cơ điện, Cáp động lực & Đo đếm NMNĐ Vĩnh Tân 4 (VT4)",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "Vĩnh Tân & TP. Phan Rang – Tháp Chàm",
    capacity: "Cơ điện · Đo đếm",
    scope:
      "Thi công cải tạo hệ thống điện, kéo cáp động lực, lắp đặt tủ bảng phân phối và kiểm định thiết bị đo đếm tại NMNĐ Vĩnh Tân 4 & Khu công vụ CC1.",
    videoUrl: null,
    images: [
      { url: "/images/projects/vt4-aerial.jpg", caption: "Toàn cảnh tổ hợp Nhà máy Nhiệt điện Vĩnh Tân 4 ven biển" },
      { url: "/images/projects/vt4-building.jpg", caption: "Khu nhà công vụ CC1 – Vĩnh Tân 4 thực hiện gói cải tạo cơ điện" },
      { url: "/images/projects/khoatom-worker-cable.jpg", caption: "Kỹ thuật viên KHOATOM kéo cáp động lực và đấu nối tủ điện" },
      { url: "/images/projects/thermal-vinh-tan.jpg", caption: "Hạ tầng kỹ thuật và hệ thống truyền tải tại khu vực Vĩnh Tân" },
    ],
  },
  {
    id: "dvsc-cmx-xoi-mon",
    title: "DVSC Xử lý Xói mòn Mương kè & Hạ tầng NMĐMT CMX (Sunseap)",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "Ninh Sơn · Ninh Thuận",
    capacity: "Xử lý xói mòn · Kè đá",
    scope:
      "Sửa chữa, gia cố kè đá hộc chống xói mòn mương thoát nước, san gạt mặt bằng công trường dưới dãy tấm pin bảo vệ móng cột tại NMĐMT CMX.",
    videoUrl: null,
    images: [
      { url: "/images/tdc/tdc-cmx-xoi-mon.jpg", caption: "Gia cố rãnh thoát nước bằng đá hộc chống xói mòn tại CMX" },
      { url: "/images/tdc/tdc-may-xuc-xe-ben.jpg", caption: "Huy động máy đào & xe ben vận chuyển vật liệu sửa chữa hạ tầng" },
      { url: "/images/tdc/tdc-tron-be-tong-coppha.jpg", caption: "Tổ đội trộn bê tông đổ mương kè và gia cố móng trụ" },
    ],
  },

  // =========================================================================
  // 6. Cánh đồng muối — 3 dự án tách riêng (2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "muoi-tri-hai",
    title: "Cánh đồng Muối Tri Hải & Khu vực Cầu Ninh Chữ",
    category: "muoi",
    categoryLabel: "Cánh đồng muối",
    location: "Tri Hải · Ninh Hải, Khánh Hòa",
    capacity: "Hạ tầng · Quay Flycam",
    scope:
      "Ghi nhận hiện trạng, khảo sát đê bao chắn sóng và kênh dẫn nước biển cho tổ hợp ruộng muối Tri Hải & khu vực Đầm Nại – Cầu Ninh Chữ.",
    featured: true,
    videoUrl: "/videos/khoatom-cau-ninh-chu.mp4",
    images: [
      { url: "/images/projects/muoi-trihai-1.jpg", caption: "Tuyển kè đập chắn sóng và kênh dẫn nước muối Tri Hải từ trên cao" },
      { url: "/images/projects/ninhchu-vid_1.jpg", caption: "Toàn cảnh cánh đồng muối ven vịnh và vùng dân cư Cầu Ninh Chữ" },
      { url: "/images/projects/ninhchu-vid_2.jpg", caption: "Các ô ruộng muối kết nối tự nhiên với hệ thống đầm ven biển" },
      { url: "/images/projects/ruongmuoi-vid_1.jpg", caption: "Cảnh quan mặt nước ruộng muối phẳng lặng lúc bình minh" },
    ],
  },
  {
    id: "muoi-quan-the-bim",
    title: "Cải tạo Hạ tầng Tổ hợp Cánh đồng Muối BIM – Quán Thẻ",
    category: "muoi",
    categoryLabel: "Cánh đồng muối",
    location: "Quán Thẻ · Thuận Nam",
    capacity: "Hạ tầng · Kè chống xói mòn",
    scope:
      "Thi công cải tạo bờ bao, mương dẫn nước biển, san gạt nền ô kết tinh và đường vận hành nội bộ tại Tổ hợp Cánh đồng Muối Quán Thẻ.",
    videoUrl: null,
    images: [
      { url: "/images/projects/muoi-quanthe-1.jpg", caption: "Ô kết tinh trắng mịn tại Tổ hợp Cánh đồng Muối Quán Thẻ" },
      { url: "/images/projects/muoi-quanthe-2.jpg", caption: "Đường dây điện và tua-bin gió chạy dọc bờ cánh đồng muối" },
      { url: "/images/projects/muoi-bim-quan-the.jpg", caption: "Cảnh quan mặt nước & kết cấu đê bao đồng muối Quán Thẻ" },
    ],
  },
  {
    id: "muoi-flycam-nam-trung-bo",
    title: "Khảo sát Flycam Tổ hợp Ruộng muối Ven biển Nam Trung Bộ",
    category: "muoi",
    categoryLabel: "Cánh đồng muối",
    location: "Nam Trung Bộ · Ven biển Ninh Hải",
    capacity: "Flycam Khảo sát & Quy hoạch",
    scope:
      "Ghi nhận hiện trạng tổng thể các ô ruộng muối, tuyến đê kè ven vịnh và hướng thoát lũ làm cơ sở thiết kế cải tạo hạ tầng.",
    videoUrl: "/videos/khoatom-ruong-muoi.mp4",
    images: [
      { url: "/images/projects/muoi-fl-1.jpg", caption: "Ruộng muối ven biển sáng rực dưới nắng sớm Nam Trung Bộ" },
      { url: "/images/projects/muoi-fl-2.jpg", caption: "Chi tiết các ô kết tinh và công tác thu hoạch trên đồng" },
      { url: "/images/projects/muoi-fl-3.jpg", caption: "Các ô ruộng chia ngăn chuẩn xác qua góc nhìn Flycam" },
      { url: "/images/projects/muoi-fl-4.jpg", caption: "Toàn cảnh vùng đồng muối giáp biển và bãi tập kết" },
    ],
  },

  // =========================================================================
  // 7. O&M — Vận hành và Bảo trì (5 dự án tách riêng, 2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "om-tram-110kv-bim2",
    title: "O&M Trạm Biến áp 110kV & Trụ chuyển tiếp BIM 2",
    category: "om",
    categoryLabel: "O&M",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "110kV – 220kV O&M",
    scope:
      "Thực hiện quy trình vận hành, bảo dưỡng định kỳ sân phân phối cao áp 110kV/220kV, trụ chuyển tiếp đường dây xuất tuyến và rải đá hộc trạm.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/bim2-truchuyentiep.jpg", caption: "Trụ chuyển tiếp đường dây xuất tuyến đấu nối lưới tại BIM 2" },
      { url: "/images/projects/bim2-tba-top.jpg", caption: "Toàn cảnh sân phân phối Trạm nâng áp 110kV từ trên cao" },
      { url: "/images/projects/bim2-tba-front.jpg", caption: "Mặt trước nhà điều hành và hệ thống xuất tuyến 110kV" },
      { url: "/images/projects/bim2-bay.jpg", caption: "Hệ thống ngăn lộ máy cắt và chống sét van cao áp" },
      { url: "/images/tdc/tdc-tram-220kv-da.jpg", caption: "Kiểm tra, vệ sinh mặt bằng rải đá dăm khu thiết bị 220kV" },
    ],
  },
  {
    id: "om-dz220kv-thuan-bac",
    title: "O&M Tuyến Đường dây 220kV Thuận Bắc & Lưới truyền tải",
    category: "om",
    categoryLabel: "O&M",
    location: "Thuận Bắc · Nam Trung Bộ",
    capacity: "ĐZ 220kV Cao áp",
    scope:
      "Kiểm tra hành lang an toàn lưới điện cao áp, sứ cách điện, cột cổng vượt tuyến và bảo trì đường dây 220kV khu vực Thuận Bắc.",
    videoUrl: null,
    images: [
      { url: "/images/projects/thuanbac-dz220.jpg", caption: "Tuyến đường dây 220kV Thuận Bắc vươn qua cánh đồng dưới cầu vồng" },
      { url: "/images/projects/bim2-pylon.jpg", caption: "Kiểm tra cột vượt và tuyến đường dây truyền tải cao thế" },
    ],
  },
  {
    id: "om-radisson-camranh",
    title: "O&M Hệ thống Điện & Phòng kỹ thuật Resort Radisson Cam Ranh",
    category: "om",
    categoryLabel: "O&M",
    location: "Bãi Dài, Cam Ranh · Khánh Hòa",
    capacity: "O&M Tủ điện · Resort",
    scope:
      "Trực kiểm tra thông số phòng điện trung tâm, bảo trì tủ phân phối MSB, đo nhiệt độ thanh cái và nghiệm thu vận hành an toàn tại Resort Radisson.",
    videoUrl: null,
    images: [
      { url: "/images/projects/radisson-resort.jpg", caption: "Toàn cảnh Resort Radisson Blu Cam Ranh bên bờ biển Bãi Dài" },
      { url: "/images/projects/radisson-om.jpg", caption: "Kỹ sư kiểm tra tủ đóng cắt và đồng hồ đo trong phòng điện Radisson" },
      { url: "/images/tdc/tdc-tu-dien-inverter.jpg", caption: "Theo dõi thông số vận hành tủ điều khiển công nghiệp" },
    ],
  },
  {
    id: "om-cot-do-gio-tri-hai",
    title: "O&M Cột đo gió Tri Hải & Trạm Quan trắc Thời tiết",
    category: "om",
    categoryLabel: "O&M",
    location: "Tri Hải · Ninh Hải, Khánh Hòa",
    capacity: "Trạm đo gió · SCADA",
    scope:
      "Bảo dưỡng định kỳ kết cấu dây néo cột đo gió, vệ sinh kiểm tra cảm biến anemometer và trích xuất nhật ký tốc độ gió phục vụ dự án.",
    videoUrl: null,
    images: [
      { url: "/images/projects/trihai-windmast-1.jpg", caption: "Leo cao bảo dưỡng, kiểm tra thiết bị trên thân cột đo gió Tri Hải" },
      { url: "/images/projects/dvsc-weather-station.jpg", caption: "Kiểm tra hộp tủ truyền dữ liệu quan trắc thời tiết liên tục" },
    ],
  },
  {
    id: "om-scada-traco",
    title: "O&M Cụm ĐMT Trà Co (6 Trạm – Giám sát SCADA 24/7)",
    category: "om",
    categoryLabel: "O&M",
    location: "Bác Ái, Khánh Hòa",
    capacity: "6 Trạm · SCADA 24/7",
    scope:
      "Quản lý vận hành 24/7 qua hệ thống SCADA tập trung, giám sát đường dây, theo dõi PR và tối ưu công suất phát cho 6 trạm Cụm ĐMT Trà Co.",
    videoUrl: null,
    images: [
      { url: "/images/sectors/sector-scada-om.jpg", caption: "Trung tâm giám sát SCADA 24/7 phân tích sản lượng & cảnh báo" },
      { url: "/images/maintenance/step-remote-intake.jpg", caption: "Tiếp nhận nhật ký vận hành & phân tích chỉ số sự cố từ xa" },
      { url: "/images/maintenance/step-handover-app.jpg", caption: "Bàn giao quy trình giám sát trực tuyến qua app di động" },
    ],
  },

  // =========================================================================
  // 8. KSTK — Khảo sát & Thiết kế Kỹ thuật (3 dự án tách riêng, 2-5 ảnh/dự án)
  // =========================================================================
  {
    id: "kstk-carport-vinfast",
    title: "KSTK Thiết kế Mái che Solar Carport & Trạm sạc EV VinFast Bảo An",
    category: "kstk",
    categoryLabel: "KSTK",
    location: "Bảo An, Khánh Hòa",
    capacity: "150 kWp · Solar Carport",
    scope:
      "Khảo sát phụ tải trụ sạc nhanh DC, bay Flycam mặt bằng, tính toán kết cấu khung thép mái che bãi đỗ xe và dựng mô hình 3D thi công.",
    featured: true,
    videoUrl: "/videos/tram-sac-vinfast.mp4",
    images: [
      { url: "/images/sketchup/sketchup-solar-canopy.png", caption: "Bản vẽ thiết kế 3D mái che Solar Carport tích hợp trạm sạc EV" },
      { url: "/images/projects/vinfast-vid_1.jpg", caption: "Flycam hiện trạng mặt bằng bãi xe trạm sạc VinFast Bảo An" },
      { url: "/images/projects/vinfast-vid_2.jpg", caption: "Khảo sát tuyến kéo nguồn điện 3 pha từ trạm biến áp khu vực" },
      { url: "/images/projects/vinfast-vid_3.jpg", caption: "Góc nhìn tổng thể khu vực thi công hạ tầng trạm sạc điện" },
      { url: "/images/hero-models/model-4-workshop-ev.jpg", caption: "Mô hình kết hợp mái Solar cấp nguồn cho trạm sạc xe điện" },
    ],
  },
  {
    id: "kstk-cang-mytan",
    title: "KSTK Khảo sát Flycam Khu vực Cảng Mỹ Tân & Đô thị Ven biển",
    category: "kstk",
    categoryLabel: "KSTK",
    location: "Mỹ Tân · Ninh Hải, Khánh Hòa",
    capacity: "Flycam 3D · Mặt bằng",
    scope:
      "Bay Flycam thu thập hình ảnh địa hình, đánh giá kết cấu mái kho bãi ven biển và hướng bức xạ nắng phục vụ thiết kế tối ưu Solar Rooftop.",
    videoUrl: null,
    images: [
      { url: "/images/projects/mytan-fl-1.jpg", caption: "Bãi biển và tuyến bờ kè khu vực Mỹ Tân lúc bình minh" },
      { url: "/images/projects/mytan-fl-2.jpg", caption: "Toàn cảnh vũng neo đậu tàu cá và cụm nhà xưởng Cảng Mỹ Tân" },
      { url: "/images/projects/mytan-fl-3.jpg", caption: "Mặt bằng khu dân cư và kho bãi ven cảng phục vụ khảo sát KSTK" },
    ],
  },
  {
    id: "kstk-tracdac-bvthaihoa",
    title: "KSTK Trắc đạc Leica & Thiết kế Hệ ĐMT 3 pha Bệnh viện Thái Hòa",
    category: "kstk",
    categoryLabel: "KSTK",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "50 kWp 3 Pha · KSTK",
    scope:
      "Đo đạc cao độ bằng máy toàn đạc Leica, kiểm tra kết cấu chịu lực sàn mái và bố trí bản vẽ thi công giàn pin 50 kWp bám tải bệnh viện.",
    videoUrl: null,
    images: [
      { url: "/images/tdc/tdc-trac-dac-leica.jpg", caption: "Kỹ sư trắc đạc đo cao độ thực địa bằng máy toàn đạc Leica" },
      { url: "/images/sketchup/real-bv-thai-hoa.jpg", caption: "Mặt bằng hoàn thiện hệ giàn pin 50 kWp Bệnh viện Thái Hòa" },
      { url: "/images/sketchup/real-bim2-progress.jpg", caption: "Hồ sơ bản vẽ mặt bằng bố trí chuỗi pin chuẩn kỹ thuật" },
    ],
  },
];

function matchDbProjectToCategory(p: Project): Exclude<ProjectCategoryKey, "video"> {
  const hay = `${p.title} ${p.location || ""} ${p.capacity || ""}`.toLowerCase();
  if (hay.includes("vệ sinh") || hay.includes("vscn") || hay.includes("rửa pin")) return "vscn";
  if (
    hay.includes("cải tạo") ||
    hay.includes("sửa chữa") ||
    hay.includes("dvsc") ||
    hay.includes("xói mòn") ||
    hay.includes("vĩnh tân") ||
    hay.includes("tháo dỡ") ||
    hay.includes("cánh quạt")
  ) {
    return "dvsc";
  }
  if (hay.includes("muối") || hay.includes("quán thẻ") || hay.includes("tri hải")) return "muoi";
  if (hay.includes("gió") || hay.includes("đầm nại") || hay.includes("thuận bắc") || hay.includes("trung nam") || hay.includes("savan")) {
    return "nmdg";
  }
  if (hay.includes("o&m") || hay.includes("scada") || hay.includes("vận hành") || hay.includes("trà co") || hay.includes("220kv")) {
    return "om";
  }
  if (hay.includes("khảo sát") || hay.includes("thiết kế") || hay.includes("kstk") || hay.includes("trạm sạc")) {
    return "kstk";
  }
  if (
    hay.includes("áp mái") ||
    hay.includes("hybrid") ||
    hay.includes("cà ná") ||
    hay.includes("homestay") ||
    hay.includes("rooftop") ||
    hay.includes("cơm gà") ||
    hay.includes("tiền thân") ||
    hay.includes("cc1")
  ) {
    return "rooftop";
  }
  return "nmdmt";
}

function matchDbProjectToExistingId(p: Project): string | null {
  const hay = `${p.title} ${p.location || ""}`.toLowerCase();
  if (hay.includes("sơn mỹ")) return "nmdmt-son-my-31";
  if (hay.includes("bim 2")) return "nmdmt-bim2";
  if (hay.includes("adani")) return "nmdmt-adani";
  if (hay.includes("xuân thiện")) return "nmdmt-xuan-thien";
  if (hay.includes("nhơn hải")) return "nmdmt-nhon-hai";
  if (hay.includes("mỹ sơn")) return "nmdmt-my-son";
  if (hay.includes("thiên tân")) return "nmdmt-thien-tan-14";
  if (hay.includes("trà co") || hay.includes("trà cổ")) return "om-scada-traco";
  if (hay.includes("vĩnh tân") || hay.includes("vt4")) return "dvsc-vinh-tan-4";
  if (hay.includes("cc1")) return "rooftop-cc1-phanrang";
  if (hay.includes("vinfast") || hay.includes("trạm sạc")) return "kstk-carport-vinfast";
  if (hay.includes("muối") && (hay.includes("quán thẻ") || hay.includes("bim"))) return "muoi-quan-the-bim";
  if (hay.includes("tri hải") && hay.includes("muối")) return "muoi-tri-hai";
  if (hay.includes("đầm nại")) return "nmdg-dam-nai";
  if (hay.includes("thuận bắc")) return "nmdg-thuan-bac";
  if (hay.includes("trung nam")) return "nmdg-trung-nam";
  if (hay.includes("savan") || hay.includes("xavan")) return "nmdg-savan-2";
  if (hay.includes("cơm gà")) return "rooftop-comga-chungo";
  if (hay.includes("tiền thân") || hay.includes("tiến thân")) return "rooftop-tienthan";
  if (hay.includes("cà ná") || hay.includes("chú xuân")) return "rooftop-chu-xuan-ca-na";
  return null;
}

/**
 * Xây dựng danh sách dự án tách biệt hoàn toàn (không gộp dự án khác nhau),
 * đảm bảo mỗi dự án có từ 2 đến 5 ảnh khác nhau + video Flycam gắn logo KHOATOM.
 */
export function buildUnifiedProjects(dbProjects: Project[]): UnifiedProject[] {
  const merged = CURATED_FLAGSHIP_PROJECTS.map((item) => ({
    ...item,
    images: item.images.slice(0, 5),
  }));
  const matchedIds = new Set<string>();

  for (const dbp of dbProjects) {
    const existingId = matchDbProjectToExistingId(dbp);
    if (existingId) {
      matchedIds.add(dbp.id);
      const existing = merged.find((m) => m.id === existingId);
      if (
        existing &&
        dbp.imageUrl &&
        existing.images.length < 5 &&
        !existing.images.some((img) => img.url === dbp.imageUrl)
      ) {
        existing.images.unshift({ url: dbp.imageUrl, caption: dbp.title });
        existing.images = existing.images.slice(0, 5);
      }
    }
  }

  for (const dbp of dbProjects) {
    if (matchedIds.has(dbp.id)) continue;
    const cat = matchDbProjectToCategory(dbp);
    const catLabel = PROJECT_CATEGORIES.find((c) => c.key === cat)?.label || "NMĐMT";
    const imgUrl = dbp.imageUrl || "/images/projects/rooftop-commercial-done.jpg";
    merged.push({
      id: dbp.id,
      title: dbp.title,
      category: cat,
      categoryLabel: catLabel,
      location: dbp.location || "Khánh Hòa / Nam Trung Bộ",
      capacity: dbp.capacity || "Hoàn thiện kỹ thuật",
      scope: `Dự án do KHOATOM thực hiện triển khai, lắp đặt và bàn giao nghiệm thu tại ${
        dbp.location || "Khánh Hòa"
      }.`,
      images: [
        { url: imgUrl, caption: dbp.title },
        { url: "/images/sectors/sector-nmdmt.jpg", caption: "Kiểm tra nghiệm thu chất lượng công trình" },
      ],
      videoUrl: null,
    });
  }

  return merged;
}
