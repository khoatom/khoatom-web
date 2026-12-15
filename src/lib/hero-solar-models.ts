export type HeroSolarModel = {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  systemBadge: string;
  pvKw: string;
  dailyKwh: string;
  batteryPct: number;
  batteryStatus: string;
  loadKw: string;
  gridKw: string;
  savingsNote: string;
  hideSvgFlow?: boolean;
  /** Animated SVG energy-flow coordinates (0..100 viewBox) */
  flow: {
    pv: [number, number];
    inverter: [number, number];
    battery: [number, number];
    load: [number, number];
    grid: [number, number];
  };
};

export const HERO_SOLAR_MODELS: HeroSolarModel[] = [
  {
    id: "rural-ev",
    shortLabel: "1. Nông thôn + Xe điện",
    title: "Nhà ở Nông thôn kết hợp ĐMT Hybrid & Sạc xe điện",
    subtitle: "Tận dụng mái ngói rộng, tự cung cấp điện sinh hoạt & sạc ô tô điện 0 đồng ban ngày",
    imageUrl: "/images/hero-models/model-1-rural-ev.jpg",
    systemBadge: "Hybrid 8 kWp • Pin 10.2 kWh",
    pvKw: "6.4 kW",
    dailyKwh: "36 kWh/ngày",
    batteryPct: 88,
    batteryStatus: "Sạc +2.1 kW",
    loadKw: "4.3 kW",
    gridKw: "0.0 kW",
    savingsNote: "Tiết kiệm ~3,2 tr/tháng + sạc EV miễn phí",
    hideSvgFlow: true,
    flow: { pv: [48, 28], inverter: [75, 58], battery: [84, 72], load: [45, 76], grid: [14, 24] },
  },
  {
    id: "modern-villa",
    shortLabel: "2. Nhà hiện đại",
    title: "Biệt thự / Nhà phố hiện đại Hybrid & Garage xe điện",
    subtitle: "Tấm pin N-Type thẩm mỹ cao, chuyển mạch UPS <10ms chống mất điện cho toàn bộ nhà thông minh",
    imageUrl: "/images/hero-models/model-2-modern-villa.jpg",
    systemBadge: "Hybrid 12 kWp • Pin 15.3 kWh",
    pvKw: "9.8 kW",
    dailyKwh: "54 kWh/ngày",
    batteryPct: 94,
    batteryStatus: "Sạc +3.4 kW",
    loadKw: "6.4 kW",
    gridKw: "0.0 kW",
    savingsNote: "Cắt sạch bậc thang EVN cao nhất QĐ 2892",
    flow: { pv: [58, 28], inverter: [71, 58], battery: [75, 61], load: [28, 62], grid: [14, 34] },
  },
  {
    id: "aquaculture",
    shortLabel: "3. Nuôi tôm cá thủy sản",
    title: "Mô hình Nuôi tôm cá Thủy sản kết hợp Kho bãi mái ĐMT",
    subtitle: "Mái kho & nhà điều hành phát điện trực tiếp chạy quạt oxy, bơm nước 24/7 — chống rủi ro cúp điện ao tôm",
    imageUrl: "/images/hero-models/model-3-aquaculture.jpg",
    systemBadge: "3 Pha 30 kWp • Pin 30 kWh",
    pvKw: "24.6 kW",
    dailyKwh: "138 kWh/ngày",
    batteryPct: 91,
    batteryStatus: "Dự phòng ao nuôi",
    loadKw: "18.2 kW",
    gridKw: "0.0 kW",
    savingsNote: "Giảm 55–70% chi phí điện chạy quạt nước",
    flow: { pv: [62, 33], inverter: [64, 49], battery: [66, 55], load: [40, 62], grid: [16, 26] },
  },
  {
    id: "workshop-ev",
    shortLabel: "4. Xưởng sắt thép/gỗ + Xe điện",
    title: "Nhà xưởng Gia công Sắt thép, Gỗ & Phương tiện vận tải điện",
    subtitle: "Cắt đỉnh giá điện sản xuất giờ cao điểm (3.586 đ/kWh), làm mát mái tôn & sạc xe nâng/xe tải điện",
    imageUrl: "/images/hero-models/model-4-workshop-ev.jpg",
    systemBadge: "3 Pha 100 kWp • BESS 60 kWh",
    pvKw: "82.5 kW",
    dailyKwh: "450 kWh/ngày",
    batteryPct: 86,
    batteryStatus: "Sạc +14.5 kW",
    loadKw: "68.0 kW",
    gridKw: "0.0 kW",
    savingsNote: "Hoàn vốn nhanh 2,8–3,5 năm • Giảm nhiệt mái 4–6°C",
    flow: { pv: [48, 30], inverter: [34, 52], battery: [41, 60], load: [70, 56], grid: [14, 28] },
  },
  {
    id: "garden-greenhouse",
    shortLabel: "5. Nhà vườn trồng hoa",
    title: "Nhà vườn Trồng hoa, Cây cảnh & Nông nghiệp Công nghệ cao",
    subtitle: "Mái giàn pin mặt trời tạo bóng mát bán phần cho lan/hoa, cấp điện hệ thống tưới phun sương & bơm tự động",
    imageUrl: "/images/hero-models/model-5-garden-greenhouse.jpg",
    systemBadge: "Hybrid 15 kWp • Bơm tưới tự động",
    pvKw: "12.4 kW",
    dailyKwh: "68 kWh/ngày",
    batteryPct: 92,
    batteryStatus: "Sạc +4.2 kW",
    loadKw: "8.2 kW",
    gridKw: "0.0 kW",
    savingsNote: "2 lợi ích trên 1 diện tích đất (Agrivoltaics)",
    flow: { pv: [48, 28], inverter: [74, 58], battery: [82, 70], load: [42, 72], grid: [15, 25] },
  },
  {
    id: "livestock-farm",
    shortLabel: "6. Trang trại chăn nuôi",
    title: "Trang trại Chăn nuôi Gia súc, Gia cầm hiện đại mái ĐMT",
    subtitle: "Tấm pin chống nóng chuồng trại, cấp điện liên tục cho hệ thống quạt thông gió, làm mát & cho ăn tự động",
    imageUrl: "/images/hero-models/model-6-livestock-farm.jpg",
    systemBadge: "3 Pha 50 kWp • Backup quạt mát",
    pvKw: "41.8 kW",
    dailyKwh: "230 kWh/ngày",
    batteryPct: 89,
    batteryStatus: "Chống cúp điện chuồng",
    loadKw: "31.5 kW",
    gridKw: "0.0 kW",
    savingsNote: "Hạ nhiệt mái chuồng 5°C • Ổn định nhiệt độ đàn vật nuôi",
    flow: { pv: [50, 26], inverter: [75, 56], battery: [83, 68], load: [40, 68], grid: [14, 24] },
  },
  {
    id: "homestay-resort",
    shortLabel: "7. Homestay & Resort biển",
    title: "Khách sạn, Homestay & Resort ven biển Khánh Hòa",
    subtitle: "Giảm mạnh điện kinh doanh giờ cao điểm (5.313 đ/kWh), chạy điều hòa, gia nhiệt hồ bơi & sạc xe điện du lịch",
    imageUrl: "/images/hero-models/model-7-homestay-resort.jpg",
    systemBadge: "Hybrid 20 kWp • Chống ăn mòn biển",
    pvKw: "16.8 kW",
    dailyKwh: "92 kWh/ngày",
    batteryPct: 95,
    batteryStatus: "Dự phòng 24/7",
    loadKw: "12.6 kW",
    gridKw: "0.0 kW",
    savingsNote: "Khung nhôm anod & Inox 316 chuẩn ven biển",
    flow: { pv: [50, 28], inverter: [76, 56], battery: [84, 68], load: [44, 72], grid: [14, 26] },
  },
  {
    id: "ev-charging-cafe",
    shortLabel: "8. Trạm sạc EV + Quán Cafe",
    title: "Trạm sạc Xe điện (Solar Carport) kết hợp Quán Cà phê",
    subtitle: "Mái che Solar Carport vừa che nắng cho xe vừa phát điện sạc nhanh EV và vận hành máy pha chế, điều hòa",
    imageUrl: "/images/hero-models/model-8-ev-cafe.jpg",
    systemBadge: "Carport 30 kWp • BESS 40 kWh",
    pvKw: "25.4 kW",
    dailyKwh: "142 kWh/ngày",
    batteryPct: 90,
    batteryStatus: "Sạc đệm BESS",
    loadKw: "21.0 kW",
    gridKw: "0.0 kW",
    savingsNote: "Tối ưu doanh thu kép: Trạm sạc EV + Dịch vụ F&B",
    flow: { pv: [46, 26], inverter: [76, 56], battery: [85, 68], load: [42, 74], grid: [14, 24] },
  },
];
