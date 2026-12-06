export type ProfileLang = "vi" | "en";

export type BilingualText = {
  vi: string;
  en: string;
};

export type CoreValueItem = {
  id: string;
  number: string;
  title: BilingualText;
  shortLabel: BilingualText;
  tagline: BilingualText;
  meaning: BilingualText[];
  actions: BilingualText[];
  color: string;
};

export type OrbitalRingItem = {
  id: string;
  ringOrder: number;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  capabilities: BilingualText[];
  imageUrl: string;
  accent: string;
  softBg: string;
};

export type BusinessLineCluster = {
  id: string;
  title: BilingualText;
  codes: string[];
  summary: BilingualText;
  highlights: BilingualText[];
};

export type DepartmentProfile = {
  code: string;
  name: BilingualText;
  role: BilingualText;
  sopCount: string;
  sops: BilingualText[];
  linkedForms: string;
};

export type EquipmentGroup = {
  id: string;
  category: BilingualText;
  items: { name: BilingualText; spec: BilingualText; purpose: BilingualText }[];
};

export type ContractTrackRecord = {
  id: string;
  category: "power-plant" | "infra" | "rooftop-ev";
  title: BilingualText;
  clientSector: BilingualText;
  location: BilingualText;
  scale: string;
  year: string;
  scope: BilingualText;
  imageUrl: string;
};

export const LEGAL_PROFILE_ROWS: { label: BilingualText; value: BilingualText; highlight?: boolean }[] = [
  {
    label: { vi: "Tên doanh nghiệp (Tiếng Việt)", en: "Legal Name (Vietnamese)" },
    value: {
      vi: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
      en: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
    },
    highlight: true,
  },
  {
    label: { vi: "Tên giao dịch quốc tế", en: "International Name" },
    value: {
      vi: "KHOATOM INDUSTRIALIZATION TRADING SERVICES COMPANY LIMITED",
      en: "KHOATOM INDUSTRIALIZATION TRADING SERVICES COMPANY LIMITED",
    },
  },
  {
    label: { vi: "Tên viết tắt / Thương hiệu", en: "Short Name / Brand" },
    value: { vi: "KHOATOM", en: "KHOATOM" },
  },
  {
    label: { vi: "Mã số thuế / Số ĐKDN", en: "Tax Code / Business Reg. No." },
    value: { vi: "4500670190 (Cấp ngày 04/01/2025)", en: "4500670190 (Issued Jan 04, 2025)" },
    highlight: true,
  },
  {
    label: { vi: "Mã định danh Đấu thầu Quốc gia (e-GP)", en: "National e-Procurement ID (e-GP)" },
    value: {
      vi: "vn4500670190 — Tư cách: Nhà thầu & Nhà cung cấp / Đại lý thiết bị",
      en: "vn4500670190 — Role: Contractor & Authorized Supplier",
    },
    highlight: true,
  },
  {
    label: { vi: "Loại hình pháp lý", en: "Legal Entity Type" },
    value: { vi: "Công ty Trách nhiệm hữu hạn Một thành viên", en: "Single-Member Limited Liability Company" },
  },
  {
    label: { vi: "Người đại diện theo pháp luật", en: "Legal Representative" },
    value: { vi: "Ông Nguyễn Lê Phương — Giám đốc", en: "Mr. Nguyen Le Phuong — Director" },
  },
  {
    label: { vi: "Trụ sở chính", en: "Headquarters" },
    value: {
      vi: "Tân Sơn 1, phường Bảo An, tỉnh Khánh Hòa (GCN ĐKDN: Thôn Tân Sơn 1, xã Thành Hải, TP. Phan Rang – Tháp Chàm)",
      en: "Tan Son 1, Bao An Ward, Khanh Hoa Province, Vietnam",
    },
  },
  {
    label: { vi: "Tài khoản ngân hàng giao dịch", en: "Corporate Bank Account" },
    value: {
      vi: "STK: 7003248888 — Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank) – CN Ninh Thuận",
      en: "Acc. No: 7003248888 — Vietcombank (Joint Stock Commercial Bank for Foreign Trade of Vietnam) – Ninh Thuan Branch",
    },
  },
  {
    label: { vi: "Tuân thủ Thuế & Hóa đơn điện tử", en: "Tax & E-Invoicing Compliance" },
    value: {
      vi: "Hóa đơn điện tử chuẩn NĐ 70/2025 & TT 32/2025 • Thanh toán không dùng tiền mặt chuẩn Luật GTGT 48/2024",
      en: "Full E-Invoicing per Decree 70/2025 & Circular 32/2025 • Cashless Banking Compliance per VAT Law 48/2024",
    },
  },
  {
    label: { vi: "Địa bàn hoạt động trọng điểm", en: "Core Operating Regions" },
    value: {
      vi: "Khánh Hòa, Ninh Thuận, Lâm Đồng, Bình Thuận, Nam Trung Bộ & các dự án năng lượng trên toàn quốc",
      en: "Khanh Hoa, Ninh Thuan, Lam Dong, Binh Thuan, South Central Vietnam & Nationwide Energy Projects",
    },
  },
  {
    label: { vi: "Liên hệ chính thức", en: "Official Contact" },
    value: {
      vi: "Hotline: 0856 264 686 • Zalo: 0345 264 686 • Email: anhkhoa.phr.07@gmail.com • www.khoatom.io.vn",
      en: "Hotline: +84 856 264 686 • Zalo: +84 345 264 686 • Email: anhkhoa.phr.07@gmail.com • www.khoatom.io.vn",
    },
  },
];

export const HERO_METRICS: { value: string; unit?: string; label: BilingualText; sub: BilingualText }[] = [
  {
    value: "50+",
    unit: "MWp",
    label: { vi: "Quy mô nhà máy triển khai", en: "Utility-Scale Plant Footprint" },
    sub: { vi: "NMĐMT Sơn Mỹ 3.1, Cụm Trà Co, Thiên Tân 1.4", en: "Son My 3.1, Tra Co Cluster, Thien Tan 1.4" },
  },
  {
    value: "4+",
    unit: "",
    label: { vi: "Loại hình nguồn điện", en: "Power Generation Domains" },
    sub: { vi: "NMĐMT · NMĐG · NMNĐ · NMTĐ & Áp mái", en: "Solar · Wind · Thermal · Hydro & Rooftop" },
  },
  {
    value: "98.5%",
    unit: "+",
    label: { vi: "Độ khả dụng vận hành (AF)", en: "Operational Availability (AF)" },
    sub: { vi: "Trực SCADA 24/7 • Phản ứng sự cố < 2 giờ", en: "24/7 SCADA Watch • < 2h On-Site Response" },
  },
  {
    value: "0",
    unit: "HSE",
    label: { vi: "Sự cố mất an toàn lao động", en: "Lost-Time Safety Incidents" },
    sub: { vi: "Tuân thủ 100% JSA · PTW · LOTO chuẩn EVN", en: "100% JSA · PTW · LOTO EVN Standards" },
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "quality",
    number: "01",
    title: { vi: "Chất lượng & Hiệu quả", en: "Quality & Performance" },
    shortLabel: { vi: "Chất lượng", en: "Quality" },
    tagline: {
      vi: "Thi công, vận hành và sửa chữa theo tiêu chuẩn kỹ thuật nghiêm ngặt nhất — tối ưu hiệu suất và chi phí trọn vòng đời.",
      en: "Delivering engineering, construction, and O&M to rigorous technical standards—maximizing uptime and lifecycle ROI.",
    },
    meaning: [
      {
        vi: "Chất lượng công trình và độ tin cậy thiết bị là thước đo uy tín sống còn của KHOATOM trước Chủ đầu tư.",
        en: "Engineering quality and asset reliability define KHOATOM's credibility with every project owner.",
      },
      {
        vi: "Mỗi hạng mục từ mối nối MC4, đầu cốt cáp đến hồ sơ thí nghiệm đều được kiểm soát định lượng theo chuẩn IEC/TCVN.",
        en: "Every detail—from MC4 connectors and cable terminations to commissioning reports—is verified to IEC/TCVN standards.",
      },
    ],
    actions: [
      {
        vi: "Cam kết 100% thiết bị chính hãng có đầy đủ CO/CQ, quản lý truy vết Serial Number (S/N) từ kho tới hiện trường.",
        en: "100% genuine Tier-1 equipment with verified CO/CQ and full Serial Number (S/N) traceability.",
      },
      {
        vi: "Nghiệm thu đo kiểm đầy đủ (Voc, cách điện, tiếp địa < 4Ω, quét nhiệt FLIR) trước khi đóng điện bàn giao.",
        en: "Comprehensive pre-commissioning tests (Voc, insulation, earthing < 4Ω, FLIR thermal scans) prior to energization.",
      },
    ],
    color: "#003da5",
  },
  {
    id: "innovation",
    number: "02",
    title: { vi: "Đổi mới & Công nghệ", en: "Innovation & Technology" },
    shortLabel: { vi: "Công nghệ", en: "Technology" },
    tagline: {
      vi: "Ứng dụng SCADA, AI Chatbot, IoT, Drone quét nhiệt và số hóa quy trình vào từng công trình năng lượng.",
      en: "Integrating SCADA, AI Chatbots, IoT, FLIR thermal drones, and digital workflows into industrial operations.",
    },
    meaning: [
      {
        vi: "Tiên phong chuyển đổi số giúp phát hiện sớm suy giảm sản lượng, giảm thiểu tổn thất và tối ưu nhân lực vận hành.",
        en: "Digital transformation catches yield degradation early, cuts downtime, and elevates operational precision.",
      },
      {
        vi: "Chủ động học hỏi và nâng chuẩn công nghệ hướng tới lưới điện thông minh, BESS và năng lượng hạt nhân thế hệ mới.",
        en: "Continuously advancing toward smart grids, utility BESS, and future nuclear energy technical readiness.",
      },
    ],
    actions: [
      {
        vi: "Triển khai giám sát thời gian thực chuẩn IEC-104 / Modbus / MQTT (Lumentree, FusionSolar, hệ thống SCADA nhà máy).",
        en: "Real-time IEC-104 / Modbus / MQTT telemetry via Lumentree, FusionSolar, and central plant SCADA.",
      },
      {
        vi: "Dựng mô hình thiết kế 3D SketchUp & mô phỏng sản lượng 24h minh bạch trước khi chủ đầu tư ra quyết định.",
        en: "3D SketchUp engineering layouts and 24-hour energy simulations delivered transparently prior to execution.",
      },
    ],
    color: "#0284c7",
  },
  {
    id: "dedication",
    number: "03",
    title: { vi: "Tận tâm & Trách nhiệm", en: "Dedication & Accountability" },
    shortLabel: { vi: "Trách nhiệm", en: "Accountability" },
    tagline: {
      vi: "Đồng hành xuyên suốt từ khảo sát, thiết kế, thi công đến bảo trì O&M dài hạn — chịu trách nhiệm đến kết quả cuối cùng.",
      en: "Partnering end-to-end from site survey and EPC execution to long-term O&M—owning every outcome.",
    },
    meaning: [
      {
        vi: "Khách hàng và Chủ đầu tư là trung tâm; mỗi cam kết tiến độ dừng máy hay sản lượng đều là danh dự của đội ngũ.",
        en: "Project owners come first; every outage milestone and availability target is a binding team commitment.",
      },
      {
        vi: "Minh bạch tuyệt đối về khối lượng, chứng từ pháp lý, bảo hành và báo cáo hiện trường Before–During–After.",
        en: "Complete transparency across BOQ quantities, tax documentation, warranties, and Before–During–After site evidence.",
      },
    ],
    actions: [
      {
        vi: "Phản ứng kỹ thuật khẩn cấp < 2 giờ tại khu vực trọng điểm Khánh Hòa – Ninh Thuận – Nam Trung Bộ.",
        en: "Emergency technical response within < 2 hours across Khanh Hoa, Ninh Thuan, and South Central Vietnam.",
      },
      {
        vi: "Vận hành chuẩn hóa bằng Bộ 21 Quy trình SOP ISO & Hệ thống Biểu mẫu nghiệm thu – quyết toán minh bạch.",
        en: "Standardized delivery governed by 21 ISO-aligned SOPs and auditable acceptance & settlement templates.",
      },
    ],
    color: "#1d4ed8",
  },
  {
    id: "agility",
    number: "04",
    title: { vi: "Linh hoạt & Đa năng", en: "Agility & Versatility" },
    shortLabel: { vi: "Đa năng", en: "Versatility" },
    tagline: {
      vi: "Một đối tác duy nhất giải quyết trọn gói: Xây lắp – Cơ điện – Năng lượng – VSCN – Cung ứng thiết bị & Nhân lực.",
      en: "One single industrial partner spanning Construction, MEP, Power O&M, PV Cleaning, Equipment & Technical Workforce.",
    },
    meaning: [
      {
        vi: "42 mã ngành nghề đăng ký hợp pháp cho phép KHOATOM đáp ứng linh hoạt các gói thầu hỗn hợp phức tạp.",
        en: "42 licensed business lines enable KHOATOM to execute complex multi-discipline industrial tenders seamlessly.",
      },
      {
        vi: "Rút ngắn thời gian điều phối, giảm rủi ro chồng chéo giữa nhiều nhà thầu phụ trên cùng công trường.",
        en: "Eliminates multi-contractor bottlenecks and lowers coordination risk across live industrial sites.",
      },
    ],
    actions: [
      {
        vi: "Huy động nhanh đội ngũ kỹ sư cơ – điện – xây dựng tại chỗ cho các đợt Tiểu tu, Trung tu, Đại tu nhà máy điện.",
        en: "Rapid local mobilization of MEP and civil crews for power plant minor, medium, and major overhauls.",
      },
      {
        vi: "Kết hợp linh hoạt thiết kế, cung ứng vật tư, vận tải, cho thuê thiết bị và bảo trì sau bàn giao.",
        en: "Seamless integration of engineering, procurement, logistics, equipment rental, and post-handover maintenance.",
      },
    ],
    color: "#0f766e",
  },
  {
    id: "safety",
    number: "05",
    title: { vi: "An toàn & Bền vững", en: "Safety & Sustainability" },
    shortLabel: { vi: "An toàn HSE", en: "HSE Safety" },
    tagline: {
      vi: "An toàn điện & HSE là điểm xuất phát và đích đến của mọi công việc — kiên định mục tiêu năng lượng sạch Net-Zero.",
      en: "Electrical & HSE safety is both the starting point and finish line of every task—driving clean Net-Zero growth.",
    },
    meaning: [
      {
        vi: "Không đánh đổi an toàn tính mạng con người và thiết bị nhà máy vì bất kỳ áp lực tiến độ hay chi phí nào.",
        en: "Zero compromise on human safety or plant integrity under any schedule or budget pressure.",
      },
      {
        vi: "Gắn kết hiệu quả kinh tế của khách hàng với trách nhiệm giảm phát thải CO₂ và bảo vệ môi trường bền vững.",
        en: "Aligning client economics with measurable CO₂ reduction and responsible environmental stewardship.",
      },
    ],
    actions: [
      {
        vi: "100% kỹ thuật viên có Thẻ An toàn điện, thực thi JSA / PTW / LOTO và có quyền Dừng công việc (Stop Work Authority).",
        en: "100% certified electrical technicians enforcing JSA / PTW / LOTO with unconditional Stop Work Authority.",
      },
      {
        vi: "Tuân thủ kỷ luật kỹ thuật hiện trường: cấm rửa pin 10h–15h tránh sốc nhiệt, đào dò thủ công khu vực cáp ngầm DC/AC.",
        en: "Strict site discipline: zero PV washing during 10:00–15:00 thermal-shock hours and mandatory hand-trenching near underground cables.",
      },
    ],
    color: "#e31e24",
  },
];

export const DIFFERENTIATORS: { code: string; title: BilingualText; desc: BilingualText; badge: BilingualText }[] = [
  {
    code: "01",
    title: { vi: "Đa lĩnh vực — Một điểm đến (One-Stop Industrial Partner)", en: "Multi-Discipline — One-Stop Industrial Partner" },
    desc: {
      vi: "Cung cấp trọn gói từ xây dựng, lắp đặt điện, sửa chữa cơ – điện, vệ sinh công nghiệp, cho thuê thiết bị đến vận tải và chuyển đổi số — giúp Chủ đầu tư tối ưu chi phí quản trị khi làm việc qua một đầu mối chịu trách nhiệm toàn diện.",
      en: "End-to-end execution across civil works, electrical installation, electromechanical repair, PV industrial cleaning, logistics, and digital monitoring through one accountable partner.",
    },
    badge: { vi: "42 Mã ngành hợp pháp", en: "42 Licensed Scopes" },
  },
  {
    code: "02",
    title: { vi: "Kinh nghiệm thực chiến Đa nguồn điện (NMĐMT · NMĐG · NMNĐ · NMTĐ)", en: "Hands-On Multi-Power Plant Expertise" },
    desc: {
      vi: "Đội ngũ kỹ sư trưởng thành từ môi trường vận hành và sửa chữa các nhà máy điện lớn (NMNĐ Vĩnh Tân 4, NMĐMT Sơn Mỹ 3.1, Cụm ĐMT Trà Co, Thiên Tân 1.4, Tổ hợp BIM), am hiểu sâu quy chuẩn điều độ A0/A2 và an toàn EVN.",
      en: "Engineering teams proven on live utility plants (Vinh Tan 4 Thermal, Son My 3.1 Solar, Tra Co Cluster, Thien Tan 1.4, BIM Complex), fluent in A0/A2 dispatch and EVN safety protocols.",
    },
    badge: { vi: "Chuẩn EVN · IEC", en: "EVN · IEC Compliant" },
  },
  {
    code: "03",
    title: { vi: "Tầm nhìn chiến lược hướng tới Điện Hạt Nhân tương lai", en: "Strategic Readiness for Future Nuclear Energy" },
    desc: {
      vi: "Đóng quân ngay tại trung tâm năng lượng Khánh Hòa – Ninh Thuận, KHOATOM chủ động chuẩn hóa hệ thống quản trị SOP, kỷ luật an toàn HSE cấp cao và phát triển đội ngũ kỹ sư sẵn sàng tham gia chuỗi dịch vụ kỹ thuật cho các dự án Điện hạt nhân quốc gia.",
      en: "Headquartered in Vietnam's Khanh Hoa–Ninh Thuan energy corridor, KHOATOM is systematically building ISO SOP governance, nuclear-grade HSE discipline, and engineering talent for future national nuclear power programs.",
    },
    badge: { vi: "Định hướng KHOATOM", en: "Atomic Vision" },
  },
  {
    code: "04",
    title: { vi: "Chuyển đổi số, SCADA & AI vào dịch vụ kỹ thuật", en: "Digitalization, SCADA & AI in Field Services" },
    desc: {
      vi: "Tích hợp hệ thống giám sát SCADA, AI Chatbot cảnh báo sự cố tức thời, nền tảng Lumentree.app, Drone quét nhiệt FLIR và thiết kế 3D SketchUp — nâng độ chính xác chẩn đoán và minh bạch dữ liệu vận hành 24/7.",
      en: "Combining SCADA telemetry, AI anomaly alert chatbots, Lumentree cloud monitoring, FLIR thermal drones, and 3D SketchUp engineering for 24/7 diagnostic accuracy and transparent reporting.",
    },
    badge: { vi: "SCADA · AI · IoT", en: "SCADA · AI · IoT" },
  },
];

export const ORBITAL_ECOSYSTEM: OrbitalRingItem[] = [
  {
    id: "utility-power",
    ringOrder: 1,
    code: "01",
    title: { vi: "Năng lượng Nền & Nhà máy Điện", en: "Utility Power Plants & O&M" },
    subtitle: { vi: "NMĐMT · NMĐG · NMNĐ · NMTĐ", en: "Solar · Wind · Thermal · Hydro" },
    description: {
      vi: "Quản lý vận hành 24/7, Tiểu tu – Trung tu – Đại tu thiết bị điện – cơ phụ trợ, thí nghiệm kiểm định công tơ đo đếm và bảo dưỡng trạm nâng áp 22/110/220 kV.",
      en: "24/7 plant operations, minor/major electromechanical overhauls, revenue meter calibration, and 22/110/220 kV substation BOP maintenance.",
    },
    capabilities: [
      { vi: "Vận hành O&M & báo cáo A0/A2 đạt AF ≥ 98,5%", en: "O&M operations & A0/A2 reporting achieving AF ≥ 98.5%" },
      { vi: "Bảo trì tủ trung/hạ thế, bơm công nghiệp, máng cáp NMNĐ", en: "MV/LV switchgear, industrial pump & cable tray maintenance" },
      { vi: "VSCN tấm pin quy mô 50+ MWp & quét nhiệt FLIR Drone", en: "50+ MWp utility PV cleaning & FLIR drone thermography" },
    ],
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
    accent: "#003da5",
    softBg: "#eff6ff",
  },
  {
    id: "rooftop-ev",
    ringOrder: 2,
    code: "02",
    title: { vi: "Điện Áp Mái, Lưu Trữ Hybrid & Trạm Sạc EV", en: "Rooftop Solar, Hybrid BESS & EV Charging" },
    subtitle: { vi: "C&I · Hộ gia đình · Solar Carport", en: "C&I · Residential · Solar Carport" },
    description: {
      vi: "Tổng thầu thiết kế 3D SketchUp & lắp đặt hệ On-Grid bám tải, Hybrid lưu trữ Lithium chống cúp điện (<10ms), Off-Grid độc lập và mái che Solar kết hợp trạm sạc nhanh VinFast.",
      en: "Turnkey 3D SketchUp design & EPC installation for Zero-Export On-Grid, <10ms UPS Hybrid Lithium systems, Off-Grid arrays, and VinFast EV Solar Carports.",
    },
    capabilities: [
      { vi: "Thiết bị Tier 1 chính hãng CO/CQ (Huawei, Solis, Deye, Lumentree, LONGi, Canadian)", en: "Tier-1 OEM hardware with CO/CQ (Huawei, Solis, Deye, Lumentree, LONGi, Canadian)" },
      { vi: "Tối ưu công suất hoàn vốn 3–5 năm theo biểu giá EVN QĐ 2892", en: "Right-sized 3–5 year ROI engineered for EVN Decision 2892 tariffs" },
      { vi: "Chống ăn mòn muối biển vùng duyên hải (Nhôm Anod, Inox 304/316, IP65+)", en: "Coastal salt-mist protection (Anodized Aluminum, SS304/316, IP65+)" },
    ],
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    accent: "#059669",
    softBg: "#ecfdf5",
  },
  {
    id: "infra-construction",
    ringOrder: 3,
    code: "03",
    title: { vi: "Xây Lắp, Cơ Điện MEP & Hạ Tầng Công Nghiệp", en: "Industrial Construction, MEP & Infrastructure" },
    subtitle: { vi: "Hoàn thiện công trình · Xử lý xói mòn · Nhà tiền chế", en: "Finishing · Erosion Control · Steel Structures" },
    description: {
      vi: "Thi công xây dựng công trình điện, hoàn thiện nhà xưởng – nhà tiền chế, cải tạo hạ tầng tổ hợp sản xuất và xử lý chống xói mòn sạt lở bảo vệ móng trụ cọc nhà máy điện.",
      en: "Electrical civil construction, pre-engineered industrial buildings, facility upgrades, and slope/erosion protection for utility solar foundations.",
    },
    capabilities: [
      { vi: "Gia cố chân cọc PV, nạo vét mương, kè rọ đá (chuẩn bảo vệ cáp ngầm)", en: "PV pile reinforcement, drainage & gabion walls with underground cable safety" },
      { vi: "Thi công hạ tầng điện động lực 3 pha, chiếu sáng, tiếp địa chống sét", en: "3-phase industrial power distribution, lighting & lightning earthing" },
      { vi: "Hoàn thiện công trình & bảo trì hạ tầng tổ hợp công nghiệp – muối BIM", en: "Civil finishing & industrial complex infrastructure upgrades (BIM Salt Complex)" },
    ],
    imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
    accent: "#d97706",
    softBg: "#fffbeb",
  },
  {
    id: "digital-scada",
    ringOrder: 4,
    code: "04",
    title: { vi: "Số Hóa Vận Hành, SCADA & AI Chẩn Đoán", en: "Digital O&M, SCADA & AI Diagnostics" },
    subtitle: { vi: "IEC-104 · MQTT · AI Chatbot · Lumentree", en: "IEC-104 · MQTT · AI Chatbot · Lumentree" },
    description: {
      vi: "Thiết kế trung tâm giám sát tập trung OCC/SCADA, tích hợp AI Chatbot tự động phát hiện bất thường sản lượng và cảnh báo sự cố thời gian thực qua điện thoại/máy tính.",
      en: "Centralized OCC/SCADA integration with AI Chatbots for real-time yield anomaly detection, automated reporting, and instant fault alerts.",
    },
    capabilities: [
      { vi: "Tích hợp SCADA đa trạm chuẩn IEC 60870-5-104, Modbus TCP/RTU, MQTT", en: "Multi-site SCADA integration via IEC 60870-5-104, Modbus TCP/RTU & MQTT" },
      { vi: "AI Chatbot tổng hợp báo cáo sản lượng & cảnh báo Trip/lỗi Inverter tức thì", en: "AI Chatbot automating daily yield reports and instant Inverter/breaker alerts" },
      { vi: "Bàn giao giám sát đám mây Lumentree.app 24/7 cho chủ đầu tư áp mái", en: "Turnkey 24/7 Lumentree.app cloud monitoring handover for rooftop owners" },
    ],
    imageUrl: "/images/sectors/sector-scada-om.jpg",
    accent: "#0284c7",
    softBg: "#f0f9ff",
  },
  {
    id: "future-nuclear",
    ringOrder: 5,
    code: "05",
    title: { vi: "Nguồn Lực Tương Lai & Sẵn Sàng Điện Hạt Nhân", en: "Future Talent & Nuclear Energy Readiness" },
    subtitle: { vi: "Chuẩn hóa ISO SOP · Đào tạo kỹ sư · Chuỗi cung ứng", en: "ISO SOP Governance · Engineering Talent · Supply Chain" },
    description: {
      vi: "Định hướng chiến lược dài hạn mang dấu ấn tên gọi KHOATOM: xây dựng nguồn nhân lực kỹ thuật cao, kỷ luật an toàn hạt nhân và hạ tầng quản trị sẵn sàng tham gia các dự án năng lượng trọng điểm quốc gia.",
      en: "Embodying the KHOATOM identity: cultivating specialized engineering talent, nuclear-grade safety culture, and ISO governance to participate in Vietnam's flagship future nuclear energy projects.",
    },
    capabilities: [
      { vi: "Hệ thống 21 Quy trình ISO SOP & Ma trận phân quyền (DOA) vận hành minh bạch", en: "21 ISO-aligned SOPs and transparent Delegation of Authority (DOA) governance" },
      { vi: "Đào tạo liên tục kỹ sư hệ thống điện, tự động hóa, thí nghiệm & HSE cấp cao", en: "Continuous upskilling in power systems, automation, testing, and advanced HSE" },
      { vi: "Năng lực cung ứng lao động kỹ thuật (7820/7830) & thiết bị chuyên dụng tại chỗ", en: "Licensed technical workforce supply (7820/7830) & local specialized equipment" },
    ],
    imageUrl: "/images/sectors/sector-nmnd-nmtd.jpg",
    accent: "#7c3aed",
    softBg: "#f5f3ff",
  },
];

export const BUSINESS_LINE_CLUSTERS: BusinessLineCluster[] = [
  {
    id: "power-construction",
    title: { vi: "Xây dựng Công trình Điện & Hoàn thiện Công trình", en: "Power Infrastructure & Civil Construction" },
    codes: ["4221", "4321", "4330*", "4101", "4102", "4311", "4312", "4322", "4329", "4390"],
    summary: {
      vi: "Xây dựng công trình điện, lắp đặt hệ thống điện – cơ điện (MEP), hoàn thiện công trình xây dựng (ngành chính) và các hạng mục xây dựng chuyên dụng.",
      en: "Electrical power construction, MEP system installation, building completion & finishing (core license), and specialized civil works.",
    },
    highlights: [
      { vi: "4330 — Hoàn thiện công trình xây dựng (Ngành chính)", en: "4330 — Building completion and finishing (Primary)" },
      { vi: "4221 & 4321 — Xây dựng công trình điện & Lắp đặt hệ thống điện", en: "4221 & 4321 — Electrical utility & system installation" },
    ],
  },
  {
    id: "repair-install",
    title: { vi: "Lắp đặt, Bảo dưỡng & Sửa chữa Thiết bị Công nghiệp", en: "Industrial Equipment Installation & Repair" },
    codes: ["3320", "3311", "3312", "3313", "3314", "3315", "3319", "9511", "9512"],
    summary: {
      vi: "Lắp đặt máy móc công nghiệp, sửa chữa thiết bị điện, thiết bị điện tử – quang học, máy móc cơ khí và thiết bị truyền thông SCADA.",
      en: "Industrial machinery installation, electrical & electronic/optical equipment repair, and industrial telemetry hardware maintenance.",
    },
    highlights: [
      { vi: "3320 — Lắp đặt máy móc và thiết bị công nghiệp", en: "3320 — Installation of industrial machinery & equipment" },
      { vi: "3312 / 3313 / 3314 — Sửa chữa máy móc, thiết bị điện & điện tử", en: "3312 / 3313 / 3314 — Machinery, electronic & electrical repair" },
    ],
  },
  {
    id: "cleaning-landscape",
    title: { vi: "Vệ sinh Công nghiệp Chuyên biệt & Bảo trì Hạ tầng", en: "Specialized Industrial Cleaning & Site Upkeep" },
    codes: ["8129", "8121", "8130"],
    summary: {
      vi: "Vệ sinh công nghiệp các công trình chuyên biệt (tấm pin nhà máy điện mặt trời, phòng Inverter, trạm điện) và duy trì cảnh quan nhà máy.",
      en: "Specialized industrial cleaning (utility PV solar panels, Inverter rooms, substations) and power plant vegetation management.",
    },
    highlights: [
      { vi: "8129 — Vệ sinh công nghiệp và các công trình chuyên biệt", en: "8129 — Industrial and specialized facility cleaning" },
      { vi: "8130 — Chăm sóc, phát quang & duy trì cảnh quan nhà máy", en: "8130 — Landscape & vegetation maintenance for energy sites" },
    ],
  },
  {
    id: "tech-testing",
    title: { vi: "Kiểm tra Kỹ thuật, Thiết kế & Nghiên cứu Công nghệ (AI/IoT)", en: "Technical Testing, Design & R&D (AI/IoT)" },
    codes: ["7120", "7211", "7212", "7410", "7420"],
    summary: {
      vi: "Kiểm tra và phân tích kỹ thuật, thiết kế chuyên dụng, nghiên cứu phát triển công nghệ khoa học kỹ thuật (SCADA, AI, IoT) và nhiếp ảnh/Flycam hiện trường.",
      en: "Technical testing & analysis, specialized design, engineering R&D (SCADA, AI, IoT), and aerial/site photography.",
    },
    highlights: [
      { vi: "7120 — Kiểm tra và phân tích kỹ thuật (Quét nhiệt, đo kiểm)", en: "7120 — Technical testing and analysis" },
      { vi: "7212 & 7410 — R&D công nghệ kỹ thuật & Thiết kế chuyên dụng", en: "7212 & 7410 — Engineering R&D & specialized design" },
    ],
  },
  {
    id: "trading-supply",
    title: { vi: "Thương mại Thiết bị Điện, Máy móc & Phần mềm", en: "Electrical Equipment, Machinery & Software Supply" },
    codes: ["4651", "4652", "4659", "4649", "4759", "4784"],
    summary: {
      vi: "Cung cấp chính hãng tấm pin PV, biến tần Inverter, pin lưu trữ Lithium, tủ điện, linh kiện điện tử – viễn thông và phần mềm điều khiển.",
      en: "Authorized wholesale & supply of PV modules, Inverters, Lithium ESS, switchgear, electronic components, and industrial software.",
    },
    highlights: [
      { vi: "4652 & 4659 — Bán buôn thiết bị điện tử, viễn thông & máy móc công nghiệp", en: "4652 & 4659 — Wholesale electronic, telecom & industrial machinery" },
      { vi: "4651 — Bán buôn máy vi tính, thiết bị ngoại vi & phần mềm", en: "4651 — Wholesale computing hardware & software" },
    ],
  },
  {
    id: "workforce-logistics",
    title: { vi: "Cung ứng Nhân lực Kỹ thuật, Cho thuê Thiết bị & Vận tải", en: "Technical Workforce, Equipment Rental & Logistics" },
    codes: ["7820", "7830", "7730", "4931", "4932", "4933"],
    summary: {
      vi: "Cung ứng và quản lý nguồn lao động kỹ thuật cho các dự án lớn, cho thuê máy móc thiết bị xây dựng – công nghiệp và vận tải hàng hóa đường bộ.",
      en: "Technical manpower supply & management for major projects, construction/industrial equipment leasing, and road freight logistics.",
    },
    highlights: [
      { vi: "7820 & 7830 — Cung ứng & quản lý nguồn lao động kỹ thuật", en: "7820 & 7830 — Technical labor supply & management" },
      { vi: "7730 & 4933 — Cho thuê máy móc thiết bị & Vận tải hàng hóa", en: "7730 & 4933 — Equipment leasing & road cargo transport" },
    ],
  },
];

export const DEPARTMENTS_ORG: DepartmentProfile[] = [
  {
    code: "P.PT-DA",
    name: { vi: "Phòng Phát triển – Dự án", en: "Project Development & Engineering Dept." },
    role: {
      vi: "Khảo sát, thiết kế 3D, chỉ huy thi công, quản lý an toàn HSE và vận hành O&M – SCADA 24/7.",
      en: "Site surveys, 3D design, site execution, HSE governance, and 24/7 O&M – SCADA operations.",
    },
    sopCount: "05 SOP",
    sops: [
      { vi: "PTDA.01 — Tiếp nhận, Khảo sát & Thiết kế Kỹ thuật", en: "PTDA.01 — Intake, Site Survey & Engineering Design" },
      { vi: "PTDA.02 — Tổ chức Thi công Solar, Điện & Hạ tầng", en: "PTDA.02 — Solar, Electrical & Civil Site Execution" },
      { vi: "PTDA.03 — Kiểm soát An toàn Điện, LĐ & PCCC (HSE)", en: "PTDA.03 — Electrical, Occupational & Fire Safety (HSE)" },
      { vi: "PTDA.04 — Vận hành O&M & Giám sát SCADA 24/7", en: "PTDA.04 — Power Plant O&M & 24/7 SCADA Watch" },
      { vi: "PTDA.05 — Nghiệm thu, Đóng điện, Bàn giao & Bảo hành", en: "PTDA.05 — Testing, Commissioning, Handover & Warranty" },
    ],
    linkedForms: "BM-04 · BM-05 · BM-06 · BM-07 · BM-12",
  },
  {
    code: "P.KH-VT",
    name: { vi: "Phòng Kế hoạch – Vật tư", en: "Planning, Bidding & Procurement Dept." },
    role: {
      vi: "Lập dự toán, hồ sơ dự thầu, kiểm soát hợp đồng, mua sắm thiết bị CO/CQ, quản lý kho S/N và quyết toán.",
      en: "Cost estimation, bidding dossiers, contract control, CO/CQ procurement, S/N inventory, and settlement.",
    },
    sopCount: "05 SOP",
    sops: [
      { vi: "KHVT.01 — Lập Dự toán, Báo giá, Hồ sơ Thầu & Hợp đồng", en: "KHVT.01 — Estimation, Bidding & Contract Review" },
      { vi: "KHVT.02 — Mua sắm Vật tư Thiết bị & Đánh giá NCC", en: "KHVT.02 — Procurement & Vendor Qualification" },
      { vi: "KHVT.03 — Quản lý Kho, Nhập–Xuất & Truy vết Serial (S/N)", en: "KHVT.03 — Warehouse Control & S/N Traceability" },
      { vi: "KHVT.04 — Tuyển chọn, Giao khoán & Kiểm soát Thầu phụ", en: "KHVT.04 — Subcontractor Selection & Control" },
      { vi: "KHVT.05 — Kiểm soát Tiến độ, Phát sinh (VO) & Quyết toán", en: "KHVT.05 — Progress, Variation Orders & Settlement" },
    ],
    linkedForms: "BM-01.XLS · BM-02 · BM-03 · BM-08.XLS · BM-13 · BM-14..19",
  },
  {
    code: "P.QL-HC",
    name: { vi: "Phòng Hành chính – Nhân sự", en: "Administration & HR Dept." },
    role: {
      vi: "Quản lý nhân sự kỹ thuật, chứng chỉ An toàn điện, thẻ ra vào nhà máy, BHLĐ, tài sản & lưu trữ hồ sơ.",
      en: "Technical workforce, electrical safety cards, plant access badges, PPE, fleet/tools, and document control.",
    },
    sopCount: "05 SOP",
    sops: [
      { vi: "QLHC.01 — Tuyển dụng, Thử việc & Đào tạo Hội nhập", en: "QLHC.01 — Recruitment, Probation & Onboarding" },
      { vi: "QLHC.02 — Chấm công theo Mã Dự án, Lương khoán & BHXH", en: "QLHC.02 — Job-Code Timekeeping, Payroll & Insurance" },
      { vi: "QLHC.03 — Quản lý Chứng chỉ ATĐ, Thẻ Nhà máy & BHLĐ", en: "QLHC.03 — Safety Certifications, Plant Badges & PPE" },
      { vi: "QLHC.04 — Văn thư, Con dấu, Chữ ký số & Lưu trữ Drive", en: "QLHC.04 — Document Control, Seals & Digital Archive" },
      { vi: "QLHC.05 — Quản lý Tài sản, Xe công ty & Thiết bị đo kiểm", en: "QLHC.05 — Asset, Vehicle & Test-Gear Management" },
    ],
    linkedForms: "HĐLĐ · Sổ ATĐ/HSE · Sổ BHLĐ · Sổ CCDC",
  },
  {
    code: "P.TC-KT",
    name: { vi: "Phòng Tài chính – Kế toán", en: "Finance & Accounting Dept." },
    role: {
      vi: "Kiểm soát dòng tiền, xuất HĐĐT chuẩn NĐ 70/2025, thanh toán chuyển khoản Luật 48/2024 & báo cáo Lãi/Lỗ dự án.",
      en: "Cashflow governance, Decree 70/2025 e-invoicing, Law 48/2024 cashless compliance, and per-project P&L.",
    },
    sopCount: "05 SOP",
    sops: [
      { vi: "TCKT.01 — Tạm ứng, Hoàn ứng Công trường & Kiểm soát Chi", en: "TCKT.01 — Site Advances, Claims & Spend Control" },
      { vi: "TCKT.02 — Xuất HĐĐT, Soát HĐ Đầu vào & Xử lý Sai sót", en: "TCKT.02 — E-Invoicing & Input Invoice Verification" },
      { vi: "TCKT.03 — Thanh toán Không dùng Tiền mặt & Cashflow Tuần", en: "TCKT.03 — Cashless Payments & Weekly Cashflow" },
      { vi: "TCKT.04 — Quản lý Công nợ, Thu hồi Nợ & Thanh lý HĐ", en: "TCKT.04 — AR/AP Management & Contract Liquidation" },
      { vi: "TCKT.05 — Hạch toán Giá vốn, P&L từng Dự án & Kê khai Thuế", en: "TCKT.05 — Project Costing, P&L & Tax Filing" },
    ],
    linkedForms: "BM-09 · BM-10 · BM-11 · P&L Dự án",
  },
];

export const EQUIPMENT_GROUPS: EquipmentGroup[] = [
  {
    id: "diagnostic",
    category: { vi: "Thiết bị Chẩn đoán, Quét nhiệt & Đo kiểm Điện", en: "Electrical Diagnostics, Thermography & Testing" },
    items: [
      {
        name: { vi: "Drone Flycam & Camera Nhiệt hồng ngoại FLIR", en: "Thermal Drone & Handheld FLIR Infrared Camera" },
        spec: { vi: "Phát hiện Hotspot ±2°C • Khảo sát 3D mái & Solar Farm", en: "±2°C Hotspot detection • Aerial 3D & Solar Farm scans" },
        purpose: { vi: "Kiểm định tấm pin PV, đầu cốt tủ điện, máy biến áp", en: "PV hotspot audits, switchgear & transformer diagnostics" },
      },
      {
        name: { vi: "Máy đo Điện trở Cách điện (Megohmmeter) & Tiếp địa", en: "Insulation Resistance (Megohm) & Earth Testers" },
        spec: { vi: "Dải đo 500V–5000V DC • Đo tiếp địa 3 cực < 4Ω", en: "500V–5000V DC range • 3-pole earth resistance < 4Ω" },
        purpose: { vi: "Thí nghiệm cáp DC/AC, tủ điện và hệ thống nối đất an toàn", en: "DC/AC cable insulation and safety grounding verification" },
      },
      {
        name: { vi: "Ampe kìm True-RMS & Đồng hồ vạn năng Fluke", en: "Fluke True-RMS Clamp Meters & Multimeters" },
        spec: { vi: "CAT III 1000V / CAT IV 600V • Đo dòng DC/AC chính xác", en: "CAT III 1000V / CAT IV 600V • Precision DC/AC metering" },
        purpose: { vi: "Đo kiểm chuỗi String PV, cân bằng tải 3 pha & hiệu chuẩn", en: "PV string testing, 3-phase load balancing & troubleshooting" },
      },
    ],
  },
  {
    id: "execution",
    category: { vi: "Thiết bị Thi công Solar, VSCN Công nghiệp & An toàn HSE", en: "Solar EPC, Industrial PV Cleaning & HSE Safety Gear" },
    items: [
      {
        name: { vi: "Hệ thống Chổi xoay mềm & Bơm áp lực kiểm soát VSCN", en: "Rotary Soft-Brush & Controlled-Pressure PV Washing Units" },
        spec: { vi: "Chổi sợi nylon mềm không xước kính • Cấp nước sạch TDS thấp", en: "Scratch-free soft nylon brushes • Low-TDS clean water feed" },
        purpose: { vi: "Vệ sinh công nghiệp tấm pin PV quy mô nhà máy 50+ MWp", en: "Utility-scale 50+ MWp PV module cleaning without micro-cracks" },
      },
      {
        name: { vi: "Bộ dụng cụ Thi công Cơ điện & Kìm bấm cốt Thủy lực", en: "MEP Installation & Hydraulic Crimping Toolkits" },
        spec: { vi: "Kìm bấm MC4 chuyên dụng, bấm cốt 16–300mm², cờ-lê lực", en: "Dedicated MC4 crimpers, 16–300mm² hydraulic lugs, torque wrenches" },
        purpose: { vi: "Đấu nối tủ điện AC/DC, trạm sạc EV và kết cấu khung nhôm", en: "AC/DC switchgear wiring, EV chargers & structural mounting" },
      },
      {
        name: { vi: "Trang bị An toàn Điện, Khóa LOTO & Làm việc trên cao", en: "Electrical PPE, LOTO Kits & Fall-Arrest Systems" },
        spec: { vi: "Găng/ủng cách điện, bộ khóa LOTO chuẩn EVN, dây đai toàn thân 2 móc", en: "Insulated gloves/boots, EVN-grade LOTO kits, dual-lanyard harnesses" },
        purpose: { vi: "Đảm bảo 0 sự cố HSE tại nhà máy điện và mái nhà công nghiệp", en: "Enforcing zero-incident HSE on power plants and industrial rooftops" },
      },
    ],
  },
];

export const CONTRACT_TRACK_RECORDS: ContractTrackRecord[] = [
  {
    id: "son-my-31",
    category: "power-plant",
    title: {
      vi: "Vệ sinh tấm pin công nghiệp & O&M NMĐMT Sơn Mỹ 3.1",
      en: "Industrial PV Cleaning & O&M Support — Son My 3.1 Solar Plant",
    },
    clientSector: { vi: "Nhà máy Điện Mặt Trời (PESE)", en: "Utility Solar Power Plant (PESE)" },
    location: { vi: "Sơn Mỹ, Bình Thuận", en: "Son My, Binh Thuan" },
    scale: "50 MWp",
    year: "2025 – 2026",
    scope: {
      vi: "Vệ sinh công nghiệp tấm pin PV quy mô lớn theo quy chuẩn chống sốc nhiệt (cấm rửa 10h–15h), kiểm tra điểm nóng Hotspot và hỗ trợ bảo trì O&M.",
      en: "Utility-scale PV module cleaning under strict thermal-shock protocol (no washing 10:00–15:00), hotspot inspection, and O&M field support.",
    },
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
  },
  {
    id: "tra-co-cluster",
    category: "power-plant",
    title: {
      vi: "Quản lý vận hành & SCADA Cụm ĐMT Trà Co (6 Trạm)",
      en: "O&M Management & SCADA Upgrade — Tra Co Solar Cluster (6 Plants)",
    },
    clientSector: { vi: "Tăng Trưởng Xanh (OAC, Sunvital, Agrisol, Greentech, Biofer, Nitatech)", en: "Green Growth Cluster (6 Utility Sites)" },
    location: { vi: "Bác Ái, Khánh Hòa", en: "Bac Ai, Khanh Hoa" },
    scale: "6 Trạm · SCADA",
    year: "2025 – 2026",
    scope: {
      vi: "Vận hành O&M, bảo dưỡng thiết bị, tích hợp giám sát SCADA tập trung và cảnh báo bất thường sản lượng cho 6 trạm thuộc Cụm ĐMT Trà Co.",
      en: "End-to-end O&M, preventive maintenance, centralized SCADA monitoring, and real-time yield anomaly alerts across 6 solar stations.",
    },
    imageUrl: "/images/projects/solar-farm-myson.jpg",
  },
  {
    id: "vinh-tan-4",
    category: "power-plant",
    title: {
      vi: "Chung cư CC1 – Nhà máy Nhiệt điện Vĩnh Tân 4",
      en: "CC1 Residence & Auxiliaries — Vinh Tan 4 Thermal Power Plant",
    },
    clientSector: { vi: "Nhà máy Nhiệt điện (Hệ sinh thái EVN)", en: "Thermal Power Plant (EVN Ecosystem)" },
    location: { vi: "Phường Đông Hải, Khánh Hòa", en: "Dong Hai Ward, Khanh Hoa" },
    scale: "Đo đếm & O&M",
    year: "2025 – 2026",
    scope: {
      vi: "Lắp đặt, kiểm định công tơ đo đếm điện năng, bảo trì hệ thống điện – cơ phụ trợ, tuân thủ chặt chẽ quy trình JSA/PTW/LOTO và an toàn HSE.",
      en: "Energy meter installation & calibration, electrical-mechanical auxiliary maintenance under strict JSA/PTW/LOTO and HSE standards.",
    },
    imageUrl: "/images/projects/vinh-tan-4.jpg",
  },
  {
    id: "bim-thien-tan",
    category: "infra",
    title: {
      vi: "Cải tạo Hạ tầng Tổ hợp Muối BIM – Quán Thẻ & Xử lý Xói mòn NMĐMT Thiên Tân 1.4",
      en: "BIM Quan The Salt Complex Infrastructure & Thien Tan 1.4 Solar Erosion Control",
    },
    clientSector: { vi: "Tổ hợp Công nghiệp & Năng lượng (BIM / Thiên Tân)", en: "Industrial & Renewable Energy Complex (BIM / Thien Tan)" },
    location: { vi: "Quán Thẻ, Ninh Thuận / Khánh Hòa", en: "Quan The, Ninh Thuan / Khanh Hoa" },
    scale: "Hạ tầng & Gia cố",
    year: "2025 – 2026",
    scope: {
      vi: "Thi công cải tạo hạ tầng kỹ thuật công nghiệp, đắp gia cố chân cọc pin chống xói mòn, nạo vét mương thoát nước kết hợp đào dò thủ công bảo vệ cáp ngầm DC/AC.",
      en: "Industrial civil upgrades, PV foundation erosion reinforcement, drainage restoration, and manual hand-trenching protecting underground DC/AC cables.",
    },
    imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
  },
  {
    id: "vinfast-bao-an",
    category: "rooftop-ev",
    title: {
      vi: "Hạ tầng Nguồn 3 pha, Mái che Solar Carport & Trạm sạc nhanh VinFast",
      en: "3-Phase Power Infrastructure, Solar Carport & VinFast Fast-Charging Station",
    },
    clientSector: { vi: "Hạ tầng Giao thông Xanh / EV Charging", en: "Green Mobility / EV Charging Infrastructure" },
    location: { vi: "Bảo An, Khánh Hòa", en: "Bao An, Khanh Hoa" },
    scale: "50 – 150 kWp",
    year: "2025 – 2026",
    scope: {
      vi: "Thiết kế 3D SketchUp mái che Solar Carport, thi công nguồn 3 pha, hệ thống tiếp địa an toàn, lắp đặt trụ sạc nhanh VinFast và pin lưu trữ cắt đỉnh giờ cao điểm.",
      en: "3D SketchUp Solar Carport engineering, 3-phase power supply, safety grounding, VinFast DC fast chargers, and peak-shaving battery storage.",
    },
    imageUrl: "/images/sketchup/sketchup-solar-canopy.png",
  },
  {
    id: "ci-rooftop-suite",
    category: "rooftop-ev",
    title: {
      vi: "Chuỗi Hệ thống ĐMT Áp mái C&I, Y tế, Khai khoáng & Hybrid Hộ gia đình",
      en: "C&I, Healthcare, Mining & Residential Hybrid Rooftop Solar Portfolio",
    },
    clientSector: { vi: "Bệnh viện Thái Hòa · Mỏ Đá Hòn Rồng · Tôm Nam Mỹ · Lưu trú & Gia đình", en: "Thai Hoa Hospital · Hon Rong Quarry · Nam My Aquaculture · Hospitality" },
    location: { vi: "Khánh Hòa & Nam Trung Bộ", en: "Khanh Hoa & South Central Vietnam" },
    scale: "6.6 – 100 kWp",
    year: "2025 – 2026",
    scope: {
      vi: "Tổng thầu thiết kế & lắp đặt hệ 3 pha bám tải (50–100 kWp), bơm năng lượng mặt trời 24 kWp và hệ Hybrid lưu trữ Lithium giám sát thời gian thực Lumentree.app.",
      en: "Turnkey 3-phase Zero-Export C&I systems (50–100 kWp), 24 kWp solar pumping, and Hybrid Lithium systems monitored live on Lumentree.app.",
    },
    imageUrl: "/images/projects/rooftop-commercial-done.jpg",
  },
];

export const HSE_COMMITMENTS: { code: string; title: BilingualText; desc: BilingualText }[] = [
  {
    code: "HSE-01",
    title: { vi: "JSA & Giấy phép Công tác (PTW)", en: "JSA & Permit-to-Work (PTW)" },
    desc: {
      vi: "100% ca thi công tại nhà máy điện và công trình công nghiệp đều lập Đánh giá rủi ro (JSA), họp an toàn đầu ca (Toolbox Talk) và chỉ khởi công khi có PTW hợp lệ.",
      en: "Every industrial shift begins with Job Safety Analysis (JSA), Toolbox Talks, and an approved Permit-to-Work (PTW).",
    },
  },
  {
    code: "HSE-02",
    title: { vi: "Khóa An toàn LOTO & Thẻ An toàn Điện", en: "LOTO Isolation & Certified Electricians" },
    desc: {
      vi: "Thực hiện nghiêm ngặt quy trình Cắt điện – Khóa thẻ (Lockout/Tagout) – Thử hết điện – Tiếp địa di động; nhân sự có Thẻ An toàn điện bậc 3/5–5/5 còn hiệu lực.",
      en: "Strict Lockout/Tagout isolation, voltage verification, portable earthing, and valid Grade 3/5–5/5 Electrical Safety Cards.",
    },
  },
  {
    code: "HSE-03",
    title: { vi: "Quyền Dừng công việc (Stop Work Authority)", en: "Unconditional Stop Work Authority" },
    desc: {
      vi: "Mọi kỹ sư và công nhân KHOATOM đều có quyền và nghĩa vụ dừng ngay công việc khi phát hiện điều kiện mất an toàn về điện, giông sét hoặc làm việc trên cao.",
      en: "Every technician is empowered and obligated to halt work immediately upon detecting electrical, lightning, or height hazards.",
    },
  },
  {
    code: "HSE-04",
    title: { vi: "Kỷ luật Kỹ thuật Hiện trường Năng lượng", en: "Energy Field Technical Discipline" },
    desc: {
      vi: "Cấm rửa tấm pin khung giờ 10h00–15h00 chống sốc nhiệt gây nứt kính; bắt buộc đào dò thủ công khi xử lý hạ tầng gần tuyến cáp ngầm DC/AC.",
      en: "Zero PV washing during 10:00–15:00 thermal shock hours; mandatory hand-trenching near underground DC/AC cable routes.",
    },
  },
];
