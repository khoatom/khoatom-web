export type EnergySector = {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: "power-plants" | "rooftop" | "technical";
  summary: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  badge: string;
  href: string;
};

export const ENERGY_SECTORS: EnergySector[] = [
  {
    id: "nmdmt",
    code: "NMĐMT",
    title: "Quản lý vận hành Nhà máy Điện Mặt Trời (NMĐMT)",
    shortTitle: "NMĐMT – Điện mặt trời",
    category: "power-plants",
    summary:
      "Vận hành & bảo trì O&M toàn diện nhà máy điện mặt trời quy mô MWp theo chuẩn EVN & IEC: kiểm tra tủ AC/DC, trạm nâng áp, quét nhiệt FLIR, đo đường cong I-V và tối ưu tỷ suất hiệu suất PR.",
    highlights: [
      "Vận hành ca trực 24/7 & báo cáo sản lượng chuẩn A0/A2",
      "Quét nhiệt hồng ngoại FLIR & phát hiện điểm nóng (Hotspot)",
      "Bảo dưỡng định kỳ Inverter tập trung / String & trạm biến áp",
    ],
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
    imageAlt: "Kỹ sư KHOATOM vận hành và kiểm tra Nhà máy Điện mặt trời NMĐMT tại Khánh Hòa và Nam Trung Bộ",
    badge: "Solar Farm O&M",
    href: "/thi-cong-bao-tri-dien-mat-troi-khanh-hoa",
  },
  {
    id: "nmdg",
    code: "NMĐG",
    title: "Dịch vụ kỹ thuật & O&M Nhà máy Điện Gió (NMĐG)",
    shortTitle: "NMĐG – Điện gió",
    category: "power-plants",
    summary:
      "Hỗ trợ quản lý vận hành, kiểm tra trạm biến áp nâng áp 22/110/220 kV, đường dây truyền tải, hệ thống tiếp địa chống sét và hạ tầng kỹ thuật khu vực tổ hợp năng lượng ven biển.",
    highlights: [
      "Bảo trì trạm nâng áp, tủ RMU, máy cắt & hệ thống rơ-le bảo vệ",
      "Giám sát SCADA & cảnh báo sự cố từ xa liên tục 24/7",
      "Chống ăn mòn muối biển & kiểm định an toàn định kỳ",
    ],
    imageUrl: "/images/sectors/sector-nmdg.jpg",
    imageAlt: "Nhà máy điện gió ven biển kết hợp tổ hợp năng lượng tái tạo tại Nam Trung Bộ",
    badge: "Wind Power & Substation",
    href: "/dich-vu",
  },
  {
    id: "nmnd-nmtd",
    code: "NMNĐ · NMTĐ",
    title: "Bảo trì, Sửa chữa Nhà máy Nhiệt điện (NMNĐ) & Thủy điện (NMTĐ)",
    shortTitle: "NMNĐ & NMTĐ – Nhiệt điện · Thủy điện",
    category: "power-plants",
    summary:
      "Thực hiện hạng mục Tiểu tu – Trung tu – Đại tu hệ thống điện, cơ khí phụ trợ, bơm công nghiệp, hệ thống máng cáp, tủ bảng điện và thí nghiệm đóng điện cho các nhà máy điện truyền thống.",
    highlights: [
      "Kinh nghiệm thực tế bảo trì sửa chữa tại Nhà máy Nhiệt điện Vĩnh Tân 4",
      "Bảo dưỡng bơm chìm, máng cáp, tủ động lực & hệ thống chiếu sáng công nghiệp",
      "Đáp ứng nghiêm ngặt quy trình an toàn HSE & tiến độ dừng máy",
    ],
    imageUrl: "/images/sectors/sector-nmnd-nmtd.jpg",
    imageAlt: "Kỹ sư bảo trì trạm biến áp và thiết bị điện cao áp tại Nhà máy Nhiệt điện và Thủy điện",
    badge: "Thermal & Hydro O&M",
    href: "/dich-vu",
  },
  {
    id: "rooftop-hybrid",
    code: "ÁP MÁI · HYBRID",
    title: "Điện mặt trời Áp mái & Lưu trữ Hybrid (Lumentree / Deye / Sofar)",
    shortTitle: "Áp mái & Pin lưu trữ Hybrid",
    category: "rooftop",
    summary:
      "Tư vấn, thiết kế và lắp đặt trọn gói hệ thống điện mặt trời áp mái hòa lưới, Hybrid có lưu trữ Lithium và bơm năng lượng mặt trời cho hộ gia đình, cơ sở kinh doanh và nhà xưởng 3 pha.",
    highlights: [
      "Giám sát trực quan từng giây trên nền tảng Lumentree / App di động",
      "Cấu hình Hybrid chống mất điện, cắt đỉnh giá điện giờ cao điểm EVN",
      "Hoàn vốn nhanh 3 – 5 năm, bảo hành hiệu suất tấm pin 25+ năm",
    ],
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    imageAlt: "Hệ thống điện mặt trời áp mái và biến tần Hybrid lưu trữ do KHOATOM thi công",
    badge: "Rooftop Solar & Storage",
    href: "/ap-mai",
  },
  {
    id: "scada-occ",
    code: "SCADA · OCC",
    title: "Hệ thống SCADA, Giám sát từ xa & Trạm sạc thông minh",
    shortTitle: "SCADA & Trạm sạc EV",
    category: "technical",
    summary:
      "Thiết kế, lập trình và tích hợp hệ thống SCADA thu thập dữ liệu thời gian thực, cảnh báo AI Chatbot vận hành, kết nối điều độ và thi công hạ tầng trạm sạc xe điện công suất lớn.",
    highlights: [
      "Tích hợp SCADA & AI Chatbot cảnh báo bất thường sản lượng theo thời gian thực",
      "Triển khai hạ tầng nguồn & trạm sạc nhanh VinFast chuẩn an toàn",
      "Lưu trữ lịch sử dữ liệu vận hành, phân tích tổn thất & tự động hóa báo cáo",
    ],
    imageUrl: "/images/sectors/sector-scada-om.jpg",
    imageAlt: "Trung tâm giám sát SCADA thời gian thực cho nhà máy điện mặt trời và điện gió",
    badge: "Smart Monitoring",
    href: "/dich-vu",
  },
  {
    id: "cleaning-testing",
    code: "O&M · VSCN",
    title: "Vệ sinh tấm pin PV, Thí nghiệm hiệu chỉnh & Cải tạo hạ tầng",
    shortTitle: "Vệ sinh PV & Thí nghiệm điện",
    category: "technical",
    summary:
      "Dịch vụ vệ sinh công nghiệp tấm pin năng lượng mặt trời, vệ sinh tủ Inverter, quét nhiệt drone, thí nghiệm hiệu chỉnh thiết bị điện và thi công hoàn thiện hạ tầng công nghiệp – cánh đồng muối.",
    highlights: [
      "Tăng 10% – 22% sản lượng sau vệ sinh tấm pin định kỳ vùng bụi/muối biển",
      "Thí nghiệm cách điện, điện trở tiếp địa, camera nhiệt FLIR chuyên dụng",
      "Thi công cải tạo hạ tầng, nhà tiền chế & hệ thống phụ trợ công nghiệp",
    ],
    imageUrl: "/images/sectors/sector-cleaning-testing.jpg",
    imageAlt: "Kỹ thuật viên KHOATOM vệ sinh tấm pin mặt trời và kiểm tra nhiệt hồng ngoại bằng drone",
    badge: "PV Cleaning & Testing",
    href: "/thi-cong-bao-tri-dien-mat-troi-khanh-hoa",
  },
];

export type AchievementStat = {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
};

export const ACHIEVEMENT_STATS: AchievementStat[] = [
  {
    target: 4,
    suffix: "+",
    label: "Loại hình nhà máy điện",
    sublabel: "NMĐMT · NMĐG · NMNĐ · NMTĐ",
  },
  {
    target: 98.5,
    suffix: "%",
    decimals: 1,
    label: "Độ khả dụng vận hành (AF)",
    sublabel: "Tiêu chuẩn quản lý O&M chuyên nghiệp",
  },
  {
    target: 100,
    suffix: "%",
    label: "An toàn HSE tuyệt đối",
    sublabel: "0 sự cố mất an toàn nghiêm trọng",
  },
  {
    target: 24,
    suffix: "/7",
    label: "Giám sát SCADA & Lumentree",
    sublabel: "Cảnh báo và xử lý sự cố tại chỗ",
  },
];

export type TimeSlotKey = "morning" | "noon" | "afternoon" | "night";

export type TelemetrySnapshot = {
  timeLabel: string;
  pvKw: number;
  loadKw: number;
  batteryKw: number; // >0: đang nạp (charging), <0: đang xả (discharging)
  batterySoc: number; // %
  gridKw: number; // >0: mua lưới, <0: phát dư/zero-export
  dailyYieldKwh: number;
  selfUseRatio: number; // %
  statusText: string;
};

export type InstalledRooftopSystem = {
  id: string;
  name: string;
  customerType: "Hộ kinh doanh" | "Hộ gia đình" | "Nhà trọ / Lưu trú" | "Nông nghiệp / Công nghiệp";
  location: string;
  capacityKwp: number;
  batteryKwh: number;
  inverterModel: string;
  phase: "1 pha" | "3 pha";
  commissionedYear: string;
  monthlyYieldKwh: number;
  monthlySavingsVnd: string;
  co2TonsPerYear: number;
  imageUrl: string;
  lumentreeUrl: string;
  telemetryNote: string;
  hourlyCurve: { hour: string; kw: number }[];
  snapshots: Record<TimeSlotKey, TelemetrySnapshot>;
};

export const TIME_SLOTS: { key: TimeSlotKey; label: string; shortLabel: string }[] = [
  { key: "morning", label: "Sáng (08:30)", shortLabel: "08:30 Sáng" },
  { key: "noon", label: "Trưa nắng đỉnh (12:30)", shortLabel: "12:30 Trưa" },
  { key: "afternoon", label: "Chiều (16:30)", shortLabel: "16:30 Chiều" },
  { key: "night", label: "Tối dùng Pin (20:30)", shortLabel: "20:30 Tối" },
];

export const INSTALLED_ROOFTOP_SYSTEMS: InstalledRooftopSystem[] = [
  {
    id: "huynh-tai",
    name: "Hệ thống Áp mái Quán Phở Huỳnh Tài",
    customerType: "Hộ kinh doanh",
    location: "Khánh Hòa / Nam Trung Bộ",
    capacityKwp: 10.8,
    batteryKwh: 15.0,
    inverterModel: "Lumentree Hybrid 8kW + Pin Lithium 15kWh",
    phase: "1 pha",
    commissionedYear: "2025",
    monthlyYieldKwh: 1480,
    monthlySavingsVnd: "~4,8 triệu đ/tháng",
    co2TonsPerYear: 11.7,
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote: "Đã nghiệm thu quét nhiệt FLIR toàn bộ chuỗi pin, vận hành ổn định 24/7.",
    hourlyCurve: [
      { hour: "06h", kw: 0.6 },
      { hour: "08h", kw: 4.5 },
      { hour: "10h", kw: 8.2 },
      { hour: "12h", kw: 9.4 },
      { hour: "14h", kw: 7.9 },
      { hour: "16h", kw: 3.8 },
      { hour: "18h", kw: 0.3 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 5.2,
        loadKw: 3.1,
        batteryKw: 2.1,
        batterySoc: 64,
        gridKw: 0.0,
        dailyYieldKwh: 9.8,
        selfUseRatio: 100,
        statusText: "PV cấp đủ tải bếp & nạp pin lưu trữ",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 9.3,
        loadKw: 5.4,
        batteryKw: 3.9,
        batterySoc: 96,
        gridKw: 0.0,
        dailyYieldKwh: 36.4,
        selfUseRatio: 100,
        statusText: "Nắng đỉnh — tự chủ 100%, bám tải chống phát ngược",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 2.8,
        loadKw: 4.1,
        batteryKw: -1.3,
        batterySoc: 88,
        gridKw: 0.0,
        dailyYieldKwh: 51.2,
        selfUseRatio: 98,
        statusText: "PV + Pin lưu trữ phối hợp bù tải chiều",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 2.6,
        batteryKw: -2.6,
        batterySoc: 54,
        gridKw: 0.0,
        dailyYieldKwh: 52.8,
        selfUseRatio: 96,
        statusText: "Pin Lithium xả cấp tải buổi tối — không mua lưới",
      },
    },
  },
  {
    id: "chu-xuan-ca-na",
    name: "Hệ thống Hybrid Cà Ná – Chú Xuân",
    customerType: "Hộ gia đình",
    location: "Cà Ná – Ninh Thuận / Khánh Hòa",
    capacityKwp: 6.6,
    batteryKwh: 10.2,
    inverterModel: "Lumentree Hybrid 6kW + Pin Lithium 10.2kWh",
    phase: "1 pha",
    commissionedYear: "2025",
    monthlyYieldKwh: 920,
    monthlySavingsVnd: "~2,9 triệu đ/tháng",
    co2TonsPerYear: 7.3,
    imageUrl: "/hero.png",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote: "Khu vực ven biển nắng cao, khung nhôm anod & bu-lông inox 304 chống ăn mòn muối.",
    hourlyCurve: [
      { hour: "06h", kw: 0.4 },
      { hour: "08h", kw: 2.9 },
      { hour: "10h", kw: 5.1 },
      { hour: "12h", kw: 5.9 },
      { hour: "14h", kw: 4.8 },
      { hour: "16h", kw: 2.4 },
      { hour: "18h", kw: 0.2 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 3.4,
        loadKw: 1.5,
        batteryKw: 1.9,
        batterySoc: 58,
        gridKw: 0.0,
        dailyYieldKwh: 6.2,
        selfUseRatio: 100,
        statusText: "Nắng sớm ổn định — đang nạp đầy pin dự phòng",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 5.8,
        loadKw: 2.9,
        batteryKw: 2.9,
        batterySoc: 98,
        gridKw: 0.0,
        dailyYieldKwh: 22.8,
        selfUseRatio: 100,
        statusText: "Chạy máy lạnh toàn nhà 0đ điện lưới EVN",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 1.9,
        loadKw: 2.4,
        batteryKw: -0.5,
        batterySoc: 91,
        gridKw: 0.0,
        dailyYieldKwh: 32.1,
        selfUseRatio: 99,
        statusText: "Bù tải mượt bằng pin Lithium lưu trữ",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 1.8,
        batteryKw: -1.8,
        batterySoc: 61,
        gridKw: 0.0,
        dailyYieldKwh: 33.0,
        selfUseRatio: 97,
        statusText: "Chế độ tự dùng ban đêm — chống cúp điện tức thì",
      },
    },
  },
  {
    id: "duong-hai-nha-tro",
    name: "Hệ thống Áp mái Khu Lưu Trú – Mr. Dương Hải",
    customerType: "Nhà trọ / Lưu trú",
    location: "Khánh Hòa",
    capacityKwp: 12.0,
    batteryKwh: 20.0,
    inverterModel: "Lumentree / Deye Hybrid 10kW + Pin 20kWh",
    phase: "1 pha",
    commissionedYear: "2025",
    monthlyYieldKwh: 1650,
    monthlySavingsVnd: "~5,4 triệu đ/tháng",
    co2TonsPerYear: 13.1,
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote: "Giảm mạnh hóa đơn bậc thang cao cho toàn bộ phòng lưu trú, giám sát sản lượng online.",
    hourlyCurve: [
      { hour: "06h", kw: 0.7 },
      { hour: "08h", kw: 5.0 },
      { hour: "10h", kw: 9.1 },
      { hour: "12h", kw: 10.5 },
      { hour: "14h", kw: 8.8 },
      { hour: "16h", kw: 4.2 },
      { hour: "18h", kw: 0.4 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 5.8,
        loadKw: 2.6,
        batteryKw: 3.2,
        batterySoc: 60,
        gridKw: 0.0,
        dailyYieldKwh: 11.4,
        selfUseRatio: 100,
        statusText: "Nạp nhanh pin 20 kWh cho nhu cầu tối khu trọ",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 10.4,
        loadKw: 6.1,
        batteryKw: 4.3,
        batterySoc: 95,
        gridKw: 0.0,
        dailyYieldKwh: 41.0,
        selfUseRatio: 100,
        statusText: "Công suất đỉnh trưa — cắt 100% điện bậc cao",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 3.1,
        loadKw: 4.9,
        batteryKw: -1.8,
        batterySoc: 85,
        gridKw: 0.0,
        dailyYieldKwh: 56.8,
        selfUseRatio: 97,
        statusText: "Giờ cao điểm chiều — xả pin tránh mua điện lưới",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 3.8,
        batteryKw: -3.4,
        batterySoc: 46,
        gridKw: 0.4,
        dailyYieldKwh: 58.5,
        selfUseRatio: 93,
        statusText: "Pin xả cấp tải chính, lưới hỗ trợ nhẹ giờ cao tải",
      },
    },
  },
  {
    id: "chu-bay-le-quang-dao",
    name: "Hệ thống Hybrid 34 Lê Quang Đạo – Chú Bảy",
    customerType: "Hộ gia đình",
    location: "Nha Trang / Bảo An – Khánh Hòa",
    capacityKwp: 8.0,
    batteryKwh: 10.2,
    inverterModel: "Lumentree Hybrid 6kW + Pin Lithium 10.2kWh",
    phase: "1 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 1090,
    monthlySavingsVnd: "~3,5 triệu đ/tháng",
    co2TonsPerYear: 8.6,
    imageUrl: "/hero.png",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote: "Thi công gọn mỹ thuật trên mái đô thị, kết nối Wi-Fi giám sát trực quan qua Lumentree.",
    hourlyCurve: [
      { hour: "06h", kw: 0.5 },
      { hour: "08h", kw: 3.4 },
      { hour: "10h", kw: 6.2 },
      { hour: "12h", kw: 7.1 },
      { hour: "14h", kw: 5.9 },
      { hour: "16h", kw: 2.9 },
      { hour: "18h", kw: 0.2 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 4.0,
        loadKw: 1.7,
        batteryKw: 2.3,
        batterySoc: 66,
        gridKw: 0.0,
        dailyYieldKwh: 7.4,
        selfUseRatio: 100,
        statusText: "Hệ thống vận hành êm, đang nạp pin lưu trữ",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 7.0,
        loadKw: 3.6,
        batteryKw: 3.4,
        batterySoc: 100,
        gridKw: 0.0,
        dailyYieldKwh: 27.6,
        selfUseRatio: 100,
        statusText: "Pin đầy 100% — tự động bám tải thông minh",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 2.2,
        loadKw: 2.8,
        batteryKw: -0.6,
        batterySoc: 92,
        gridKw: 0.0,
        dailyYieldKwh: 38.2,
        selfUseRatio: 99,
        statusText: "Phối hợp PV và pin mượt không ngắt quãng",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 2.1,
        batteryKw: -2.1,
        batterySoc: 58,
        gridKw: 0.0,
        dailyYieldKwh: 39.1,
        selfUseRatio: 97,
        statusText: "Dùng điện sạch lưu trữ suốt buổi tối",
      },
    },
  },
  {
    id: "ms-ha-lai-dua",
    name: "Hệ thống Áp mái Hộ gia đình – Ms. Hà",
    customerType: "Hộ gia đình",
    location: "Lãi Dừa – Khánh Hòa",
    capacityKwp: 5.5,
    batteryKwh: 5.12,
    inverterModel: "Lumentree / Sofar Hybrid 5kW + Pin 5.12kWh",
    phase: "1 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 750,
    monthlySavingsVnd: "~2,3 triệu đ/tháng",
    co2TonsPerYear: 5.9,
    imageUrl: "/hero.png",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote: "Gói tối ưu cho hộ gia đình hóa đơn 2–3 triệu/tháng, dễ dàng mở rộng thêm module pin.",
    hourlyCurve: [
      { hour: "06h", kw: 0.3 },
      { hour: "08h", kw: 2.4 },
      { hour: "10h", kw: 4.3 },
      { hour: "12h", kw: 4.9 },
      { hour: "14h", kw: 4.1 },
      { hour: "16h", kw: 2.0 },
      { hour: "18h", kw: 0.1 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 2.8,
        loadKw: 1.2,
        batteryKw: 1.6,
        batterySoc: 62,
        gridKw: 0.0,
        dailyYieldKwh: 5.1,
        selfUseRatio: 100,
        statusText: "Đủ tải sinh hoạt sáng & nạp đầy pin 5.12 kWh",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 4.8,
        loadKw: 2.6,
        batteryKw: 2.2,
        batterySoc: 100,
        gridKw: 0.0,
        dailyYieldKwh: 19.2,
        selfUseRatio: 100,
        statusText: "Hiệu suất cao nhất ngày — tiết kiệm 100% điện trưa",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 1.5,
        loadKw: 2.0,
        batteryKw: -0.5,
        batterySoc: 89,
        gridKw: 0.0,
        dailyYieldKwh: 26.4,
        selfUseRatio: 98,
        statusText: "Pin hỗ trợ tải nấu ăn & điều hòa cuối chiều",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 1.4,
        batteryKw: -1.4,
        batterySoc: 44,
        gridKw: 0.0,
        dailyYieldKwh: 27.1,
        selfUseRatio: 94,
        statusText: "Xả pin ổn định đến ngưỡng dự phòng an toàn",
      },
    },
  },
  {
    id: "nitatech-bom-18-5",
    name: "Hệ thống Bơm Năng Lượng Mặt Trời 18.5 kW – Nitatech",
    customerType: "Nông nghiệp / Công nghiệp",
    location: "Khánh Hòa / Ninh Thuận",
    capacityKwp: 24.0,
    batteryKwh: 0,
    inverterModel: "Biến tần Bơm Solar 3 pha 22kW (MPPT tự động)",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 3240,
    monthlySavingsVnd: "~9,2 triệu đ/tháng",
    co2TonsPerYear: 25.6,
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote: "Vận hành bơm 3 pha 18.5 kW trực tiếp từ điện mặt trời ban ngày, tự động bù lưới khi thiếu nắng.",
    hourlyCurve: [
      { hour: "06h", kw: 1.5 },
      { hour: "08h", kw: 10.2 },
      { hour: "10h", kw: 18.4 },
      { hour: "12h", kw: 21.2 },
      { hour: "14h", kw: 17.8 },
      { hour: "16h", kw: 8.6 },
      { hour: "18h", kw: 0.8 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 12.4,
        loadKw: 14.5,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 2.1,
        dailyYieldKwh: 24.5,
        selfUseRatio: 100,
        statusText: "Bơm chạy 3 pha ổn định — PV đáp ứng 86% công suất",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 20.8,
        loadKw: 18.5,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 0.0,
        dailyYieldKwh: 82.4,
        selfUseRatio: 100,
        statusText: "Bơm 18.5 kW chạy 100% bằng năng lượng mặt trời",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 7.4,
        loadKw: 12.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 4.6,
        dailyYieldKwh: 112.0,
        selfUseRatio: 100,
        statusText: "Biến tần tự hòa bù lưới mượt khi cường độ nắng giảm",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 0.4,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 0.4,
        dailyYieldKwh: 114.2,
        selfUseRatio: 100,
        statusText: "Chế độ chờ ban đêm — sẵn sàng tự khởi động lúc bình minh",
      },
    },
  },
];
