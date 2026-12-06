/**
 * Biểu giá bán lẻ điện chính thức theo Quyết định số 2892/QĐ-BCT ngày 31/10/2026
 * của Bộ Công Thương (hiệu lực từ 00h00 ngày 01/11/2026, chưa gồm thuế GTGT 8%).
 * Giá bán lẻ điện bình quân: 2.159,9037 đồng/kWh.
 */
export const EVN_QD_2892 = {
  decisionNumber: "2892/QĐ-BCT",
  effectiveDate: "01/11/2026",
  averagePrice: 2159.9037,
  vatRate: 0.08,
  /** Mục 4: Giá bán lẻ điện sinh hoạt 5 bậc mới (đồng/kWh, chưa VAT) */
  residentialTiers: [
    { tier: "Bậc 1 (0 – 100 kWh)", maxKwh: 100, price: 1901 },
    { tier: "Bậc 2 (101 – 200 kWh)", maxKwh: 100, price: 2289 },
    { tier: "Bậc 3 (201 – 400 kWh)", maxKwh: 200, price: 2894 },
    { tier: "Bậc 4 (401 – 700 kWh)", maxKwh: 300, price: 3456 },
    { tier: "Bậc 5 (Từ 701 kWh trở lên)", maxKwh: Infinity, price: 3844 },
  ],
  /** Mục 3.3.2: Kinh doanh hạ áp đến 01 kV */
  businessLowVoltage: {
    normal: 3089,
    low: 1880,
    peak: 5313,
  },
  /** Mục 1.3 & 3.1.2: Sản xuất & Cơ sở lưu trú du lịch hạ áp đến 01 kV */
  industrialLowVoltage: {
    normal: 1966,
    low: 1274,
    peak: 3586,
  },
  /** Mục 3.2.2: Sạc xe điện hạ áp đến 01 kV */
  evChargingLowVoltage: {
    normal: 2700,
    low: 1620,
    peak: 4212,
  },
} as const;

export type PartnerPackageItem = {
  name: string;
  capacity: string;
  storage: string;
  price: string;
  savings: string;
  equipment: string;
  billRange: string;
  popular?: boolean;
};

/** Bảng giá tham khảo chính thức 2026 từ đối tác chiến lược Vietnam Solar (vietnamsolar.vn) */
export const VIETNAMSOLAR_ONGRID_PACKAGES: PartnerPackageItem[] = [
  {
    name: "Gói Hòa lưới 5 kWp",
    capacity: "5 kWp (1 pha)",
    storage: "Không lưu trữ",
    price: "80.000.000 đ",
    savings: "~2,0 triệu đ/tháng",
    equipment: "9× Tấm pin Aiko 655Wp + Inverter Huawei / Solis 5kW",
    billRange: "Hóa đơn 2 – 3 triệu",
  },
  {
    name: "Gói Hòa lưới 8 kWp",
    capacity: "8 kWp (1 pha)",
    storage: "Không lưu trữ",
    price: "115.000.000 đ",
    savings: "~3,0 triệu đ/tháng",
    equipment: "14× Tấm pin Aiko 655Wp + Inverter 8kW chính hãng",
    billRange: "Hóa đơn 3 – 5 triệu",
  },
  {
    name: "Gói Hòa lưới 10 kWp (3 pha)",
    capacity: "10 kWp (3 pha)",
    storage: "Không lưu trữ",
    price: "125.000.000 đ",
    savings: "~3,8 triệu đ/tháng",
    equipment: "15× Aiko 660Wp + Inverter Huawei / Growatt 10kW 3 pha",
    billRange: "Hóa đơn 4 – 6 triệu",
    popular: true,
  },
  {
    name: "Gói Hòa lưới 12 kWp",
    capacity: "12 kWp (1–3 pha)",
    storage: "Không lưu trữ",
    price: "143.000.000 đ",
    savings: "~4,3 triệu đ/tháng",
    equipment: "19× Tấm pin Aiko 655Wp + Inverter Huawei 10kW",
    billRange: "Hóa đơn 5 – 8 triệu",
  },
  {
    name: "Gói Hòa lưới 15 kWp (3 pha)",
    capacity: "15 kWp (3 pha)",
    storage: "Không lưu trữ",
    price: "195.000.000 đ",
    savings: "~5,4 triệu đ/tháng",
    equipment: "25× Tấm pin Aiko 655Wp + Inverter 12kW 3 pha",
    billRange: "Hóa đơn 8 – 10 triệu",
  },
  {
    name: "Gói Hòa lưới 20 kWp (3 pha)",
    capacity: "20 kWp (3 pha)",
    storage: "Không lưu trữ",
    price: "295.000.000 đ",
    savings: "~7,2 triệu đ/tháng",
    equipment: "32× Tấm pin Aiko 655Wp + 2× Inverter Huawei 12kW 3 pha",
    billRange: "Hóa đơn 10 – 20 triệu",
  },
];

export const VIETNAMSOLAR_HYBRID_PACKAGES: PartnerPackageItem[] = [
  {
    name: "Hybrid 5 kWp + Lưu trữ 5 kWh",
    capacity: "5 kWp (1 pha)",
    storage: "Pin Lithium 5 kWh",
    price: "120.000.000 đ",
    savings: "~2,0 – 2,5 triệu đ/tháng",
    equipment: "9× Aiko 655Wp + Hybrid Solis 5kW + Pin BYD 5kWh",
    billRange: "Hóa đơn 2 – 3 triệu",
  },
  {
    name: "Hybrid 6 kWp + Lưu trữ 16 kWh",
    capacity: "6 kWp (1 pha)",
    storage: "Pin Lithium 16 kWh",
    price: "142.827.000 đ",
    savings: "~2,5 – 3,0 triệu đ/tháng",
    equipment: "10× Aiko 655Wp + Hybrid Solis 5kW + Pylontech 16kWh",
    billRange: "Hóa đơn 2,5 – 4 triệu",
    popular: true,
  },
  {
    name: "Hybrid 10 kWp + Lưu trữ 10 kWh",
    capacity: "10 kWp (1–3 pha)",
    storage: "Pin Lithium 10 kWh",
    price: "203.000.000 đ",
    savings: "~3,8 – 4,5 triệu đ/tháng",
    equipment: "18× Aiko 655Wp + Hybrid Solis 8kW + 2× BYD 5kWh",
    billRange: "Hóa đơn 4 – 6 triệu",
  },
  {
    name: "Hybrid 15 kWp + Lưu trữ 15 kWh",
    capacity: "15 kWp (3 pha)",
    storage: "Pin Lithium 15 kWh",
    price: "282.000.000 đ",
    savings: "~5,4 – 6,5 triệu đ/tháng",
    equipment: "24× Aiko 655Wp + Hybrid 3 pha + Pin Lithium 15kWh",
    billRange: "Hóa đơn 6 – 9 triệu",
  },
  {
    name: "Hybrid 20 kWp + Lưu trữ 15 kWh",
    capacity: "20 kWp (3 pha)",
    storage: "Pin Lithium 15 kWh",
    price: "335.000.000 đ",
    savings: "~7,2 – 8,5 triệu đ/tháng",
    equipment: "32× Aiko 655Wp + Solis 15kW 3 pha + 3× BYD 5kWh",
    billRange: "Hóa đơn 8 – 12 triệu",
  },
  {
    name: "Hybrid 30 kWp + Lưu trữ 30 kWh",
    capacity: "30 kWp (3 pha)",
    storage: "Pin Lithium 30 kWh",
    price: "585.000.000 đ",
    savings: "~10 – 12 triệu đ/tháng",
    equipment: "50× Aiko 655Wp + 2× Solis 15kW 3p + 6× BYD 5kWh",
    billRange: "Hóa đơn 12 – 20 triệu",
  },
];

export const VIETNAMSOLAR_ENTERPRISE_COMBOS: PartnerPackageItem[] = [
  {
    name: "Combo Doanh nghiệp 57 kWp",
    capacity: "57,2 kWp (3 pha)",
    storage: "Hòa lưới bám tải",
    price: "570.000.000 đ",
    savings: "~20 triệu đ/tháng",
    equipment: "Tấm pin Tier 1 655Wp + Inverter 3 pha 50–60kW + Tủ AC/DC",
    billRange: "Đơn giá 10 triệu đ/kWp",
  },
  {
    name: "Combo Nhà xưởng 150 kWp",
    capacity: "150,3 kWp (3 pha)",
    storage: "Hòa lưới bám tải",
    price: "1.500.000.000 đ",
    savings: "~50 triệu đ/tháng",
    equipment: "Tấm pin Tier 1 + Inverter 100–125kW 3 pha + Giám sát SCADA",
    billRange: "Đơn giá 10 triệu đ/kWp",
    popular: true,
  },
  {
    name: "Combo Nhà máy 200 kWp",
    capacity: "201,5 kWp (3 pha)",
    storage: "Hòa lưới bám tải",
    price: "2.000.000.000 đ",
    savings: "~75 triệu đ/tháng",
    equipment: "Trọn gói EPC + Hồ sơ pháp lý + Bảo trì O&M định kỳ",
    billRange: "Đơn giá 10 – 11,5 triệu đ/kWp",
  },
];

export type BatteryAddonOption = {
  kwh: number;
  label: string;
  compatibleInverter: string;
  turnkeyPrice: string;
  backupNote: string;
  popular?: boolean;
};

/** Bảng giá nâng cấp pin lưu trữ Lithium trọn gói KHOATOM 2026 (tham chiếu Vietnam Solar & CoCo Solar) */
export const BATTERY_ADDON_OPTIONS: BatteryAddonOption[] = [
  {
    kwh: 5,
    label: "Gói Pin Lithium 5 kWh (51.2V – 100Ah)",
    compatibleInverter: "Deye / Lumentree / LVTOPSUN / Easyway 5kW",
    turnkeyPrice: "+28.000.000 đ",
    backupNote: "Dự phòng 4–6 giờ cho tủ lạnh, Wi-Fi, chiếu sáng, 1 máy lạnh",
  },
  {
    kwh: 10,
    label: "Gói Pin Lithium 10 kWh (2×5kWh hoặc 10.24kWh)",
    compatibleInverter: "Deye / Solis / Luxpower / Lumentree 6–10kW",
    turnkeyPrice: "+52.000.000 đ",
    backupNote: "Phổ biến nhất cho hộ gia đình dùng điều hòa ban đêm",
    popular: true,
  },
  {
    kwh: 15,
    label: "Gói Pin Lithium 15 – 16 kWh (Cell Grade A 314Ah)",
    compatibleInverter: "Deye / SolaX / Solis / Huawei 8–12kW",
    turnkeyPrice: "+72.000.000 đ",
    backupNote: "Tự chủ 85–95% điện đêm cho biệt thự, quán ăn, homestay",
  },
  {
    kwh: 20,
    label: "Gói Pin Lithium 20 kWh (Tủ ghép song song)",
    compatibleInverter: "Hybrid 1 pha / 3 pha 10–15kW",
    turnkeyPrice: "+94.000.000 đ",
    backupNote: "Cắt đỉnh giờ cao điểm cho khách sạn mini, cơ sở kinh doanh",
  },
  {
    kwh: 30,
    label: "Gói Pin Lithium 30 kWh (Hệ lưu trữ 3 pha)",
    compatibleInverter: "Hybrid 3 pha 15–30kW (Deye / Solis / Sungrow)",
    turnkeyPrice: "+138.000.000 đ",
    backupNote: "Chuyên dụng cho nhà xưởng, trạm sạc EV, biệt thự lớn",
  },
];
