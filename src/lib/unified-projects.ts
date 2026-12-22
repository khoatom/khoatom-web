import type { Project } from "@prisma/client";

export type ProjectCategoryKey =
  | "nmdmt"
  | "rooftop"
  | "nmdg"
  | "vscn"
  | "dvsc"
  | "muoi"
  | "om"
  | "kstk";

export interface ProjectSlideImage {
  url: string;
  caption: string;
}

export interface UnifiedProject {
  id: string;
  title: string;
  category: ProjectCategoryKey;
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
];

const CURATED_FLAGSHIP_PROJECTS: UnifiedProject[] = [
  // =========================================================================
  // 1. NMĐMT — Nhà máy Điện Mặt Trời (tách riêng từng nhà máy)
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
    id: "nmdmt-my-son",
    title: "NMĐMT Mỹ Sơn (Phân khu Mở rộng)",
    category: "nmdmt",
    categoryLabel: "NMĐMT",
    location: "Mỹ Sơn · Ninh Sơn, Ninh Thuận",
    capacity: "50+ MWp",
    scope:
      "Kiểm tra, bảo dưỡng tuyến pin, phát quang hành lang và rà soát tiếp địa kết cấu tại Nhà máy Điện Mặt Trời Mỹ Sơn.",
    videoUrl: null,
    images: [
      { url: "/images/projects/myson-main.jpg", caption: "Hàng tấm pin sạch đẹp tại phân khu NMĐMT Mỹ Sơn" },
      { url: "/images/projects/solar-my-son-field.jpg", caption: "Hệ thống khung giàn thép mạ kẽm và tuyến đường nội bộ" },
      { url: "/images/projects/solar-farm-myson.jpg", caption: "Toàn cảnh hành lang chuỗi pin và nhà trạm vận hành" },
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
  // 2. Solar Rooftop — Tách riêng từng công trình áp mái
  // =========================================================================
  {
    id: "rooftop-comga-chungo",
    title: "Solar Rooftop Quán Cơm gà Chú Ngộ (20 kWp – 70 Nguyễn Văn Cừ)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "70 Nguyễn Văn Cừ, Phan Rang – Tháp Chàm",
    capacity: "20 kWp · Khung giàn cao",
    scope:
      "Thiết kế 3D, dựng hệ khung giàn thép mạ kẽm vượt dàn nóng điều hòa sân thượng và lắp đặt hoàn thiện hệ thống 20 kWp giảm hóa đơn điện ban ngày.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/tdc/tdc-chu-ngo-20kw.jpg", caption: "Flycam toàn cảnh mái pin 20 kWp Quán Cơm gà Chú Ngộ" },
      { url: "/images/projects/comga-1.jpg", caption: "Bề mặt tấm pin thẳng hàng phủ trên khu vực sân thượng" },
      { url: "/images/projects/comga-2.jpg", caption: "Kết cấu giàn khung thép cao ráo che nắng cho hệ điều hòa" },
    ],
  },
  {
    id: "rooftop-tienthan",
    title: "Solar Rooftop Nhà xưởng Công ty TNHH Tiền Thân (3 Pha)",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "100+ kWp · 3 Pha",
    scope:
      "Lắp đặt trọn gói hệ thống điện mặt trời áp mái nhà xưởng kho thép Hòa Phát – Công ty TNHH Tiền Thân, dùng rail & kẹp nhôm anod chịu gió biển.",
    videoUrl: "/videos/tien-than.mp4",
    images: [
      { url: "/images/projects/tienthan-1.jpg", caption: "Flycam toàn cảnh mái nhà xưởng Công ty TNHH Tiền Thân" },
      { url: "/images/projects/rooftop-tien-than.jpg", caption: "Dàn tấm pin lắp đặt thẳng tuyến trên mái tôn công nghiệp" },
      { url: "/images/projects/rooftop-commercial-done.jpg", caption: "Nghiệm thu bàn giao công trình áp mái thương mại 3 pha" },
    ],
  },
  {
    id: "rooftop-cc1-phanrang",
    title: "Solar Rooftop Tòa nhà Chung cư CC1 Phan Rang",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "TP. Phan Rang – Tháp Chàm, Ninh Thuận",
    capacity: "Hệ mái + Inverter ABB",
    scope:
      "Lắp đặt hoàn thiện dàn pin mái tòa nhà Chung cư CC1, thi công máng cáp, lắp đặt biến tần ABB và kiểm định tủ công tơ đo đếm.",
    videoUrl: null,
    images: [
      { url: "/images/projects/cc1-1.jpg", caption: "Dàn tấm pin lắp đặt trên mái tòa nhà Chung cư CC1" },
      { url: "/images/projects/cc1-2.jpg", caption: "Mặt đứng tòa nhà Chung cư CC1 kết hợp hệ thống điện mặt trời" },
      { url: "/images/projects/cc1-3.jpg", caption: "Kỹ sư KHOATOM kiểm tra đấu nối tủ công tơ & bảo vệ" },
      { url: "/images/projects/cc1-4.jpg", caption: "Hoàn thiện lắp đặt biến tần ABB và tủ phân phối AC/DC" },
    ],
  },
  {
    id: "rooftop-mytan-factory",
    title: "Solar Rooftop Kho xưởng Khu vực Cảng Mỹ Tân",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Mỹ Tân · Ninh Hải, Khánh Hòa",
    capacity: "Áp mái Nhà xưởng",
    scope:
      "Thi công lắp đặt hệ thống áp mái chống nóng mái tôn cho nhà xưởng chế biến & kho vận khu vực Cảng Mỹ Tân.",
    videoUrl: null,
    images: [
      { url: "/images/projects/mytan-rooftop-1.jpg", caption: "Hệ pin mặt trời lắp sát mái tôn xanh khu vực Cảng Mỹ Tân" },
      { url: "/images/projects/rooftop-mytan-factory.jpg", caption: "Toàn cảnh mái tôn lắp pin giúp cách nhiệt xưởng bên dưới" },
      { url: "/images/projects/my-tan-rooftop.jpg", caption: "Kiểm tra nghiệm thu tuyến dây và hệ số phát điện" },
    ],
  },
  {
    id: "rooftop-cana-chuxuan",
    title: "Solar Rooftop & Hybrid Nhà Chú Xuân – Cà Ná",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Cà Ná · Thuận Nam, Khánh Hòa",
    capacity: "6.6 kWp · Pin 10.2 kWh",
    scope:
      "Thiết kế lắp đặt hệ thống Solar Hybrid lưu trữ Lithium 10.24 kWh hướng biển Cà Ná, sử dụng vật tư inox/nhôm chống ăn mòn muối biển.",
    videoUrl: "/videos/chu-xuan-ca-na.mp4",
    images: [
      { url: "/images/projects/cana-1.jpg", caption: "Dàn pin áp mái Cà Ná nhìn thẳng ra vịnh biển xanh" },
      { url: "/images/projects/chu-xuan-ca-na.jpg", caption: "Hệ thống khung giàn chắc chắn chống gió bão ven biển" },
      { url: "/images/projects/rooftop-cana-coastal.jpg", caption: "Công trình hoàn thiện vận hành ổn định 24/7" },
      { url: "/images/projects/cana-2.jpg", caption: "Không gian sân thượng kết hợp mái che tấm pin mát mẻ" },
    ],
  },
  {
    id: "rooftop-homestay-myhiep",
    title: "Solar Rooftop Homestay Mỹ Hiệp (Ven biển)",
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
    id: "rooftop-nha-tro-phanrang",
    title: "Solar Rooftop Khu Lưu trú & Nhà phố Đô thị Phan Rang",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "TP. Phan Rang – Tháp Chàm",
    capacity: "10 – 15 kWp",
    scope:
      "Phủ kín mái tôn khu nhà trọ – lưu trú đô thị, tối ưu sản lượng cho nhiều phòng điều hòa đồng thời chống nóng mái hiệu quả.",
    videoUrl: null,
    images: [
      { url: "/images/projects/nhatro-1.jpg", caption: "Flycam công trình đã hoàn thiện phủ kín toàn bộ mái nhà trọ" },
      { url: "/images/projects/phanrang-1.jpg", caption: "Góc nhìn từ trên cao cụm nhà phố áp mái tại Phan Rang" },
      { url: "/images/projects/rooftop-nha-tro.jpg", caption: "Bố trí dãy pin gọn gàng, tối đa hóa diện tích mái sử dụng" },
      { url: "/images/projects/rooftop-urban-residential.jpg", caption: "Cảnh quan khu dân cư hiện đại tích hợp năng lượng xanh" },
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
      { url: "/images/projects/sofar-sr-04.jpg", caption: "Biến tần Hybrid và tủ điện bảo vệ lắp đặt gọn gàng" },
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
      { url: "/images/projects/sofar-sr-11.jpg", caption: "Lắp đặt ngoài trời có mái che bảo vệ thiết bị chuẩn IP65" },
    ],
  },
  {
    id: "rooftop-offgrid-truongtho",
    title: "Hệ thống Solar Off-grid Trường Thọ & Solar Tân Hội",
    category: "rooftop",
    categoryLabel: "Solar Rooftop",
    location: "Trường Thọ · Tân Hội, Ninh Thuận",
    capacity: "Off-grid & Bám tải",
    scope:
      "Cung cấp nguồn điện độc lập cho khu nhà vườn vùng chưa kéo lưới điện (Trường Thọ) và lắp đặt mái Solar Tân Hội kèm biến tần Ecopower/Lumentree.",
    videoUrl: null,
    images: [
      { url: "/images/projects/truongtho-offgrid.jpg", caption: "Nhà sàn vùng xa sử dụng hệ thống điện mặt trời độc lập Trường Thọ" },
      { url: "/images/projects/tanhoi-solar.jpg", caption: "Dàn tấm pin công trình Solar Tân Hội đón nắng sớm" },
      { url: "/images/projects/sofar-sr-02.jpg", caption: "Đấu nối biến tần Lumentree Off-grid & bộ chống sét DC/AC" },
      { url: "/images/projects/sofar-sr-03.jpg", caption: "Hệ thống biến tần kèm tủ pin lưu trữ LiFePO4 Ecopower" },
    ],
  },

  // =========================================================================
  // 3. NMĐG — Nhà máy Điện Gió (tách riêng từng nhà máy)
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
    location: "Savan · Quảng Bình / Công trường Gió",
    capacity: "Tua-bin 6.25 MW/trụ",
    scope:
      "Nhân sự KHOATOM trực tiếp tham gia công tác bốc dỡ thiết bị siêu trường, kiểm tra đốt tháp/nacelle GWH171-6.25MW và hỗ trợ cẩu lắp tua-bin gió.",
    videoUrl: null,
    images: [
      { url: "/images/projects/savan-1.jpg", caption: "Nhân sự KHOATOM kiểm tra đốt tháp gió Ø4981 GWH171-6.25MW" },
      { url: "/images/projects/savan-2.jpg", caption: "Công tác tiếp nhận thiết bị tua-bin gió tại bãi tập kết" },
      { url: "/images/projects/savan-3.jpg", caption: "Siêu cẩu bánh xích cẩu lắp trụ tua-bin giữa sương mù" },
      { url: "/images/projects/savan-4.jpg", caption: "Lắp đặt thang sàn và hạng mục cơ khí chân trụ gió" },
      { url: "/images/tdc/tdc-cau-lap-dung-dien-gio.jpg", caption: "Thi công lắp dựng tổ máy điện gió công suất lớn" },
    ],
  },

  // =========================================================================
  // 4. VSCN — Vệ sinh Công nghiệp & Rửa pin mặt trời
  // =========================================================================
  {
    id: "vscn-hondo",
    title: "VSCN Vệ sinh tấm pin Mái Solar Homestay Hòn Đỏ",
    category: "vscn",
    categoryLabel: "VSCN",
    location: "Hòn Đỏ · Ninh Hải, Khánh Hòa",
    capacity: "Rửa pin & Bảo dưỡng mái",
    scope:
      "Vệ sinh công nghiệp bề mặt tấm pin bị bám bụi biển và phân chim bằng chổi chuyên dụng mềm & nước sạch giúp phục hồi 15–22% sản lượng.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/hondo-vscn-1.jpg", caption: "Kỹ thuật viên trực tiếp chà rửa tấm pin bằng chổi chuyên dụng" },
      { url: "/images/projects/hondo-vscn-2.jpg", caption: "Làm sạch từng hàng pin bám muối biển trên mái Homestay" },
      { url: "/images/projects/hondo-vscn-3.jpg", caption: "Dàn tấm pin sau khi vệ sinh sạch bóng, khôi phục hiệu suất" },
    ],
  },
  {
    id: "vscn-movenpick",
    title: "VSCN Vệ sinh & Bảo dưỡng Mái Solar Mövenpick Resort Cam Ranh",
    category: "vscn",
    categoryLabel: "VSCN",
    location: "Bãi Dài, Cam Ranh · Khánh Hòa",
    capacity: "Resort 5 sao · Hệ mái lớn",
    scope:
      "Kiểm tra định kỳ, vệ sinh công nghiệp bề mặt tấm pin và hệ thống khung giàn chống ăn mòn hơi muối cho khối kỹ thuật mái Resort Mövenpick.",
    videoUrl: null,
    images: [
      { url: "/images/projects/movenpick-resort.jpg", caption: "Toàn cảnh khu nghỉ dưỡng ven biển Mövenpick Resort Cam Ranh" },
      { url: "/images/projects/movenpick-vscn.jpg", caption: "Kỹ sư thi công kiểm tra, vệ sinh hệ thống tấm pin trên mái" },
      { url: "/images/projects/movenpick-cam-ranh.jpg", caption: "Công tác bảo dưỡng kỹ thuật tại công trường khu vực Bãi Dài" },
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
  // 5. DVSC — Dịch vụ Sửa chữa & Cải tạo
  // =========================================================================
  {
    id: "dvsc-bim2-pdk",
    title: "DVSC Cải tạo Phòng Điều Khiển (PĐK) & Tủ nhị thứ BIM 2",
    category: "dvsc",
    categoryLabel: "DVSC",
    location: "Phước Minh, Thuận Nam",
    capacity: "Cải tạo PĐK · Nhị thứ",
    scope:
      "Cải tạo không gian vận hành Phòng Điều Khiển (PĐK), sắp xếp lại hệ thống máy trạm SCADA, kiểm tra tủ bảng nhị thứ và rơ-le bảo vệ.",
    featured: true,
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
  // 6. Cánh đồng muối — Cải tạo & Flycam Cánh đồng muối
  // =========================================================================
  {
    id: "muoi-quan-the-bim",
    title: "Cải tạo Hạ tầng Tổ hợp Cánh đồng Muối BIM – Quán Thẻ",
    category: "muoi",
    categoryLabel: "Cánh đồng muối",
    location: "Quán Thẻ · Thuận Nam",
    capacity: "Hạ tầng · Kè chống xói mòn",
    scope:
      "Thi công cải tạo bờ bao, mương dẫn nước biển, san gạt nền ô kết tinh và đường vận hành nội bộ tại Tổ hợp Cánh đồng Muối Quán Thẻ.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/muoi-quanthe-1.jpg", caption: "Ô kết tinh trắng mịn tại Tổ hợp Cánh đồng Muối Quán Thẻ" },
      { url: "/images/projects/muoi-quanthe-2.jpg", caption: "Đường dây điện và tua-bin gió chạy dọc bờ cánh đồng muối" },
      { url: "/images/projects/muoi-bim-quan-the.jpg", caption: "Cảnh quan mặt nước & kết cấu đê bao đồng muối Quán Thẻ" },
    ],
  },
  {
    id: "muoi-flycam-nam-trung-bo",
    title: "Khảo sát Flycam Tổ hợp Cánh đồng Muối Ven biển Nam Trung Bộ",
    category: "muoi",
    categoryLabel: "Cánh đồng muối",
    location: "Nam Trung Bộ · Ven biển Ninh Hải",
    capacity: "Flycam Khảo sát & Quy hoạch",
    scope:
      "Ghi nhận hiện trạng tổng thể các ô ruộng muối, tuyến đê kè ven vịnh và hướng thoát lũ làm cơ sở thiết kế cải tạo hạ tầng.",
    videoUrl: null,
    images: [
      { url: "/images/projects/muoi-fl-1.jpg", caption: "Ruộng muối ven biển sáng rực dưới nắng sớm Nam Trung Bộ" },
      { url: "/images/projects/muoi-fl-2.jpg", caption: "Chi tiết các ô kết tinh và công tác thu hoạch trên đồng" },
      { url: "/images/projects/muoi-fl-3.jpg", caption: "Các ô ruộng chia ngăn chuẩn xác qua góc nhìn Flycam" },
      { url: "/images/projects/muoi-fl-4.jpg", caption: "Toàn cảnh vùng đồng muối giáp biển và bãi tập kết" },
    ],
  },

  // =========================================================================
  // 7. O&M — Vận hành và Bảo trì (O&M)
  // =========================================================================
  {
    id: "om-tram-110kv-bim2",
    title: "O&M Trạm Biến áp Nâng áp 110kV/220kV & Sân phân phối",
    category: "om",
    categoryLabel: "O&M",
    location: "Khánh Hòa · Nam Trung Bộ",
    capacity: "110kV – 220kV O&M",
    scope:
      "Thực hiện quy trình vận hành, bảo dưỡng định kỳ sân phân phối cao áp 110kV/220kV, máy cắt, dao cách ly, rải đá hộc và thí nghiệm định kỳ.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/bim2-tba-top.jpg", caption: "Toàn cảnh sân phân phối Trạm nâng áp 110kV từ trên cao" },
      { url: "/images/projects/bim2-tba-front.jpg", caption: "Mặt trước nhà điều hành và hệ thống xuất tuyến 110kV" },
      { url: "/images/projects/bim2-bay.jpg", caption: "Hệ thống ngăn lộ máy cắt và chống sét van cao áp" },
      { url: "/images/tdc/tdc-tram-220kv-da.jpg", caption: "Kiểm tra, vệ sinh mặt bằng rải đá dăm khu thiết bị 220kV" },
    ],
  },
  {
    id: "om-radisson-camranh",
    title: "O&M Kiểm tra Tủ điện & Vận hành Kỹ thuật Resort Radisson Cam Ranh",
    category: "om",
    categoryLabel: "O&M",
    location: "Bãi Dài, Cam Ranh · Khánh Hòa",
    capacity: "O&M Tủ điện · Resort",
    scope:
      "Trực kiểm tra thông số phòng điện trung tâm, bảo trì tủ phân phối MSB, đo nhiệt độ thanh cái và nghiệm thu vận hành an toàn.",
    videoUrl: null,
    images: [
      { url: "/images/projects/radisson-om.jpg", caption: "Kỹ sư kiểm tra tủ đóng cắt và đồng hồ đo trong phòng điện Radisson" },
      { url: "/images/tdc/tdc-tu-dien-inverter.jpg", caption: "Theo dõi thông số vận hành tủ điều khiển công nghiệp" },
      { url: "/images/maintenance/step-remote-intake.jpg", caption: "Tiếp nhận nhật ký vận hành & phân tích chỉ số sự cố từ xa" },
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
      { url: "/images/projects/bim2-pylon.jpg", caption: "Kiểm tra cột vượt và tuyến đường dây xuất tuyến nhà máy" },
      { url: "/images/maintenance/step-handover-app.jpg", caption: "Bàn giao quy trình giám sát trực tuyến qua app di động" },
    ],
  },

  // =========================================================================
  // 8. KSTK — Khảo sát & Thiết kế Kỹ thuật
  // =========================================================================
  {
    id: "kstk-cang-mytan",
    title: "KSTK Khảo sát Flycam Khu vực Cảng Mỹ Tân & Đô thị Ven biển",
    category: "kstk",
    categoryLabel: "KSTK",
    location: "Mỹ Tân · Ninh Hải, Khánh Hòa",
    capacity: "Flycam 3D · Mặt bằng",
    scope:
      "Bay Flycam thu thập hình ảnh địa hình, đánh giá kết cấu mái kho bãi ven biển và hướng bức xạ nắng phục vụ thiết kế tối ưu Solar Rooftop.",
    featured: true,
    videoUrl: null,
    images: [
      { url: "/images/projects/mytan-fl-1.jpg", caption: "Bãi biển và tuyến bờ kè khu vực Mỹ Tân lúc bình minh" },
      { url: "/images/projects/mytan-fl-2.jpg", caption: "Toàn cảnh vũng neo đậu tàu cá và cụm nhà xưởng Cảng Mỹ Tân" },
      { url: "/images/projects/mytan-fl-3.jpg", caption: "Mặt bằng khu dân cư và kho bãi ven cảng phục vụ khảo sát KSTK" },
    ],
  },
  {
    id: "kstk-carport-vinfast",
    title: "KSTK Thiết kế Mái che Solar Carport & Trạm sạc EV VinFast Bảo An",
    category: "kstk",
    categoryLabel: "KSTK",
    location: "Bảo An, Khánh Hòa",
    capacity: "150 kWp · Solar Carport",
    scope:
      "Khảo sát phụ tải trụ sạc nhanh DC, tính toán kết cấu khung thép mái che bãi đỗ xe năng lượng mặt trời và dựng mô hình 3D thi công.",
    videoUrl: "/videos/tram-sac-vinfast.mp4",
    images: [
      { url: "/images/sketchup/sketchup-solar-canopy.png", caption: "Bản vẽ thiết kế 3D mái che Solar Carport tích hợp trạm sạc EV" },
      { url: "/images/hero-models/model-4-workshop-ev.jpg", caption: "Mô hình tổng thể kết hợp mái Solar cấp nguồn cho xe điện" },
      { url: "/images/projects/rooftop-mytan-factory.jpg", caption: "Tham chiếu kết cấu mái khung thép thực tế đã triển khai" },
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

function matchDbProjectToCategory(p: Project): ProjectCategoryKey {
  const hay = `${p.title} ${p.location || ""} ${p.capacity || ""}`.toLowerCase();
  if (hay.includes("vệ sinh") || hay.includes("vscn") || hay.includes("rửa pin")) return "vscn";
  if (hay.includes("cải tạo") || hay.includes("sửa chữa") || hay.includes("dvsc") || hay.includes("xói mòn") || hay.includes("vĩnh tân") || hay.includes("cc1")) {
    return "dvsc";
  }
  if (hay.includes("muối") || hay.includes("quán thẻ")) return "muoi";
  if (hay.includes("gió") || hay.includes("đầm nại") || hay.includes("thuận bắc") || hay.includes("trung nam") || hay.includes("savan")) {
    return "nmdg";
  }
  if (hay.includes("o&m") || hay.includes("scada") || hay.includes("vận hành") || hay.includes("trà co")) return "om";
  if (hay.includes("khảo sát") || hay.includes("thiết kế") || hay.includes("kstk") || hay.includes("trạm sạc")) {
    return "kstk";
  }
  if (hay.includes("áp mái") || hay.includes("hybrid") || hay.includes("cà ná") || hay.includes("homestay") || hay.includes("rooftop") || hay.includes("cơm gà") || hay.includes("tiền thân")) {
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
  if (hay.includes("muối") || hay.includes("quán thẻ")) return "muoi-quan-the-bim";
  if (hay.includes("đầm nại")) return "nmdg-dam-nai";
  if (hay.includes("thuận bắc")) return "nmdg-thuan-bac";
  if (hay.includes("trung nam")) return "nmdg-trung-nam";
  if (hay.includes("savan") || hay.includes("xavan")) return "nmdg-savan-2";
  if (hay.includes("cơm gà")) return "rooftop-comga-chungo";
  if (hay.includes("tiền thân")) return "rooftop-tienthan";
  if (hay.includes("cà ná") || hay.includes("chú xuân")) return "rooftop-cana-chuxuan";
  return null;
}

/**
 * Xây dựng danh sách dự án tách biệt hoàn toàn (không gộp dự án khác nhau),
 * phân loại theo đúng 8 nhóm chuyên ngành (mỗi dự án từ 3 đến 6 ảnh thực tế).
 */
export function buildUnifiedProjects(dbProjects: Project[]): UnifiedProject[] {
  const merged = CURATED_FLAGSHIP_PROJECTS.map((item) => ({
    ...item,
    images: [...item.images],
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
        existing.images.length < 6 &&
        !existing.images.some((img) => img.url === dbp.imageUrl)
      ) {
        existing.images.unshift({ url: dbp.imageUrl, caption: dbp.title });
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
        { url: "/images/maintenance/step-handover-app.jpg", caption: "Bàn giao kỹ thuật và giám sát vận hành" },
      ],
      videoUrl: null,
    });
  }

  return merged;
}
