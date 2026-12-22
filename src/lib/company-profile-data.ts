export type ProfileLang = "vi" | "en" | "zh" | "ru";

export type MultilingualText = Record<ProfileLang, string>;

export const LANGUAGE_OPTIONS: {
  code: ProfileLang;
  shortCode: string;
  nativeLabel: string;
  subLabel: string;
  htmlLang: string;
}[] = [
  { code: "vi", shortCode: "VI", nativeLabel: "Tiếng Việt", subLabel: "Việt Nam", htmlLang: "vi" },
  { code: "en", shortCode: "EN", nativeLabel: "English", subLabel: "International", htmlLang: "en" },
  { code: "zh", shortCode: "ZH", nativeLabel: "中文", subLabel: "简体中文", htmlLang: "zh-CN" },
  { code: "ru", shortCode: "RU", nativeLabel: "Русский", subLabel: "Россия", htmlLang: "ru" },
];

export type CoreValueItem = {
  id: string;
  number: string;
  title: MultilingualText;
  shortLabel: MultilingualText;
  tagline: MultilingualText;
  meaning: MultilingualText[];
  actions: MultilingualText[];
  color: string;
};

export type OrbitalRingItem = {
  id: string;
  ringOrder: number;
  code: string;
  title: MultilingualText;
  subtitle: MultilingualText;
  description: MultilingualText;
  capabilities: MultilingualText[];
  imageUrl: string;
  accent: string;
  softBg: string;
};

export type BusinessLineCluster = {
  id: string;
  title: MultilingualText;
  codes: string[];
  summary: MultilingualText;
  highlights: MultilingualText[];
};

export type DepartmentProfile = {
  code: string;
  name: MultilingualText;
  role: MultilingualText;
  sopCount: MultilingualText;
  sops: MultilingualText[];
  linkedForms: string;
};

export type EquipmentGroup = {
  id: string;
  category: MultilingualText;
  items: { name: MultilingualText; spec: MultilingualText; purpose: MultilingualText }[];
};

export type MachineryPhotoItem = {
  id: string;
  imageUrl: string;
  badge: MultilingualText;
  title: MultilingualText;
  spec: MultilingualText;
};

export type ContractTrackRecord = {
  id: string;
  category: "power-plant" | "infra" | "rooftop-ev";
  title: MultilingualText;
  clientSector: MultilingualText;
  location: MultilingualText;
  scale: MultilingualText;
  year: string;
  scope: MultilingualText;
  imageUrl: string;
};

export const LEGAL_PROFILE_ROWS: { label: MultilingualText; value: MultilingualText; highlight?: boolean }[] = [
  {
    label: {
      vi: "Tên doanh nghiệp (Tiếng Việt)",
      en: "Legal Name (Vietnamese)",
      zh: "企业法定名称（越南语）",
      ru: "Официальное наименование (вьет.)",
    },
    value: {
      vi: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
      en: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
      zh: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM（KHOATOM工业化商贸服务有限公司）",
      ru: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM",
    },
    highlight: true,
  },
  {
    label: {
      vi: "Tên giao dịch quốc tế",
      en: "International Name",
      zh: "国际交易名称",
      ru: "Международное наименование",
    },
    value: {
      vi: "KHOATOM INDUSTRIALIZATION TRADING SERVICES COMPANY LIMITED",
      en: "KHOATOM INDUSTRIALIZATION TRADING SERVICES COMPANY LIMITED",
      zh: "KHOATOM INDUSTRIALIZATION TRADING SERVICES COMPANY LIMITED",
      ru: "ООО «Торгово-сервисная компания индустриализации KHOATOM» (KHOATOM Co., Ltd)",
    },
  },
  {
    label: {
      vi: "Tên viết tắt / Thương hiệu",
      en: "Short Name / Brand",
      zh: "简称 / 品牌",
      ru: "Краткое название / Бренд",
    },
    value: { vi: "KHOATOM", en: "KHOATOM", zh: "KHOATOM", ru: "KHOATOM" },
  },
  {
    label: {
      vi: "Mã số thuế / Số ĐKDN",
      en: "Tax Code / Business Reg. No.",
      zh: "税号 / 商业登记号",
      ru: "ИНН / Регистрационный номер",
    },
    value: {
      vi: "4500670190 (Cấp ngày 04/01/2025)",
      en: "4500670190 (Issued Jan 04, 2025)",
      zh: "4500670190（签发日期：2025年01月04日）",
      ru: "4500670190 (Выдан 04.01.2025)",
    },
    highlight: true,
  },
  {
    label: {
      vi: "Mã định danh Đấu thầu Quốc gia (e-GP)",
      en: "National e-Procurement ID (e-GP)",
      zh: "越南国家电子招投标系统编码 (e-GP)",
      ru: "ID в Национальной системе госзакупок (e-GP)",
    },
    value: {
      vi: "vn4500670190 — Tư cách: Nhà thầu & Nhà cung cấp / Đại lý thiết bị",
      en: "vn4500670190 — Role: Contractor & Authorized Supplier",
      zh: "vn4500670190 — 身份：合格承包商、设备供应商及授权代理商",
      ru: "vn4500670190 — Статус: Подрядчик и авторизованный поставщик оборудования",
    },
    highlight: true,
  },
  {
    label: {
      vi: "Loại hình pháp lý",
      en: "Legal Entity Type",
      zh: "企业类型",
      ru: "Организационно-правовая форма",
    },
    value: {
      vi: "Công ty Trách nhiệm hữu hạn Một thành viên",
      en: "Single-Member Limited Liability Company",
      zh: "一人有限责任公司",
      ru: "Общество с ограниченной ответственностью (единоличный участник)",
    },
  },
  {
    label: {
      vi: "Người đại diện theo pháp luật",
      en: "Legal Representative",
      zh: "法定代表人",
      ru: "Законный представитель",
    },
    value: {
      vi: "Ông Nguyễn Lê Phương — Giám đốc",
      en: "Mr. Nguyen Le Phuong — Director",
      zh: "阮黎芳先生 (Mr. Nguyen Le Phuong) — 总经理",
      ru: "Г-н Нгуен Ле Фыонг (Nguyen Le Phuong) — Директор",
    },
  },
  {
    label: {
      vi: "Trụ sở chính",
      en: "Headquarters",
      zh: "公司总部地址",
      ru: "Юридический адрес / Штаб-квартира",
    },
    value: {
      vi: "Tân Sơn 1, phường Bảo An, tỉnh Khánh Hòa (GCN ĐKDN: Thôn Tân Sơn 1, xã Thành Hải, TP. Phan Rang – Tháp Chàm)",
      en: "Tan Son 1, Bao An Ward, Khanh Hoa Province, Vietnam",
      zh: "越南庆和省保安坊新山一 (Tan Son 1, Bao An Ward, Khanh Hoa Province, Vietnam)",
      ru: "Тан Шон 1, квартал Бао Ан, провинция Кханьхоа, Вьетнам",
    },
  },
  {
    label: {
      vi: "Tài khoản ngân hàng giao dịch",
      en: "Corporate Bank Account",
      zh: "公司对公银行账户",
      ru: "Корпоративный банковский счёт",
    },
    value: {
      vi: "STK: 7003248888 — Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank) – CN Ninh Thuận",
      en: "Acc. No: 7003248888 — Vietcombank (Bank for Foreign Trade of Vietnam) – Ninh Thuan Branch",
      zh: "账号：7003248888 — 越南外贸股份商业银行 (Vietcombank) 宁顺分行",
      ru: "Счёт № 7003248888 — Vietcombank (Внешторгбанк Вьетнама), филиал Ниньтхуан",
    },
  },
  {
    label: {
      vi: "Tuân thủ Thuế & Hóa đơn điện tử",
      en: "Tax & E-Invoicing Compliance",
      zh: "税务与电子发票合规",
      ru: "Налоговый комплаенс и ЭДО",
    },
    value: {
      vi: "Hóa đơn điện tử chuẩn NĐ 70/2025 & TT 32/2025 • Thanh toán không dùng tiền mặt chuẩn Luật GTGT 48/2024",
      en: "Full E-Invoicing per Decree 70/2025 & Circular 32/2025 • Cashless Banking Compliance per VAT Law 48/2024",
      zh: "全面符合70/2025号法令电子发票规范及48/2024号增值税法非现金对公结算要求",
      ru: "Электронные счета-фактуры по Постановлению 70/2025 и безналичные расчёты по Закону об НДС 48/2024",
    },
  },
  {
    label: {
      vi: "Địa bàn hoạt động trọng điểm",
      en: "Core Operating Regions",
      zh: "核心业务覆盖区域",
      ru: "Основные регионы деятельности",
    },
    value: {
      vi: "Khánh Hòa, Ninh Thuận, Lâm Đồng, Bình Thuận, Nam Trung Bộ & các dự án năng lượng trên toàn quốc",
      en: "Khanh Hoa, Ninh Thuan, Lam Dong, Binh Thuan, South Central Vietnam & Nationwide Energy Projects",
      zh: "庆和省、宁顺省、林同省、平顺省、越南南中部及全国大型能源项目",
      ru: "Кханьхоа, Ниньтхуан, Ламдонг, Биньтхуан, Южно-Центральный Вьетнам и проекты по всей стране",
    },
  },
  {
    label: {
      vi: "Liên hệ chính thức",
      en: "Official Contact",
      zh: "官方联系方式",
      ru: "Официальные контакты",
    },
    value: {
      vi: "Hotline/Zalo: 0856 264 686 (Khoa) • 0876 679 511 (Trung) • 0333 328 060 (Vương) • Email: anhkhoa.phr.07@gmail.com • www.khoatom.io.vn",
      en: "Hotline/Zalo: +84 856 264 686 • +84 876 679 511 • +84 333 328 060 • Email: anhkhoa.phr.07@gmail.com • www.khoatom.io.vn",
      zh: "热线/Zalo：+84 856 264 686 • +84 876 679 511 • +84 333 328 060 • 邮箱：anhkhoa.phr.07@gmail.com • www.khoatom.io.vn",
      ru: "Тел./Zalo: +84 856 264 686 • +84 876 679 511 • +84 333 328 060 • Email: anhkhoa.phr.07@gmail.com • www.khoatom.io.vn",
    },
  },
];

export const HERO_METRICS: { value: string; unit?: string; label: MultilingualText; sub: MultilingualText }[] = [
  {
    value: "50+",
    unit: "MWp",
    label: {
      vi: "Quy mô nhà máy triển khai",
      en: "Utility-Scale Plant Footprint",
      zh: "大型电站运维与清洗规模",
      ru: "Масштаб энергообъектов",
    },
    sub: {
      vi: "NMĐMT Sơn Mỹ 3.1, Cụm Trà Co, Thiên Tân 1.4",
      en: "Son My 3.1, Tra Co Cluster, Thien Tan 1.4",
      zh: "山美3.1光伏、茶古电站群、天新1.4",
      ru: "СЭС Шонми 3.1, кластер Чако, Тхиентан 1.4",
    },
  },
  {
    value: "4+",
    unit: "",
    label: {
      vi: "Loại hình nguồn điện",
      en: "Power Generation Domains",
      zh: "多元发电领域经验",
      ru: "Типа электростанций",
    },
    sub: {
      vi: "NMĐMT · NMĐG · NMNĐ · NMTĐ & Áp mái",
      en: "Solar · Wind · Thermal · Hydro & Rooftop",
      zh: "光伏 · 风电 · 火电 · 水电及工商业屋顶",
      ru: "СЭС · ВЭС · ТЭС · ГЭС и кровельные СЭС",
    },
  },
  {
    value: "98.5%",
    unit: "+",
    label: {
      vi: "Độ khả dụng vận hành (AF)",
      en: "Operational Availability (AF)",
      zh: "电站运行可用率 (AF)",
      ru: "Коэффициент готовности (AF)",
    },
    sub: {
      vi: "Trực SCADA 24/7 • Phản ứng sự cố < 2 giờ",
      en: "24/7 SCADA Watch • < 2h On-Site Response",
      zh: "7×24小时SCADA值守 • 2小时内现场响应",
      ru: "SCADA 24/7 • Выезд на объект < 2 часов",
    },
  },
  {
    value: "0",
    unit: "HSE",
    label: {
      vi: "Sự cố mất an toàn lao động",
      en: "Lost-Time Safety Incidents",
      zh: "安全生产零事故记录",
      ru: "Инцидентов по охране труда (HSE)",
    },
    sub: {
      vi: "Tuân thủ 100% JSA · PTW · LOTO chuẩn EVN",
      en: "100% JSA · PTW · LOTO EVN Standards",
      zh: "严格执行EVN标准 JSA · PTW · LOTO 规程",
      ru: "100% соблюдение JSA · PTW · LOTO (EVN)",
    },
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "quality",
    number: "01",
    title: {
      vi: "Chất lượng & Hiệu quả",
      en: "Quality & Performance",
      zh: "品质与高效",
      ru: "Качество и эффективность",
    },
    shortLabel: { vi: "Chất lượng", en: "Quality", zh: "品质高效", ru: "Качество" },
    tagline: {
      vi: "Thi công, vận hành và sửa chữa theo tiêu chuẩn kỹ thuật nghiêm ngặt nhất — tối ưu hiệu suất và chi phí trọn vòng đời.",
      en: "Delivering engineering, construction, and O&M to rigorous technical standards—maximizing uptime and lifecycle ROI.",
      zh: "以最严苛的工程技术标准执行施工、运维与检修，实现设备全生命周期发电效率与投资回报最大化。",
      ru: "Строительство, эксплуатация и ремонт по строгим техническим стандартам — максимальная надёжность и окупаемость на всём жизненном цикле.",
    },
    meaning: [
      {
        vi: "Chất lượng công trình và độ tin cậy thiết bị là thước đo uy tín sống còn của KHOATOM trước Chủ đầu tư.",
        en: "Engineering quality and asset reliability define KHOATOM's credibility with every project owner.",
        zh: "工程质量与设备可靠性是KHOATOM赢得业主长期信任的立身之本。",
        ru: "Качество работ и надёжность оборудования — главный критерий доверия заказчиков к KHOATOM.",
      },
      {
        vi: "Mỗi hạng mục từ mối nối MC4, đầu cốt cáp đến hồ sơ thí nghiệm đều được kiểm soát định lượng theo chuẩn IEC/TCVN.",
        en: "Every detail—from MC4 connectors and cable terminations to commissioning reports—is verified to IEC/TCVN standards.",
        zh: "从MC4插头、电缆压接到并网试验报告，每一道工序均严格依照IEC及越南国家标准量化验收。",
        ru: "Каждый этап — от разъёмов MC4 и опрессовки кабелей до протоколов испытаний — контролируется по стандартам IEC и TCVN.",
      },
    ],
    actions: [
      {
        vi: "Cam kết 100% thiết bị chính hãng có đầy đủ CO/CQ, quản lý truy vết Serial Number (S/N) từ kho tới hiện trường.",
        en: "100% genuine Tier-1 equipment with verified CO/CQ and full Serial Number (S/N) traceability.",
        zh: "100%提供原厂正品设备与完整CO/CQ证书，实行从仓库至现场的全流程序列号(S/N)追溯。",
        ru: "100% оригинальное оборудование Tier-1 с сертификатами CO/CQ и полным учётом серийных номеров (S/N).",
      },
      {
        vi: "Nghiệm thu đo kiểm đầy đủ (Voc, cách điện, tiếp địa < 4Ω, quét nhiệt FLIR) trước khi đóng điện bàn giao.",
        en: "Comprehensive pre-commissioning tests (Voc, insulation, earthing < 4Ω, FLIR thermal scans) prior to energization.",
        zh: "送电移交前全面完成开路电压、绝缘电阻、接地电阻(<4Ω)及FLIR红外热成像检测。",
        ru: "Полный комплекс пусконаладочных испытаний (Voc, изоляция, заземление < 4 Ом, тепловизор FLIR) перед вводом в работу.",
      },
    ],
    color: "#003da5",
  },
  {
    id: "innovation",
    number: "02",
    title: {
      vi: "Đổi mới & Công nghệ",
      en: "Innovation & Technology",
      zh: "创新与科技",
      ru: "Инновации и технологии",
    },
    shortLabel: { vi: "Công nghệ", en: "Technology", zh: "科技创新", ru: "Технологии" },
    tagline: {
      vi: "Ứng dụng SCADA, AI Chatbot, IoT, Drone quét nhiệt và số hóa quy trình vào từng công trình năng lượng.",
      en: "Integrating SCADA, AI Chatbots, IoT, FLIR thermal drones, and digital workflows into industrial operations.",
      zh: "将SCADA监控、AI智能告警、物联网、红外无人机巡检与数字化管理深度融入能源运维实践。",
      ru: "Внедрение SCADA, ИИ-ботов, IoT, дронов с тепловизором FLIR и цифровых процессов на каждом энергообъекте.",
    },
    meaning: [
      {
        vi: "Tiên phong chuyển đổi số giúp phát hiện sớm suy giảm sản lượng, giảm thiểu tổn thất và tối ưu nhân lực vận hành.",
        en: "Digital transformation catches yield degradation early, cuts downtime, and elevates operational precision.",
        zh: "以数字化转型提前预警发电量衰减与设备隐患，显著降低停机损失并提升运维精度。",
        ru: "Цифровизация позволяет заранее выявлять снижение выработки, сокращать простои и повышать точность управления.",
      },
      {
        vi: "Chủ động học hỏi và nâng chuẩn công nghệ hướng tới lưới điện thông minh, BESS và năng lượng hạt nhân thế hệ mới.",
        en: "Continuously advancing toward smart grids, utility BESS, and future nuclear energy technical readiness.",
        zh: "持续跟踪并升级技术储备，面向智能电网、大型储能(BESS)及未来核电工程服务标准。",
        ru: "Постоянное развитие компетенций в направлении умных сетей, систем накопления BESS и атомной энергетики будущего.",
      },
    ],
    actions: [
      {
        vi: "Triển khai giám sát thời gian thực chuẩn IEC-104 / Modbus / MQTT (Lumentree, FusionSolar, hệ thống SCADA nhà máy).",
        en: "Real-time IEC-104 / Modbus / MQTT telemetry via Lumentree, FusionSolar, and central plant SCADA.",
        zh: "部署符合IEC-104 / Modbus / MQTT协议的实时监控系统（Lumentree、FusionSolar及电站集控SCADA）。",
        ru: "Мониторинг в реальном времени по протоколам IEC-104 / Modbus / MQTT (Lumentree, FusionSolar, станционная SCADA).",
      },
      {
        vi: "Dựng mô hình thiết kế 3D SketchUp & mô phỏng sản lượng 24h minh bạch trước khi chủ đầu tư ra quyết định.",
        en: "3D SketchUp engineering layouts and 24-hour energy simulations delivered transparently prior to execution.",
        zh: "施工前向业主透明交付3D SketchUp工程建模图及24小时发电与负荷仿真评估报告。",
        ru: "Предоставление 3D-моделей SketchUp и прозрачной 24-часовой симуляции генерации до принятия инвестрешения.",
      },
    ],
    color: "#0284c7",
  },
  {
    id: "dedication",
    number: "03",
    title: {
      vi: "Tận tâm & Trách nhiệm",
      en: "Dedication & Accountability",
      zh: "敬业与担当",
      ru: "Ответственность и преданность",
    },
    shortLabel: { vi: "Trách nhiệm", en: "Accountability", zh: "敬业担当", ru: "Надёжность" },
    tagline: {
      vi: "Đồng hành xuyên suốt từ khảo sát, thiết kế, thi công đến bảo trì O&M dài hạn — chịu trách nhiệm đến kết quả cuối cùng.",
      en: "Partnering end-to-end from site survey and EPC execution to long-term O&M—owning every outcome.",
      zh: "从现场踏勘、方案设计、工程实施到长期运维全程陪伴，对最终交付结果负责到底。",
      ru: "Сопровождение на всех этапах — от обследования и проектирования до долгосрочного O&M с полной ответственностью за результат.",
    },
    meaning: [
      {
        vi: "Khách hàng và Chủ đầu tư là trung tâm; mỗi cam kết tiến độ dừng máy hay sản lượng đều là danh dự của đội ngũ.",
        en: "Project owners come first; every outage milestone and availability target is a binding team commitment.",
        zh: "坚持以业主需求为核心，将每一项停机检修节点与发电可用率指标视为团队荣誉。",
        ru: "Интересы заказчика — в центре внимания; каждый срок останова и показатель готовности — дело чести команды.",
      },
      {
        vi: "Minh bạch tuyệt đối về khối lượng, chứng từ pháp lý, bảo hành và báo cáo hiện trường Before–During–After.",
        en: "Complete transparency across BOQ quantities, tax documentation, warranties, and Before–During–After site evidence.",
        zh: "工程量清单、合规税务单据、质保条款及施工前中后影像记录全面公开透明。",
        ru: "Абсолютная прозрачность объёмов работ, налоговых документов, гарантий и фотоотчётов «До – В процессе – После».",
      },
    ],
    actions: [
      {
        vi: "Phản ứng kỹ thuật khẩn cấp < 2 giờ tại khu vực trọng điểm Khánh Hòa – Ninh Thuận – Nam Trung Bộ.",
        en: "Emergency technical response within < 2 hours across Khanh Hoa, Ninh Thuan, and South Central Vietnam.",
        zh: "在庆和、宁顺及越南南中部核心区域实现2小时内紧急故障响应到场。",
        ru: "Аварийный выезд инженеров менее чем за 2 часа в провинциях Кханьхоа, Ниньтхуан и Южно-Центральном регионе.",
      },
      {
        vi: "Vận hành chuẩn hóa bằng Bộ 21 Quy trình SOP ISO & Hệ thống Biểu mẫu nghiệm thu – quyết toán minh bạch.",
        en: "Standardized delivery governed by 21 ISO-aligned SOPs and auditable acceptance & settlement templates.",
        zh: "依托21套ISO标准化作业程序(SOP)及全套规范化验收结算表单，确保项目可审计、可追溯。",
        ru: "Стандартизированное управление на базе 21 регламента ISO SOP и прозрачных форм приёмки и взаиморасчётов.",
      },
    ],
    color: "#1d4ed8",
  },
  {
    id: "agility",
    number: "04",
    title: {
      vi: "Linh hoạt & Đa năng",
      en: "Agility & Versatility",
      zh: "灵活与全能",
      ru: "Гибкость и многопрофильность",
    },
    shortLabel: { vi: "Đa năng", en: "Versatility", zh: "灵活全能", ru: "Гибкость" },
    tagline: {
      vi: "Một đối tác duy nhất giải quyết trọn gói: Xây lắp – Cơ điện – Năng lượng – VSCN – Cung ứng thiết bị & Nhân lực.",
      en: "One single industrial partner spanning Construction, MEP, Power O&M, PV Cleaning, Equipment & Technical Workforce.",
      zh: "一站式整合土建安装、机电工程、电站运维、工业清洗、设备供应与专业技术人力服务。",
      ru: "Единый промышленный партнёр: строительство, электромонтаж, O&M электростанций, очистка ФЭМ, поставки и персонал.",
    },
    meaning: [
      {
        vi: "42 mã ngành nghề đăng ký hợp pháp cho phép KHOATOM đáp ứng linh hoạt các gói thầu hỗn hợp phức tạp.",
        en: "42 licensed business lines enable KHOATOM to execute complex multi-discipline industrial tenders seamlessly.",
        zh: "拥有42项合法注册经营资质，可灵活承接跨专业、多标段复合型工业与能源招标项目。",
        ru: "42 зарегистрированных вида деятельности позволяют гибко выполнять комплексные многопрофильные тендеры.",
      },
      {
        vi: "Rút ngắn thời gian điều phối, giảm rủi ro chồng chéo giữa nhiều nhà thầu phụ trên cùng công trường.",
        en: "Eliminates multi-contractor bottlenecks and lowers coordination risk across live industrial sites.",
        zh: "大幅压缩多方协调成本，消除同一现场多家分包商交叉作业带来的进度与安全风险。",
        ru: "Сокращение сроков координации и устранение рисков пересечения множества субподрядчиков на одной площадке.",
      },
    ],
    actions: [
      {
        vi: "Huy động nhanh đội ngũ kỹ sư cơ – điện – xây dựng tại chỗ cho các đợt Tiểu tu, Trung tu, Đại tu nhà máy điện.",
        en: "Rapid local mobilization of MEP and civil crews for power plant minor, medium, and major overhauls.",
        zh: "快速调动属地化机电与土建工程团队，高效保障火电、水电、新能源电站小修/中修/大修工期。",
        ru: "Оперативная мобилизация местных бригад для текущих, средних и капитальных ремонтов электростанций.",
      },
      {
        vi: "Kết hợp linh hoạt thiết kế, cung ứng vật tư, vận tải, cho thuê thiết bị và bảo trì sau bàn giao.",
        en: "Seamless integration of engineering, procurement, logistics, equipment leasing, and post-handover maintenance.",
        zh: "无缝衔接设计、物资采购、公路运输、工程机械租赁及交付后全周期维保。",
        ru: "Бесшовная интеграция проектирования, закупок, логистики, аренды техники и послегарантийного сервиса.",
      },
    ],
    color: "#0f766e",
  },
  {
    id: "safety",
    number: "05",
    title: {
      vi: "An toàn & Bền vững",
      en: "Safety & Sustainability",
      zh: "安全与可持续",
      ru: "Безопасность и устойчивость",
    },
    shortLabel: { vi: "An toàn HSE", en: "HSE Safety", zh: "安全HSE", ru: "Охрана HSE" },
    tagline: {
      vi: "An toàn điện & HSE là điểm xuất phát và đích đến của mọi công việc — kiên định mục tiêu năng lượng sạch Net-Zero.",
      en: "Electrical & HSE safety is both the starting point and finish line of every task—driving clean Net-Zero growth.",
      zh: "电气安全与HSE是一切工作的起点与底线，坚定践行清洁能源与净零排放(Net-Zero)发展承诺。",
      ru: "Электробезопасность и HSE — отправная точка и итог каждой задачи на пути к чистой безуглеродной энергетике.",
    },
    meaning: [
      {
        vi: "Không đánh đổi an toàn tính mạng con người và thiết bị nhà máy vì bất kỳ áp lực tiến độ hay chi phí nào.",
        en: "Zero compromise on human safety or plant integrity under any schedule or budget pressure.",
        zh: "绝不因工期或成本压力而牺牲人员生命安全与电站核心资产安全。",
        ru: "Нулевой компромисс в вопросах безопасности персонала и оборудования при любых графиках и бюджетах.",
      },
      {
        vi: "Gắn kết hiệu quả kinh tế của khách hàng với trách nhiệm giảm phát thải CO₂ và bảo vệ môi trường bền vững.",
        en: "Aligning client economics with measurable CO₂ reduction and responsible environmental stewardship.",
        zh: "将客户经济效益与可量化的碳减排目标、生态环境保护责任有机统一。",
        ru: "Сочетание экономической выгоды заказчика с измеримым снижением выбросов CO₂ и защитой окружающей среды.",
      },
    ],
    actions: [
      {
        vi: "100% kỹ thuật viên có Thẻ An toàn điện, thực thi JSA / PTW / LOTO và có quyền Dừng công việc (Stop Work Authority).",
        en: "100% certified electrical technicians enforcing JSA / PTW / LOTO with unconditional Stop Work Authority.",
        zh: "100%电气作业人员持有效电工安全证，严格落实JSA/PTW/LOTO制度并赋予全员无条件停工权。",
        ru: "100% персонала имеют допуски по электробезопасности, соблюдают JSA/PTW/LOTO и обладают правом остановки работ.",
      },
      {
        vi: "Tuân thủ kỷ luật kỹ thuật hiện trường: cấm rửa pin 10h–15h tránh sốc nhiệt, đào dò thủ công khu vực cáp ngầm DC/AC.",
        en: "Strict site discipline: zero PV washing during 10:00–15:00 thermal-shock hours and mandatory hand-trenching near underground cables.",
        zh: "严守现场工艺红线：严禁10:00–15:00高温时段清洗光伏组件防热震裂片；地下DC/AC电缆区域强制人工探挖。",
        ru: "Строгая дисциплина на площадке: запрет мойки панелей в 10:00–15:00 (защита от термошока) и ручная шурфовка у подземных кабелей.",
      },
    ],
    color: "#e31e24",
  },
];

export const DIFFERENTIATORS: { code: string; title: MultilingualText; desc: MultilingualText; badge: MultilingualText }[] = [
  {
    code: "01",
    title: {
      vi: "Đa lĩnh vực — Một điểm đến (One-Stop Industrial Partner)",
      en: "Multi-Discipline — One-Stop Industrial Partner",
      zh: "多专业融合 — 一站式工业综合服务商",
      ru: "Многопрофильность — единый промышленный партнёр",
    },
    desc: {
      vi: "Cung cấp trọn gói từ xây dựng, lắp đặt điện, sửa chữa cơ – điện, vệ sinh công nghiệp, cho thuê thiết bị đến vận tải và chuyển đổi số — giúp Chủ đầu tư tối ưu chi phí quản trị khi làm việc qua một đầu mối chịu trách nhiệm toàn diện.",
      en: "End-to-end execution across civil works, electrical installation, electromechanical repair, PV industrial cleaning, logistics, and digital monitoring through one accountable partner.",
      zh: "提供涵盖土建、电气安装、机电检修、光伏工业清洗、设备租赁、物流运输及数字化监控的一体化总包服务，大幅降低业主多头管理成本。",
      ru: "Полный цикл работ: строительство, электромонтаж, ремонт оборудования, промышленная очистка СЭС, логистика и цифровизация — через единый центр ответственности.",
    },
    badge: { vi: "42 Mã ngành hợp pháp", en: "42 Licensed Scopes", zh: "42项法定资质", ru: "42 вида деятельности" },
  },
  {
    code: "02",
    title: {
      vi: "Kinh nghiệm thực chiến Đa nguồn điện (NMĐMT · NMĐG · NMNĐ · NMTĐ)",
      en: "Hands-On Multi-Power Plant Expertise",
      zh: "多类型大型电站实战运维经验（光/风/火/水）",
      ru: "Практический опыт на станциях всех типов (СЭС · ВЭС · ТЭС · ГЭС)",
    },
    desc: {
      vi: "Đội ngũ kỹ sư trưởng thành từ môi trường vận hành và sửa chữa các nhà máy điện lớn (NMNĐ Vĩnh Tân 4, NMĐMT Sơn Mỹ 3.1, Cụm ĐMT Trà Co, Thiên Tân 1.4, Tổ hợp BIM), am hiểu sâu quy chuẩn điều độ A0/A2 và an toàn EVN.",
      en: "Engineering teams proven on live utility plants (Vinh Tan 4 Thermal, Son My 3.1 Solar, Tra Co Cluster, Thien Tan 1.4, BIM Complex), fluent in A0/A2 dispatch and EVN safety protocols.",
      zh: "核心工程师团队历经永新4号火电厂、山美3.1光伏电站、茶古电站群、天新1.4及BIM综合体实战锤炼，深谙越南A0/A2电力调度与EVN安全规范。",
      ru: "Команда инженеров с опытом работы на действующих ТЭС Виньтан-4, СЭС Шонми 3.1, кластере Чако, Тхиентан 1.4 и комплексе BIM, владеющая регламентами диспетчеризации A0/A2 и EVN.",
    },
    badge: { vi: "Chuẩn EVN · IEC", en: "EVN · IEC Compliant", zh: "EVN · IEC 双标合规", ru: "Стандарты EVN · IEC" },
  },
  {
    code: "03",
    title: {
      vi: "Tầm nhìn chiến lược hướng tới Điện Hạt Nhân tương lai",
      en: "Strategic Readiness for Future Nuclear Energy",
      zh: "前瞻布局越南未来核电工程服务体系",
      ru: "Стратегическая готовность к проектам атомной энергетики",
    },
    desc: {
      vi: "Đóng quân ngay tại trung tâm năng lượng Khánh Hòa – Ninh Thuận, KHOATOM chủ động chuẩn hóa hệ thống quản trị SOP, kỷ luật an toàn HSE cấp cao và phát triển đội ngũ kỹ sư sẵn sàng tham gia chuỗi dịch vụ kỹ thuật cho các dự án Điện hạt nhân quốc gia.",
      en: "Headquartered in Vietnam's Khanh Hoa–Ninh Thuan energy corridor, KHOATOM is systematically building ISO SOP governance, nuclear-grade HSE discipline, and engineering talent for future national nuclear power programs.",
      zh: "立足越南庆和—宁顺核心能源走廊，KHOATOM正前瞻性构建ISO标准SOP管理体系、核安全级HSE文化与高素质工程人才梯队，为参与国家核电配套工程做好准备。",
      ru: "Базируясь в энергетическом центре Кханьхоа – Ниньтхуан, KHOATOM системно выстраивает регламенты ISO SOP, культуру безопасности атомного уровня и кадровый резерв для участия в проектах АЭС во Вьетнаме.",
    },
    badge: { vi: "Định hướng KHOATOM", en: "Atomic Vision", zh: "核电前瞻战略", ru: "Атомная перспектива" },
  },
  {
    code: "04",
    title: {
      vi: "Chuyển đổi số, SCADA & AI vào dịch vụ kỹ thuật",
      en: "Digitalization, SCADA & AI in Field Services",
      zh: "SCADA监控与AI人工智能赋能工程运维",
      ru: "Цифровизация, SCADA и ИИ в инженерных услугах",
    },
    desc: {
      vi: "Tích hợp hệ thống giám sát SCADA, AI Chatbot cảnh báo sự cố tức thời, nền tảng Lumentree.app, Drone quét nhiệt FLIR và thiết kế 3D SketchUp — nâng độ chính xác chẩn đoán và minh bạch dữ liệu vận hành 24/7.",
      en: "Combining SCADA telemetry, AI anomaly alert chatbots, Lumentree cloud monitoring, FLIR thermal drones, and 3D SketchUp engineering for 24/7 diagnostic accuracy and transparent reporting.",
      zh: "集成SCADA实时遥测、AI故障告警机器人、Lumentree云平台、FLIR红外无人机诊断与3D SketchUp工程仿真，实现7×24小时精准运维与透明数据报告。",
      ru: "Интеграция SCADA, ИИ-бота мгновенных оповещений, облачной платформы Lumentree, дронов с тепловизором FLIR и 3D SketchUp для круглосуточной диагностики.",
    },
    badge: { vi: "SCADA · AI · IoT", en: "SCADA · AI · IoT", zh: "SCADA · AI · 物联网", ru: "SCADA · ИИ · IoT" },
  },
];

export const ORBITAL_ECOSYSTEM: OrbitalRingItem[] = [
  {
    id: "utility-power",
    ringOrder: 1,
    code: "01",
    title: {
      vi: "Năng lượng Nền & Nhà máy Điện",
      en: "Utility Power Plants & O&M",
      zh: "大型公用电站与运维 (O&M)",
      ru: "Базовая энергетика и O&M электростанций",
    },
    subtitle: {
      vi: "NMĐMT · NMĐG · NMNĐ · NMTĐ",
      en: "Solar · Wind · Thermal · Hydro",
      zh: "光伏电站 · 风电场 · 火电 · 水电",
      ru: "СЭС · ВЭС · ТЭС · ГЭС",
    },
    description: {
      vi: "Quản lý vận hành 24/7, Tiểu tu – Trung tu – Đại tu thiết bị điện – cơ phụ trợ, thí nghiệm kiểm định công tơ đo đếm và bảo dưỡng trạm nâng áp 22/110/220 kV.",
      en: "24/7 plant operations, minor/major electromechanical overhauls, revenue meter calibration, and 22/110/220 kV substation BOP maintenance.",
      zh: "提供7×24小时电站值守运维、机电辅助设备小/中/大修、关口电能表校验及22/110/220 kV升压站全套BOP维护服务。",
      ru: "Круглосуточная эксплуатация 24/7, текущие и капитальные ремонты электромеханического оборудования, поверка счётчиков и ТО подстанций 22/110/220 кВ.",
    },
    capabilities: [
      {
        vi: "Vận hành O&M & báo cáo A0/A2 đạt AF ≥ 98,5%",
        en: "O&M operations & A0/A2 reporting achieving AF ≥ 98.5%",
        zh: "规范化O&M运维与A0/A2调度报送，保障可用率AF ≥ 98.5%",
        ru: "Эксплуатация O&M и отчётность A0/A2 с коэффициентом готовности AF ≥ 98,5%",
      },
      {
        vi: "Bảo trì tủ trung/hạ thế, bơm công nghiệp, máng cáp NMNĐ",
        en: "MV/LV switchgear, industrial pump & cable tray maintenance",
        zh: "中低压开关柜、工业水泵及火电厂电缆桥架系统检修维护",
        ru: "ТО распредустройств СН/НН, промышленных насосов и кабельных трасс ТЭС",
      },
      {
        vi: "VSCN tấm pin quy mô 50+ MWp & quét nhiệt FLIR Drone",
        en: "50+ MWp utility PV cleaning & FLIR drone thermography",
        zh: "50+ MWp级大型光伏场区工业清洗与FLIR无人机热成像巡检",
        ru: "Промышленная мойка ФЭМ масштабом 50+ МВтп и термография БПЛА FLIR",
      },
    ],
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
    accent: "#003da5",
    softBg: "#eff6ff",
  },
  {
    id: "rooftop-ev",
    ringOrder: 2,
    code: "02",
    title: {
      vi: "Điện Áp Mái, Lưu Trữ Hybrid & Trạm Sạc EV",
      en: "Rooftop Solar, Hybrid BESS & EV Charging",
      zh: "工商业屋顶光伏、混合储能与EV充电站",
      ru: "Кровельные СЭС, гибридные СНЭ и ЭЗС",
    },
    subtitle: {
      vi: "C&I · Hộ gia đình · Solar Carport",
      en: "C&I · Residential · Solar Carport",
      zh: "工商业 · 户用光储 · 光伏车棚充电站",
      ru: "C&I · Частный сектор · Солнечные навесы",
    },
    description: {
      vi: "Tổng thầu thiết kế 3D SketchUp & lắp đặt hệ On-Grid bám tải, Hybrid lưu trữ Lithium chống cúp điện (<10ms), Off-Grid độc lập và mái che Solar kết hợp trạm sạc nhanh VinFast.",
      en: "Turnkey 3D SketchUp design & EPC installation for Zero-Export On-Grid, <10ms UPS Hybrid Lithium systems, Off-Grid arrays, and VinFast EV Solar Carports.",
      zh: "提供3D SketchUp设计至交钥匙EPC安装：防逆流并网系统、<10ms无缝切换混合锂电光储、离网系统及VinFast光伏车棚快充站。",
      ru: "Проектирование 3D SketchUp и монтаж под ключ: сетевые СЭС Zero-Export, гибридные литиевые системы (переключение UPS < 10 мс), автономные СЭС и ЭЗС VinFast.",
    },
    capabilities: [
      {
        vi: "Thiết bị Tier 1 chính hãng CO/CQ (Huawei, Solis, Deye, Lumentree, LONGi, Canadian)",
        en: "Tier-1 OEM hardware with CO/CQ (Huawei, Solis, Deye, Lumentree, LONGi, Canadian)",
        zh: "一线品牌原厂设备含CO/CQ（华为、锦浪Solis、德业Deye、Lumentree、隆基、阿特斯）",
        ru: "Оборудование Tier-1 с CO/CQ (Huawei, Solis, Deye, Lumentree, LONGi, Canadian Solar)",
      },
      {
        vi: "Tối ưu công suất hoàn vốn 3–5 năm theo biểu giá EVN QĐ 2892",
        en: "Right-sized 3–5 year ROI engineered for EVN Decision 2892 tariffs",
        zh: "针对越南EVN 2892号电价机制精准配容，实现3–5年快速回收投资",
        ru: "Оптимальный подбор мощности с окупаемостью 3–5 лет по тарифам EVN (Решение 2892)",
      },
      {
        vi: "Chống ăn mòn muối biển vùng duyên hải (Nhôm Anod, Inox 304/316, IP65+)",
        en: "Coastal salt-mist protection (Anodized Aluminum, SS304/316, IP65+)",
        zh: "沿海高盐雾防腐标准：阳极氧化铝支架、304/316不锈钢紧固件、IP65+防护",
        ru: "Антикоррозионная защита для прибрежных зон (анодированный алюминий, сталь 304/316, IP65+)",
      },
    ],
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    accent: "#059669",
    softBg: "#ecfdf5",
  },
  {
    id: "infra-construction",
    ringOrder: 3,
    code: "03",
    title: {
      vi: "Xây Lắp, Cơ Điện MEP & Hạ Tầng Công Nghiệp",
      en: "Industrial Construction, MEP & Infrastructure",
      zh: "工业土建、机电MEP与基础设施改造",
      ru: "Промышленное строительство, MEP и инфраструктура",
    },
    subtitle: {
      vi: "Hoàn thiện công trình · Xử lý xói mòn · Nhà tiền chế",
      en: "Finishing · Erosion Control · Steel Structures",
      zh: "建筑精装完工 · 水土冲刷治理 · 钢结构厂房",
      ru: "Отделка объектов · Противоэрозионная защита · Металлоконструкции",
    },
    description: {
      vi: "Thi công xây dựng công trình điện, hoàn thiện nhà xưởng – nhà tiền chế, cải tạo hạ tầng tổ hợp sản xuất và xử lý chống xói mòn sạt lở bảo vệ móng trụ cọc nhà máy điện.",
      en: "Electrical civil construction, pre-engineered industrial buildings, facility upgrades, and slope/erosion protection for utility solar foundations.",
      zh: "承建电力土建工程、钢结构厂房完善、大型产业园区设施改造及光伏场区防冲刷护坡与桩基加固工程。",
      ru: "Строительство энергообъектов, быстровозводимых цехов, модернизация промышленной инфраструктуры и защита свайных оснований СЭС от эрозии.",
    },
    capabilities: [
      {
        vi: "Gia cố chân cọc PV, nạo vét mương, kè rọ đá (chuẩn bảo vệ cáp ngầm)",
        en: "PV pile reinforcement, drainage & gabion walls with underground cable safety",
        zh: "光伏桩基加固、排水沟清淤与石笼护坡（严格执行地下电缆人工探挖保护）",
        ru: "Укрепление свай ФЭМ, расчистка дренажа и габионы с защитой подземных кабелей",
      },
      {
        vi: "Thi công hạ tầng điện động lực 3 pha, chiếu sáng, tiếp địa chống sét",
        en: "3-phase industrial power distribution, lighting & lightning earthing",
        zh: "工业三相动力配电、厂区照明及防雷接地系统成套施工",
        ru: "Монтаж трёхфазных силовых сетей, промышленного освещения и молниезащиты",
      },
      {
        vi: "Hoàn thiện công trình & bảo trì hạ tầng tổ hợp công nghiệp – muối BIM",
        en: "Civil finishing & industrial complex infrastructure upgrades (BIM Salt Complex)",
        zh: "BIM盐业与新能源综合体基础设施修缮及建筑完工交付经验",
        ru: "Отделка и модернизация инфраструктуры промышленных комплексов (соляной комплекс BIM)",
      },
    ],
    imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
    accent: "#d97706",
    softBg: "#fffbeb",
  },
  {
    id: "digital-scada",
    ringOrder: 4,
    code: "04",
    title: {
      vi: "Số Hóa Vận Hành, SCADA & AI Chẩn Đoán",
      en: "Digital O&M, SCADA & AI Diagnostics",
      zh: "数字化运维、SCADA集控与AI智能诊断",
      ru: "Цифровая эксплуатация, SCADA и ИИ-диагностика",
    },
    subtitle: {
      vi: "IEC-104 · MQTT · AI Chatbot · Lumentree",
      en: "IEC-104 · MQTT · AI Chatbot · Lumentree",
      zh: "IEC-104 · MQTT · AI告警机器人 · 云监控",
      ru: "IEC-104 · MQTT · ИИ-бот · Lumentree",
    },
    description: {
      vi: "Thiết kế trung tâm giám sát tập trung OCC/SCADA, tích hợp AI Chatbot tự động phát hiện bất thường sản lượng và cảnh báo sự cố thời gian thực qua điện thoại/máy tính.",
      en: "Centralized OCC/SCADA integration with AI Chatbots for real-time yield anomaly detection, automated reporting, and instant fault alerts.",
      zh: "构建OCC/SCADA集中监控中心，融合AI机器人自动识别发电异常并向手机/电脑端实时推送跳闸与故障告警。",
      ru: "Создание центров мониторинга OCC/SCADA с ИИ-ботами для мгновенного выявления отклонений выработки и оповещения об авариях.",
    },
    capabilities: [
      {
        vi: "Tích hợp SCADA đa trạm chuẩn IEC 60870-5-104, Modbus TCP/RTU, MQTT",
        en: "Multi-site SCADA integration via IEC 60870-5-104, Modbus TCP/RTU & MQTT",
        zh: "多站点SCADA系统集成，支持IEC 60870-5-104、Modbus TCP/RTU与MQTT协议",
        ru: "Многостанционная интеграция SCADA по протоколам IEC 60870-5-104, Modbus TCP/RTU и MQTT",
      },
      {
        vi: "AI Chatbot tổng hợp báo cáo sản lượng & cảnh báo Trip/lỗi Inverter tức thì",
        en: "AI Chatbot automating daily yield reports and instant Inverter/breaker alerts",
        zh: "AI智能助手自动汇总日/月发电报表并即时推送逆变器报错与断路器跳闸告警",
        ru: "ИИ-бот для автоотчётов по выработке и мгновенных уведомлений об ошибках инверторов",
      },
      {
        vi: "Bàn giao giám sát đám mây Lumentree.app 24/7 cho chủ đầu tư áp mái",
        en: "Turnkey 24/7 Lumentree.app cloud monitoring handover for rooftop owners",
        zh: "为工商业及户用业主完整移交Lumentree.app 7×24小时实时云端监控账户",
        ru: "Передача заказчикам круглосуточного облачного мониторинга Lumentree.app 24/7",
      },
    ],
    imageUrl: "/images/sectors/sector-scada-om.jpg",
    accent: "#0284c7",
    softBg: "#f0f9ff",
  },
  {
    id: "future-nuclear",
    ringOrder: 5,
    code: "05",
    title: {
      vi: "Nguồn Lực Tương Lai & Sẵn Sàng Điện Hạt Nhân",
      en: "Future Talent & Nuclear Energy Readiness",
      zh: "未来工程人才梯队与核电服务储备",
      ru: "Кадры будущего и готовность к атомной энергетике",
    },
    subtitle: {
      vi: "Chuẩn hóa ISO SOP · Đào tạo kỹ sư · Chuỗi cung ứng",
      en: "ISO SOP Governance · Engineering Talent · Supply Chain",
      zh: "ISO SOP体系 · 工程师培养 · 属地化供应链",
      ru: "Стандарты ISO SOP · Подготовка инженеров · Локализация",
    },
    description: {
      vi: "Định hướng chiến lược dài hạn mang dấu ấn tên gọi KHOATOM: xây dựng nguồn nhân lực kỹ thuật cao, kỷ luật an toàn hạt nhân và hạ tầng quản trị sẵn sàng tham gia các dự án năng lượng trọng điểm quốc gia.",
      en: "Embodying the KHOATOM identity: cultivating specialized engineering talent, nuclear-grade safety culture, and ISO governance to participate in Vietnam's flagship future nuclear energy projects.",
      zh: "践行KHOATOM品牌长期愿景：系统培养高精尖工程人才、培育核安全级作业纪律并夯实ISO治理基础，积极融入越南国家重点核电与清洁能源产业链。",
      ru: "Воплощая стратегическую миссию имени KHOATOM: развитие высококвалифицированного инженерного корпуса, культуры безопасности атомного класса и системы ISO для участия в национальных проектах АЭС.",
    },
    capabilities: [
      {
        vi: "Hệ thống 21 Quy trình ISO SOP & Ma trận phân quyền (DOA) vận hành minh bạch",
        en: "21 ISO-aligned SOPs and transparent Delegation of Authority (DOA) governance",
        zh: "21项ISO标准SOP管理程序与权责矩阵(DOA)，实现全公司透明合规运营",
        ru: "21 регламент ISO SOP и прозрачная матрица полномочий (DOA) по всей компании",
      },
      {
        vi: "Đào tạo liên tục kỹ sư hệ thống điện, tự động hóa, thí nghiệm & HSE cấp cao",
        en: "Continuous upskilling in power systems, automation, testing, and advanced HSE",
        zh: "持续开展电力系统、自动化控制、电气试验及高阶HSE安全体系专业培训",
        ru: "Непрерывное повышение квалификации инженеров по энергосистемам, АСУ ТП, испытаниям и HSE",
      },
      {
        vi: "Năng lực cung ứng lao động kỹ thuật (7820/7830) & thiết bị chuyên dụng tại chỗ",
        en: "Licensed technical workforce supply (7820/7830) & local specialized equipment",
        zh: "具备合法技术人力派遣与管理资质(7820/7830)及属地化专业机具保障能力",
        ru: "Лицензированное предоставление технического персонала (7820/7830) и спецтехники на местах",
      },
    ],
    imageUrl: "/images/sectors/sector-nmnd-nmtd.jpg",
    accent: "#7c3aed",
    softBg: "#f5f3ff",
  },
];

export const BUSINESS_LINE_CLUSTERS: BusinessLineCluster[] = [
  {
    id: "power-construction",
    title: {
      vi: "Xây dựng Công trình Điện & Hoàn thiện Công trình",
      en: "Power Infrastructure & Civil Construction",
      zh: "电力工程建设与建筑完工服务",
      ru: "Строительство энергообъектов и отделочные работы",
    },
    codes: ["4221", "4321", "4330*", "4101", "4102", "4311", "4312", "4322", "4329", "4390"],
    summary: {
      vi: "Xây dựng công trình điện, lắp đặt hệ thống điện – cơ điện (MEP), hoàn thiện công trình xây dựng (ngành chính) và các hạng mục xây dựng chuyên dụng.",
      en: "Electrical power construction, MEP system installation, building completion & finishing (core license), and specialized civil works.",
      zh: "电力工程施工、电气与机电(MEP)系统安装、建筑工程完工（主营核心资质）及特种建筑施工。",
      ru: "Строительство электротехнических сооружений, электромонтаж MEP, завершение строительства (основной код) и спецработы.",
    },
    highlights: [
      {
        vi: "4330 — Hoàn thiện công trình xây dựng (Ngành chính)",
        en: "4330 — Building completion and finishing (Primary)",
        zh: "4330 — 建筑工程完工（法定主营行业）",
        ru: "4330 — Завершение строительных работ (Основной вид)",
      },
      {
        vi: "4221 & 4321 — Xây dựng công trình điện & Lắp đặt hệ thống điện",
        en: "4221 & 4321 — Electrical utility & system installation",
        zh: "4221 & 4321 — 电力设施建设与电气系统安装",
        ru: "4221 и 4321 — Строительство и монтаж электроустановок",
      },
    ],
  },
  {
    id: "repair-install",
    title: {
      vi: "Lắp đặt, Bảo dưỡng & Sửa chữa Thiết bị Công nghiệp",
      en: "Industrial Equipment Installation & Repair",
      zh: "工业设备安装、维保与检修",
      ru: "Монтаж, ТО и ремонт промышленного оборудования",
    },
    codes: ["3320", "3311", "3312", "3313", "3314", "3315", "3319", "9511", "9512"],
    summary: {
      vi: "Lắp đặt máy móc công nghiệp, sửa chữa thiết bị điện, thiết bị điện tử – quang học, máy móc cơ khí và thiết bị truyền thông SCADA.",
      en: "Industrial machinery installation, electrical & electronic/optical equipment repair, and industrial telemetry hardware maintenance.",
      zh: "工业机械设备安装，以及电气设备、电子光学仪器、机械装备和SCADA通信硬件维修保养。",
      ru: "Монтаж промышленных машин, ремонт электрооборудования, электронной/оптической аппаратуры и средств связи SCADA.",
    },
    highlights: [
      {
        vi: "3320 — Lắp đặt máy móc và thiết bị công nghiệp",
        en: "3320 — Installation of industrial machinery & equipment",
        zh: "3320 — 工业机械与成套设备安装",
        ru: "3320 — Монтаж промышленных машин и оборудования",
      },
      {
        vi: "3312 / 3313 / 3314 — Sửa chữa máy móc, thiết bị điện & điện tử",
        en: "3312 / 3313 / 3314 — Machinery, electronic & electrical repair",
        zh: "3312 / 3313 / 3314 — 机械、电子及电气设备维修",
        ru: "3312 / 3313 / 3314 — Ремонт машин, электроники и электротехники",
      },
    ],
  },
  {
    id: "cleaning-landscape",
    title: {
      vi: "Vệ sinh Công nghiệp Chuyên biệt & Bảo trì Hạ tầng",
      en: "Specialized Industrial Cleaning & Site Upkeep",
      zh: "特种工业清洗与场区景观维护",
      ru: "Специализированная промышленная очистка и благоустройство",
    },
    codes: ["8129", "8121", "8130"],
    summary: {
      vi: "Vệ sinh công nghiệp các công trình chuyên biệt (tấm pin nhà máy điện mặt trời, phòng Inverter, trạm điện) và duy trì cảnh quan nhà máy.",
      en: "Specialized industrial cleaning (utility PV solar panels, Inverter rooms, substations) and power plant vegetation management.",
      zh: "特种工业设施专业清洗（大型光伏组件、逆变器室、升压站）及电站场区植被清理与维护。",
      ru: "Промышленная очистка спецобъектов (солнечные панели СЭС, инверторные, подстанции) и уход за территорией станций.",
    },
    highlights: [
      {
        vi: "8129 — Vệ sinh công nghiệp và các công trình chuyên biệt",
        en: "8129 — Industrial and specialized facility cleaning",
        zh: "8129 — 工业及特种设施专业清洗服务",
        ru: "8129 — Промышленная очистка специализированных сооружений",
      },
      {
        vi: "8130 — Chăm sóc, phát quang & duy trì cảnh quan nhà máy",
        en: "8130 — Landscape & vegetation maintenance for energy sites",
        zh: "8130 — 电站场区除草、清障与景观维护",
        ru: "8130 — Расчистка растительности и содержание территории",
      },
    ],
  },
  {
    id: "tech-testing",
    title: {
      vi: "Kiểm tra Kỹ thuật, Thiết kế & Nghiên cứu Công nghệ (AI/IoT)",
      en: "Technical Testing, Design & R&D (AI/IoT)",
      zh: "技术检测、专业设计与科技研发 (AI/IoT)",
      ru: "Технический контроль, проектирование и НИОКР (ИИ/IoT)",
    },
    codes: ["7120", "7211", "7212", "7410", "7420"],
    summary: {
      vi: "Kiểm tra và phân tích kỹ thuật, thiết kế chuyên dụng, nghiên cứu phát triển công nghệ khoa học kỹ thuật (SCADA, AI, IoT) và nhiếp ảnh/Flycam hiện trường.",
      en: "Technical testing & analysis, specialized design, engineering R&D (SCADA, AI, IoT), and aerial/site photography.",
      zh: "工程技术检验分析、专业工程设计、自然科学与工程科技研发（SCADA/AI/IoT）及无人机航拍测绘。",
      ru: "Технические испытания и анализ, спецпроектирование, НИОКР в сфере технологий (SCADA, ИИ, IoT) и аэросъёмка.",
    },
    highlights: [
      {
        vi: "7120 — Kiểm tra và phân tích kỹ thuật (Quét nhiệt, đo kiểm)",
        en: "7120 — Technical testing and analysis",
        zh: "7120 — 技术检测与诊断分析（热成像、电气测试）",
        ru: "7120 — Технические испытания и диагностический анализ",
      },
      {
        vi: "7212 & 7410 — R&D công nghệ kỹ thuật & Thiết kế chuyên dụng",
        en: "7212 & 7410 — Engineering R&D & specialized design",
        zh: "7212 & 7410 — 工程技术研发与专业化设计",
        ru: "7212 и 7410 — Инженерные НИОКР и специализированный дизайн",
      },
    ],
  },
  {
    id: "trading-supply",
    title: {
      vi: "Thương mại Thiết bị Điện, Máy móc & Phần mềm",
      en: "Electrical Equipment, Machinery & Software Supply",
      zh: "电力设备、机械装备与工业软件贸易",
      ru: "Поставка электрооборудования, машин и ПО",
    },
    codes: ["4651", "4652", "4659", "4649", "4759", "4784"],
    summary: {
      vi: "Cung cấp chính hãng tấm pin PV, biến tần Inverter, pin lưu trữ Lithium, tủ điện, linh kiện điện tử – viễn thông và phần mềm điều khiển.",
      en: "Authorized wholesale & supply of PV modules, Inverters, Lithium ESS, switchgear, electronic components, and industrial software.",
      zh: "原厂直供光伏组件、并网/储能逆变器、锂电储能柜、开关配电柜、电子通信元器件及工业控制软件。",
      ru: "Авторизованные поставки ФЭМ, инверторов, литиевых СНЭ, распредшкафов, электронных компонентов и ПО.",
    },
    highlights: [
      {
        vi: "4652 & 4659 — Bán buôn thiết bị điện tử, viễn thông & máy móc công nghiệp",
        en: "4652 & 4659 — Wholesale electronic, telecom & industrial machinery",
        zh: "4652 & 4659 — 电子通信设备与工业机械批发供应",
        ru: "4652 и 4659 — Оптовая торговля электроникой и промоборудованием",
      },
      {
        vi: "4651 — Bán buôn máy vi tính, thiết bị ngoại vi & phần mềm",
        en: "4651 — Wholesale computing hardware & software",
        zh: "4651 — 工业计算机、外设及软件系统供应",
        ru: "4651 — Поставка вычислительной техники и программного обеспечения",
      },
    ],
  },
  {
    id: "workforce-logistics",
    title: {
      vi: "Cung ứng Nhân lực Kỹ thuật, Cho thuê Thiết bị & Vận tải",
      en: "Technical Workforce, Equipment Rental & Logistics",
      zh: "技术人力派遣、机械设备租赁与物流运输",
      ru: "Технический персонал, аренда техники и логистика",
    },
    codes: ["7820", "7830", "7730", "4931", "4932", "4933"],
    summary: {
      vi: "Cung ứng và quản lý nguồn lao động kỹ thuật cho các dự án lớn, cho thuê máy móc thiết bị xây dựng – công nghiệp và vận tải hàng hóa đường bộ.",
      en: "Technical manpower supply & management for major projects, construction/industrial equipment leasing, and road freight logistics.",
      zh: "为大型项目提供专业技术人力派遣与现场管理、工程与工业机具租赁及公路货物运输配套服务。",
      ru: "Предоставление и управление техническим персоналом для крупных проектов, аренда спецтехники и грузоперевозки.",
    },
    highlights: [
      {
        vi: "7820 & 7830 — Cung ứng & quản lý nguồn lao động kỹ thuật",
        en: "7820 & 7830 — Technical labor supply & management",
        zh: "7820 & 7830 — 专业技术劳动力供应与管理",
        ru: "7820 и 7830 — Предоставление и управление техническими кадрами",
      },
      {
        vi: "7730 & 4933 — Cho thuê máy móc thiết bị & Vận tải hàng hóa",
        en: "7730 & 4933 — Equipment leasing & road cargo transport",
        zh: "7730 & 4933 — 工程机械设备租赁与公路货运",
        ru: "7730 и 4933 — Аренда оборудования и автомобильные перевозки",
      },
    ],
  },
];

export const DEPARTMENTS_ORG: DepartmentProfile[] = [
  {
    code: "P.PT-DA",
    name: {
      vi: "Phòng Phát triển – Dự án",
      en: "Project Development & Engineering Dept.",
      zh: "项目发展与工程技术部",
      ru: "Департамент развития и реализации проектов",
    },
    role: {
      vi: "Khảo sát, thiết kế 3D, chỉ huy thi công, quản lý an toàn HSE và vận hành O&M – SCADA 24/7.",
      en: "Site surveys, 3D design, site execution, HSE governance, and 24/7 O&M – SCADA operations.",
      zh: "负责现场踏勘、3D工程设计、现场施工指挥、HSE安全管控及7×24小时O&M与SCADA运维。",
      ru: "Обследование объектов, 3D-проектирование, руководство СМР, контроль HSE и эксплуатация O&M – SCADA 24/7.",
    },
    sopCount: { vi: "05 SOP", en: "05 SOPs", zh: "05套 SOP", ru: "05 регламентов" },
    sops: [
      {
        vi: "PTDA.01 — Tiếp nhận, Khảo sát & Thiết kế Kỹ thuật",
        en: "PTDA.01 — Intake, Site Survey & Engineering Design",
        zh: "PTDA.01 — 需求受理、现场踏勘与技术设计",
        ru: "PTDA.01 — Приём заявок, обследование и проектирование",
      },
      {
        vi: "PTDA.02 — Tổ chức Thi công Solar, Điện & Hạ tầng",
        en: "PTDA.02 — Solar, Electrical & Civil Site Execution",
        zh: "PTDA.02 — 光伏、电气与基础设施现场施工组织",
        ru: "PTDA.02 — Организация СМР: СЭС, электрика и инфраструктура",
      },
      {
        vi: "PTDA.03 — Kiểm soát An toàn Điện, LĐ & PCCC (HSE)",
        en: "PTDA.03 — Electrical, Occupational & Fire Safety (HSE)",
        zh: "PTDA.03 — 电气安全、职业健康与消防管控 (HSE)",
        ru: "PTDA.03 — Электробезопасность, охрана труда и ПБ (HSE)",
      },
      {
        vi: "PTDA.04 — Vận hành O&M & Giám sát SCADA 24/7",
        en: "PTDA.04 — Power Plant O&M & 24/7 SCADA Watch",
        zh: "PTDA.04 — 电站O&M运维与7×24小时SCADA值守",
        ru: "PTDA.04 — Эксплуатация O&M и круглосуточный SCADA-контроль",
      },
      {
        vi: "PTDA.05 — Nghiệm thu, Đóng điện, Bàn giao & Bảo hành",
        en: "PTDA.05 — Testing, Commissioning, Handover & Warranty",
        zh: "PTDA.05 — 竣工验收、并网送电、移交与质保",
        ru: "PTDA.05 — Испытания, ввод в эксплуатацию, сдача и гарантия",
      },
    ],
    linkedForms: "BM-04 · BM-05 · BM-06 · BM-07 · BM-12",
  },
  {
    code: "P.KH-VT",
    name: {
      vi: "Phòng Kế hoạch – Vật tư",
      en: "Planning, Bidding & Procurement Dept.",
      zh: "计划、招投标与物资采购部",
      ru: "Отдел планирования, тендеров и снабжения",
    },
    role: {
      vi: "Lập dự toán, hồ sơ dự thầu, kiểm soát hợp đồng, mua sắm thiết bị CO/CQ, quản lý kho S/N và quyết toán.",
      en: "Cost estimation, bidding dossiers, contract control, CO/CQ procurement, S/N inventory, and settlement.",
      zh: "负责预算报价、投标文件编制、合同风控、CO/CQ设备采购、序列号仓储管理及项目结算。",
      ru: "Сметы, тендерная документация, контроль договоров, закупки с CO/CQ, учёт S/N на складе и закрытие объёмов.",
    },
    sopCount: { vi: "05 SOP", en: "05 SOPs", zh: "05套 SOP", ru: "05 регламентов" },
    sops: [
      {
        vi: "KHVT.01 — Lập Dự toán, Báo giá, Hồ sơ Thầu & Hợp đồng",
        en: "KHVT.01 — Estimation, Bidding & Contract Review",
        zh: "KHVT.01 — 预算报价、标书编制与合同评审",
        ru: "KHVT.01 — Сметы, коммерческие предложения, тендеры и договоры",
      },
      {
        vi: "KHVT.02 — Mua sắm Vật tư Thiết bị & Đánh giá NCC",
        en: "KHVT.02 — Procurement & Vendor Qualification",
        zh: "KHVT.02 — 设备物资采购与供应商准入评估",
        ru: "KHVT.02 — Закупки оборудования и квалификация поставщиков",
      },
      {
        vi: "KHVT.03 — Quản lý Kho, Nhập–Xuất & Truy vết Serial (S/N)",
        en: "KHVT.03 — Warehouse Control & S/N Traceability",
        zh: "KHVT.03 — 仓储出入库管理与设备序列号(S/N)追溯",
        ru: "KHVT.03 — Складской учёт и прослеживаемость серийных номеров (S/N)",
      },
      {
        vi: "KHVT.04 — Tuyển chọn, Giao khoán & Kiểm soát Thầu phụ",
        en: "KHVT.04 — Subcontractor Selection & Control",
        zh: "KHVT.04 — 分包商遴选、分包发包与过程管控",
        ru: "KHVT.04 — Отбор и контроль субподрядных организаций",
      },
      {
        vi: "KHVT.05 — Kiểm soát Tiến độ, Phát sinh (VO) & Quyết toán",
        en: "KHVT.05 — Progress, Variation Orders & Settlement",
        zh: "KHVT.05 — 工期进度、工程变更(VO)与竣工结算管控",
        ru: "KHVT.05 — Контроль сроков, допработ (VO) и финальных расчётов",
      },
    ],
    linkedForms: "BM-01.XLS · BM-02 · BM-03 · BM-08.XLS · BM-13 · BM-14..19",
  },
  {
    code: "P.QL-HC",
    name: {
      vi: "Phòng Hành chính – Nhân sự",
      en: "Administration & HR Dept.",
      zh: "行政与人力资源部",
      ru: "Административно-кадровый отдел",
    },
    role: {
      vi: "Quản lý nhân sự kỹ thuật, chứng chỉ An toàn điện, thẻ ra vào nhà máy, BHLĐ, tài sản & lưu trữ hồ sơ.",
      en: "Technical workforce, electrical safety cards, plant access badges, PPE, fleet/tools, and document control.",
      zh: "负责技术人才管理、电工安全资质与电站出入证维护、劳保用品配发、车辆机具与档案治理。",
      ru: "Управление техническими кадрами, допуски по электробезопасности, пропуска на станции, СИЗ, автопарк и архив.",
    },
    sopCount: { vi: "05 SOP", en: "05 SOPs", zh: "05套 SOP", ru: "05 регламентов" },
    sops: [
      {
        vi: "QLHC.01 — Tuyển dụng, Thử việc & Đào tạo Hội nhập",
        en: "QLHC.01 — Recruitment, Probation & Onboarding",
        zh: "QLHC.01 — 招聘录用、试用考核与入职安全培训",
        ru: "QLHC.01 — Подбор персонала, испытательный срок и адаптация",
      },
      {
        vi: "QLHC.02 — Chấm công theo Mã Dự án, Lương khoán & BHXH",
        en: "QLHC.02 — Job-Code Timekeeping, Payroll & Insurance",
        zh: "QLHC.02 — 按项目编码考勤、绩效薪酬与社保管理",
        ru: "QLHC.02 — Табель по кодам проектов, оплата труда и соцстрах",
      },
      {
        vi: "QLHC.03 — Quản lý Chứng chỉ ATĐ, Thẻ Nhà máy & BHLĐ",
        en: "QLHC.03 — Safety Certifications, Plant Badges & PPE",
        zh: "QLHC.03 — 电工安全证、电站入场证与劳保用品管控",
        ru: "QLHC.03 — Удостоверения ЭБ, пропуска на объекты и СИЗ",
      },
      {
        vi: "QLHC.04 — Văn thư, Con dấu, Chữ ký số & Lưu trữ Drive",
        en: "QLHC.04 — Document Control, Seals & Digital Archive",
        zh: "QLHC.04 — 文书印章、数字签名与云端档案规范",
        ru: "QLHC.04 — Делопроизводство, печати, ЭЦП и цифровой архив",
      },
      {
        vi: "QLHC.05 — Quản lý Tài sản, Xe công ty & Thiết bị đo kiểm",
        en: "QLHC.05 — Asset, Vehicle & Test-Gear Management",
        zh: "QLHC.05 — 公司资产、工程车辆及检测仪器台账管理",
        ru: "QLHC.05 — Учёт активов, служебного транспорта и приборов",
      },
    ],
    linkedForms: "HĐLĐ · Sổ ATĐ/HSE · Sổ BHLĐ · Sổ CCDC",
  },
  {
    code: "P.TC-KT",
    name: {
      vi: "Phòng Tài chính – Kế toán",
      en: "Finance & Accounting Dept.",
      zh: "财务与会计部",
      ru: "Финансово-экономический отдел",
    },
    role: {
      vi: "Kiểm soát dòng tiền, xuất HĐĐT chuẩn NĐ 70/2025, thanh toán chuyển khoản Luật 48/2024 & báo cáo Lãi/Lỗ dự án.",
      en: "Cashflow governance, Decree 70/2025 e-invoicing, Law 48/2024 cashless compliance, and per-project P&L.",
      zh: "负责现金流管控、70/2025号法令电子发票开具、48/2024号税法非现金结算及单项目盈亏核算(P&L)。",
      ru: "Управление денежными потоками, ЭДО по Пост. 70/2025, безналичные расчёты по Закону 48/2024 и P&L по проектам.",
    },
    sopCount: { vi: "05 SOP", en: "05 SOPs", zh: "05套 SOP", ru: "05 регламентов" },
    sops: [
      {
        vi: "TCKT.01 — Tạm ứng, Hoàn ứng Công trường & Kiểm soát Chi",
        en: "TCKT.01 — Site Advances, Claims & Spend Control",
        zh: "TCKT.01 — 现场备用金借支、核销与费用合规审核",
        ru: "TCKT.01 — Авансирование объектов и контроль затрат",
      },
      {
        vi: "TCKT.02 — Xuất HĐĐT, Soát HĐ Đầu vào & Xử lý Sai sót",
        en: "TCKT.02 — E-Invoicing & Input Invoice Verification",
        zh: "TCKT.02 — 电子发票开具、进项风控与合规红冲/更正",
        ru: "TCKT.02 — Выпуск ЭСФ, проверка входящих счетов и корректировки",
      },
      {
        vi: "TCKT.03 — Thanh toán Không dùng Tiền mặt & Cashflow Tuần",
        en: "TCKT.03 — Cashless Payments & Weekly Cashflow",
        zh: "TCKT.03 — 非现金对公支付与周度现金流预测管控",
        ru: "TCKT.03 — Безналичные расчёты и еженедельный прогноз Cashflow",
      },
      {
        vi: "TCKT.04 — Quản lý Công nợ, Thu hồi Nợ & Thanh lý HĐ",
        en: "TCKT.04 — AR/AP Management & Contract Liquidation",
        zh: "TCKT.04 — 应收应付账款管理、催收与合同清算",
        ru: "TCKT.04 — Управление дебиторской задолженностью и закрытие договоров",
      },
      {
        vi: "TCKT.05 — Hạch toán Giá vốn, P&L từng Dự án & Kê khai Thuế",
        en: "TCKT.05 — Project Costing, P&L & Tax Filing",
        zh: "TCKT.05 — 项目成本归集、单项目损益表及税务申报",
        ru: "TCKT.05 — Учёт себестоимости, P&L проектов и налоговая отчётность",
      },
    ],
    linkedForms: "BM-09 · BM-10 · BM-11 · P&L Dự án",
  },
];

export const EQUIPMENT_GROUPS: EquipmentGroup[] = [
  {
    id: "diagnostic",
    category: {
      vi: "Thiết bị Chẩn đoán, Quét nhiệt & Đo kiểm Điện",
      en: "Electrical Diagnostics, Thermography & Testing",
      zh: "电气诊断、红外热成像与专业检测仪器",
      ru: "Электродиагностика, термография и измерительные приборы",
    },
    items: [
      {
        name: {
          vi: "Drone Flycam & Camera Nhiệt hồng ngoại FLIR",
          en: "Thermal Drone & Handheld FLIR Infrared Camera",
          zh: "无人机航测系统与FLIR红外热成像仪",
          ru: "БПЛА с тепловизором и ручная ИК-камера FLIR",
        },
        spec: {
          vi: "Phát hiện Hotspot ±2°C • Khảo sát 3D mái & Solar Farm",
          en: "±2°C Hotspot detection • Aerial 3D & Solar Farm scans",
          zh: "热斑识别精度±2°C • 屋顶与大型光伏场区3D航测巡检",
          ru: "Выявление хотспотов ±2°C • 3D-съёмка крыш и СЭС",
        },
        purpose: {
          vi: "Kiểm định tấm pin PV, đầu cốt tủ điện, máy biến áp",
          en: "PV hotspot audits, switchgear & transformer diagnostics",
          zh: "光伏组件热斑排查、开关柜接点及主变温升诊断",
          ru: "Аудит ФЭМ на перегрев, диагностика шкафов и трансформаторов",
        },
      },
      {
        name: {
          vi: "Máy đo Điện trở Cách điện (Megohmmeter) & Tiếp địa",
          en: "Insulation Resistance (Megohm) & Earth Testers",
          zh: "高压绝缘电阻测试仪（兆欧表）与接地电阻仪",
          ru: "Мегаомметры и измерители сопротивления заземления",
        },
        spec: {
          vi: "Dải đo 500V–5000V DC • Đo tiếp địa 3 cực < 4Ω",
          en: "500V–5000V DC range • 3-pole earth resistance < 4Ω",
          zh: "测试电压500V–5000V DC • 三极法接地电阻测试 < 4Ω",
          ru: "Диапазон 500–5000 В DC • 3-полюсный замер заземления < 4 Ом",
        },
        purpose: {
          vi: "Thí nghiệm cáp DC/AC, tủ điện và hệ thống nối đất an toàn",
          en: "DC/AC cable insulation and safety grounding verification",
          zh: "交直流电缆绝缘耐压测试与安全接地网验收",
          ru: "Испытания кабелей DC/AC, распредшкафов и контуров заземления",
        },
      },
      {
        name: {
          vi: "Ampe kìm True-RMS & Đồng hồ vạn năng Fluke",
          en: "Fluke True-RMS Clamp Meters & Multimeters",
          zh: "福禄克(Fluke)真有效值钳形表与工业万用表",
          ru: "Токовые клещи True-RMS и мультиметры Fluke",
        },
        spec: {
          vi: "CAT III 1000V / CAT IV 600V • Đo dòng DC/AC chính xác",
          en: "CAT III 1000V / CAT IV 600V • Precision DC/AC metering",
          zh: "CAT III 1000V / CAT IV 600V安全等级 • 高精度交直流测量",
          ru: "CAT III 1000 В / CAT IV 600 В • Точное измерение токов DC/AC",
        },
        purpose: {
          vi: "Đo kiểm chuỗi String PV, cân bằng tải 3 pha & hiệu chuẩn",
          en: "PV string testing, 3-phase load balancing & troubleshooting",
          zh: "光伏组串电气参数检测、三相负荷平衡与故障定位",
          ru: "Тестирование стрингов ФЭМ, балансировка 3-фазной нагрузки и поиск неисправностей",
        },
      },
    ],
  },
  {
    id: "execution",
    category: {
      vi: "Thiết bị Thi công Solar, VSCN Công nghiệp & An toàn HSE",
      en: "Solar EPC, Industrial PV Cleaning & HSE Safety Gear",
      zh: "光伏施工机具、工业清洗装备与HSE安全防护",
      ru: "Оборудование для СМР СЭС, промышленной мойки и СИЗ HSE",
    },
    items: [
      {
        name: {
          vi: "Hệ thống Chổi xoay mềm & Bơm áp lực kiểm soát VSCN",
          en: "Rotary Soft-Brush & Controlled-Pressure PV Washing Units",
          zh: "专业电动软毛滚刷与恒压洁净水光伏清洗系统",
          ru: "Роторные мягкие щётки и насосные станции контролируемого давления",
        },
        spec: {
          vi: "Chổi sợi nylon mềm không xước kính • Cấp nước sạch TDS thấp",
          en: "Scratch-free soft nylon brushes • Low-TDS clean water feed",
          zh: "防划伤柔韧尼龙刷毛 • 低TDS洁净水源保护组件镀膜",
          ru: "Мягкий нейлон без царапин стекла • Очищенная вода с низким TDS",
        },
        purpose: {
          vi: "Vệ sinh công nghiệp tấm pin PV quy mô nhà máy 50+ MWp",
          en: "Utility-scale 50+ MWp PV module cleaning without micro-cracks",
          zh: "适用于50+ MWp大型光伏电站高效清洗，杜绝隐裂与划痕",
          ru: "Промышленная очистка СЭС мощностью 50+ МВтп без микротрещин",
        },
      },
      {
        name: {
          vi: "Bộ dụng cụ Thi công Cơ điện & Kìm bấm cốt Thủy lực",
          en: "MEP Installation & Hydraulic Crimping Toolkits",
          zh: "成套机电安装工具与液压电缆压接设备",
          ru: "Комплекты для электромонтажа и гидравлические пресс-клещи",
        },
        spec: {
          vi: "Kìm bấm MC4 chuyên dụng, bấm cốt 16–300mm², cờ-lê lực",
          en: "Dedicated MC4 crimpers, 16–300mm² hydraulic lugs, torque wrenches",
          zh: "专用MC4压接钳、16–300mm²液压压线钳与定扭矩扳手",
          ru: "Кримперы MC4, гидравлический обжим 16–300 мм², динамометрические ключи",
        },
        purpose: {
          vi: "Đấu nối tủ điện AC/DC, trạm sạc EV và kết cấu khung nhôm",
          en: "AC/DC switchgear wiring, EV chargers & structural mounting",
          zh: "交直流配电柜接线、EV快充桩安装及光伏支架精准紧固",
          ru: "Монтаж шкафов AC/DC, зарядных станций ЭЗС и опорных конструкций",
        },
      },
      {
        name: {
          vi: "Trang bị An toàn Điện, Khóa LOTO & Làm việc trên cao",
          en: "Electrical PPE, LOTO Kits & Fall-Arrest Systems",
          zh: "高压绝缘防护装备、LOTO挂牌上锁套件及防坠落系统",
          ru: "Электрозащитные СИЗ, наборы LOTO и страховочные системы",
        },
        spec: {
          vi: "Găng/ủng cách điện, bộ khóa LOTO chuẩn EVN, dây đai toàn thân 2 móc",
          en: "Insulated gloves/boots, EVN-grade LOTO kits, dual-lanyard harnesses",
          zh: "绝缘手套/绝缘靴、EVN标准LOTO锁具组、双钩全身式安全带",
          ru: "Диэлектрические перчатки/боты, замки LOTO (EVN), пятиточечные привязи",
        },
        purpose: {
          vi: "Đảm bảo 0 sự cố HSE tại nhà máy điện và mái nhà công nghiệp",
          en: "Enforcing zero-incident HSE on power plants and industrial rooftops",
          zh: "保障大型发电厂及高空工商业屋顶作业全程零安全事故",
          ru: "Обеспечение нулевого травматизма на электростанциях и промышленных кровлях",
        },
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
      zh: "山美3.1光伏电站（50 MWp）工业组件清洗与O&M支持",
      ru: "Промышленная очистка ФЭМ и O&M СЭС Шонми 3.1",
    },
    clientSector: {
      vi: "Nhà máy Điện Mặt Trời (PESE)",
      en: "Utility Solar Power Plant (PESE)",
      zh: "大型公用光伏电站（PESE）",
      ru: "Промышленная солнечная электростанция (PESE)",
    },
    location: {
      vi: "Sơn Mỹ, Bình Thuận",
      en: "Son My, Binh Thuan",
      zh: "越南平顺省山美",
      ru: "Шонми, пров. Биньтхуан",
    },
    scale: { vi: "50 MWp", en: "50 MWp", zh: "50 MWp", ru: "50 МВтп" },
    year: "2025 – 2026",
    scope: {
      vi: "Vệ sinh công nghiệp tấm pin PV quy mô lớn theo quy chuẩn chống sốc nhiệt (cấm rửa 10h–15h), kiểm tra điểm nóng Hotspot và hỗ trợ bảo trì O&M.",
      en: "Utility-scale PV module cleaning under strict thermal-shock protocol (no washing 10:00–15:00), hotspot inspection, and O&M field support.",
      zh: "按严苛防热震规程（严禁10:00–15:00高温清洗）实施大规模光伏组件工业清洗、热斑排查及现场O&M运维保障。",
      ru: "Промышленная мойка модулей с соблюдением запрета на термошок (10:00–15:00), выявление хотспотов и техническая поддержка O&M.",
    },
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
  },
  {
    id: "tra-co-cluster",
    category: "power-plant",
    title: {
      vi: "Quản lý vận hành & SCADA Cụm ĐMT Trà Co (6 Trạm)",
      en: "O&M Management & SCADA Upgrade — Tra Co Solar Cluster (6 Plants)",
      zh: "茶古光伏电站群（6座电站）运维管理与SCADA集控升级",
      ru: "Управление O&M и модернизация SCADA кластера СЭС Чако (6 станций)",
    },
    clientSector: {
      vi: "Tăng Trưởng Xanh (OAC, Sunvital, Agrisol, Greentech, Biofer, Nitatech)",
      en: "Green Growth Cluster (6 Utility Sites)",
      zh: "绿色增长能源集群（6座光伏电站）",
      ru: "Кластер Green Growth (6 промышленных станций)",
    },
    location: {
      vi: "Bác Ái, Khánh Hòa",
      en: "Bac Ai, Khanh Hoa",
      zh: "越南庆和省博爱县",
      ru: "Бак Ай, пров. Кханьхоа",
    },
    scale: { vi: "6 Trạm · SCADA", en: "6 Plants · SCADA", zh: "6座电站 · SCADA", ru: "6 станций · SCADA" },
    year: "2025 – 2026",
    scope: {
      vi: "Vận hành O&M, bảo dưỡng thiết bị, tích hợp giám sát SCADA tập trung và cảnh báo bất thường sản lượng cho 6 trạm thuộc Cụm ĐMT Trà Co.",
      en: "End-to-end O&M, preventive maintenance, centralized SCADA monitoring, and real-time yield anomaly alerts across 6 solar stations.",
      zh: "为茶古电站群6座站点提供全流程O&M运维、预防性检修、SCADA集中监控集成及发电量异常实时预警。",
      ru: "Полный цикл O&M, профилактическое ТО, централизованная SCADA-телеметрия и оповещения об аномалиях выработки на 6 объектах.",
    },
    imageUrl: "/images/projects/solar-farm-myson.jpg",
  },
  {
    id: "vinh-tan-4",
    category: "power-plant",
    title: {
      vi: "Chung cư CC1 – Nhà máy Nhiệt điện Vĩnh Tân 4",
      en: "CC1 Residence & Auxiliaries — Vinh Tan 4 Thermal Power Plant",
      zh: "永新4号火电厂CC1公寓及辅助机电系统运维计量项目",
      ru: "Жилой комплекс CC1 и вспомогательные системы ТЭС Виньтан-4",
    },
    clientSector: {
      vi: "Nhà máy Nhiệt điện (Hệ sinh thái EVN)",
      en: "Thermal Power Plant (EVN Ecosystem)",
      zh: "大型火力发电厂（EVN电力生态体系）",
      ru: "Тепловая электростанция (экосистема EVN)",
    },
    location: {
      vi: "Phường Đông Hải, Khánh Hòa",
      en: "Dong Hai Ward, Khanh Hoa",
      zh: "越南庆和省东海坊",
      ru: "Квартал Донгхай, пров. Кханьхоа",
    },
    scale: { vi: "Đo đếm & O&M", en: "Metering & O&M", zh: "计量校验与运维", ru: "Учёт и O&M" },
    year: "2025 – 2026",
    scope: {
      vi: "Lắp đặt, kiểm định công tơ đo đếm điện năng, bảo trì hệ thống điện – cơ phụ trợ, tuân thủ chặt chẽ quy trình JSA/PTW/LOTO và an toàn HSE.",
      en: "Energy meter installation & calibration, electrical-mechanical auxiliary maintenance under strict JSA/PTW/LOTO and HSE standards.",
      zh: "执行电能计量表安装校验及机电辅助系统维护，全程严格遵循JSA/PTW/LOTO及大型火电厂HSE安全标准。",
      ru: "Монтаж и поверка приборов учёта электроэнергии, ТО вспомогательных электромеханических систем по регламентам JSA/PTW/LOTO.",
    },
    imageUrl: "/images/projects/vinh-tan-4.jpg",
  },
  {
    id: "bim-thien-tan",
    category: "infra",
    title: {
      vi: "Cải tạo Hạ tầng Tổ hợp Muối BIM – Quán Thẻ & Xử lý Xói mòn NMĐMT Thiên Tân 1.4",
      en: "BIM Quan The Salt Complex Infrastructure & Thien Tan 1.4 Solar Erosion Control",
      zh: "BIM关体盐业综合体设施改造与天新1.4光伏电站水土冲刷治理",
      ru: "Модернизация комплекса BIM Куантхе и противоэрозионная защита СЭС Тхиентан 1.4",
    },
    clientSector: {
      vi: "Tổ hợp Công nghiệp & Năng lượng (BIM / Thiên Tân)",
      en: "Industrial & Renewable Energy Complex (BIM / Thien Tan)",
      zh: "大型工业与新能源综合体（BIM / 天新）",
      ru: "Промышленно-энергетический комплекс (BIM / Тхиентан)",
    },
    location: {
      vi: "Quán Thẻ, Ninh Thuận / Khánh Hòa",
      en: "Quan The, Ninh Thuan / Khanh Hoa",
      zh: "越南宁顺 / 庆和 关体区",
      ru: "Куантхе, Ниньтхуан / Кханьхоа",
    },
    scale: { vi: "Hạ tầng & Gia cố", en: "Civil & Erosion", zh: "基础设施与护坡", ru: "Инфраструктура" },
    year: "2025 – 2026",
    scope: {
      vi: "Thi công cải tạo hạ tầng kỹ thuật công nghiệp, đắp gia cố chân cọc pin chống xói mòn, nạo vét mương thoát nước kết hợp đào dò thủ công bảo vệ cáp ngầm DC/AC.",
      en: "Industrial civil upgrades, PV foundation erosion reinforcement, drainage restoration, and manual hand-trenching protecting underground DC/AC cables.",
      zh: "实施工业基础设施改造、光伏桩基防冲刷加固、排水沟清淤，并对地下DC/AC电缆区域严格采用人工探挖保护。",
      ru: "Модернизация промышленной инфраструктуры, укрепление свай от размыва, расчистка дренажа с ручной шурфовкой в зоне кабелей DC/AC.",
    },
    imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
  },
  {
    id: "vinfast-bao-an",
    category: "rooftop-ev",
    title: {
      vi: "Hạ tầng Nguồn 3 pha, Mái che Solar Carport & Trạm sạc nhanh VinFast",
      en: "3-Phase Power Infrastructure, Solar Carport & VinFast Fast-Charging Station",
      zh: "保安三相电力基础设施、光伏车棚与VinFast电动汽车快充站",
      ru: "Трёхфазное электроснабжение, солнечный навес и ЭЗС VinFast",
    },
    clientSector: {
      vi: "Hạ tầng Giao thông Xanh / EV Charging",
      en: "Green Mobility / EV Charging Infrastructure",
      zh: "绿色交通与新能源汽车充电设施",
      ru: "Зелёный транспорт / Зарядная инфраструктура ЭЗС",
    },
    location: {
      vi: "Bảo An, Khánh Hòa",
      en: "Bao An, Khanh Hoa",
      zh: "越南庆和省保安",
      ru: "Бао Ан, пров. Кханьхоа",
    },
    scale: { vi: "50 – 150 kWp", en: "50 – 150 kWp", zh: "50 – 150 kWp", ru: "50 – 150 кВтп" },
    year: "2025 – 2026",
    scope: {
      vi: "Thiết kế 3D SketchUp mái che Solar Carport, thi công nguồn 3 pha, hệ thống tiếp địa an toàn, lắp đặt trụ sạc nhanh VinFast và pin lưu trữ cắt đỉnh giờ cao điểm.",
      en: "3D SketchUp Solar Carport engineering, 3-phase power supply, safety grounding, VinFast DC fast chargers, and peak-shaving battery storage.",
      zh: "完成光伏车棚3D SketchUp设计、三相配电与安全接地施工、VinFast直流快充桩安装及储能削峰填谷配置。",
      ru: "3D-проектирование навеса Solar Carport, монтаж трёхфазного питания и заземления, установка быстрых ЭЗС VinFast и СНЭ.",
    },
    imageUrl: "/images/sketchup/sketchup-solar-canopy.png",
  },
  {
    id: "ci-rooftop-suite",
    category: "rooftop-ev",
    title: {
      vi: "Chuỗi Hệ thống ĐMT Áp mái C&I, Y tế, Khai khoáng & Hybrid Hộ gia đình",
      en: "C&I, Healthcare, Mining & Residential Hybrid Rooftop Solar Portfolio",
      zh: "工商业、医疗、矿山及户用光储一体化屋顶电站系列工程",
      ru: "Портфель кровельных СЭС для бизнеса, медицины, карьеров и частного сектора",
    },
    clientSector: {
      vi: "Bệnh viện Thái Hòa · Mỏ Đá Hòn Rồng · Tôm Nam Mỹ · Lưu trú & Gia đình",
      en: "Thai Hoa Hospital · Hon Rong Quarry · Nam My Aquaculture · Hospitality",
      zh: "太和医院 · 龙石采石场 · 南美水产养殖 · 酒店与家庭客户",
      ru: "Больница Тхайхоа · Карьер Хонронг · Аквакультура Намми · Отели",
    },
    location: {
      vi: "Khánh Hòa & Nam Trung Bộ",
      en: "Khanh Hoa & South Central Vietnam",
      zh: "越南庆和及南中部地区",
      ru: "Кханьхоа и Южно-Центральный Вьетнам",
    },
    scale: { vi: "6.6 – 100 kWp", en: "6.6 – 100 kWp", zh: "6.6 – 100 kWp", ru: "6,6 – 100 кВтп" },
    year: "2025 – 2026",
    scope: {
      vi: "Tổng thầu thiết kế & lắp đặt hệ 3 pha bám tải (50–100 kWp), bơm năng lượng mặt trời 24 kWp và hệ Hybrid lưu trữ Lithium giám sát thời gian thực Lumentree.app.",
      en: "Turnkey 3-phase Zero-Export C&I systems (50–100 kWp), 24 kWp solar pumping, and Hybrid Lithium systems monitored live on Lumentree.app.",
      zh: "交钥匙承建50–100 kWp三相防逆流工商业电站、24 kWp光伏提水系统及接入Lumentree.app实时监控的混合锂电光储系统。",
      ru: "Монтаж под ключ трёхфазных систем Zero-Export (50–100 кВтп), солнечных насосов 24 кВтп и гибридных литиевых СЭС с мониторингом Lumentree.app.",
    },
    imageUrl: "/images/projects/rooftop-commercial-done.jpg",
  },
];

export const HSE_COMMITMENTS: { code: string; title: MultilingualText; desc: MultilingualText }[] = [
  {
    code: "HSE-01",
    title: {
      vi: "JSA & Giấy phép Công tác (PTW)",
      en: "JSA & Permit-to-Work (PTW)",
      zh: "作业安全分析 (JSA) 与工作票制度 (PTW)",
      ru: "Анализ рисков (JSA) и наряд-допуск (PTW)",
    },
    desc: {
      vi: "100% ca thi công tại nhà máy điện và công trình công nghiệp đều lập Đánh giá rủi ro (JSA), họp an toàn đầu ca (Toolbox Talk) và chỉ khởi công khi có PTW hợp lệ.",
      en: "Every industrial shift begins with Job Safety Analysis (JSA), Toolbox Talks, and an approved Permit-to-Work (PTW).",
      zh: "电站及工业现场100%班次开工前必须完成JSA风险评估、班前安全交底(Toolbox Talk)并取得有效工作票(PTW)。",
      ru: "100% смен на энергообъектах начинаются с анализа рисков (JSA), инструктажа Toolbox Talk и оформления действующего наряда-допуска (PTW).",
    },
  },
  {
    code: "HSE-02",
    title: {
      vi: "Khóa An toàn LOTO & Thẻ An toàn Điện",
      en: "LOTO Isolation & Certified Electricians",
      zh: "上锁挂牌隔离 (LOTO) 与持证电气作业",
      ru: "Блокировка LOTO и допуски по электробезопасности",
    },
    desc: {
      vi: "Thực hiện nghiêm ngặt quy trình Cắt điện – Khóa thẻ (Lockout/Tagout) – Thử hết điện – Tiếp địa di động; nhân sự có Thẻ An toàn điện bậc 3/5–5/5 còn hiệu lực.",
      en: "Strict Lockout/Tagout isolation, voltage verification, portable earthing, and valid Grade 3/5–5/5 Electrical Safety Cards.",
      zh: "严格执行停电—上锁挂牌(LOTO)—验电—装设便携接地线流程，全员持有有效3/5至5/5级电气安全上岗证。",
      ru: "Строгая процедура отключения, блокировки LOTO, проверки отсутствия напряжения и переносного заземления; действующие допуски 3/5–5/5 группы.",
    },
  },
  {
    code: "HSE-03",
    title: {
      vi: "Quyền Dừng công việc (Stop Work Authority)",
      en: "Unconditional Stop Work Authority",
      zh: "全员无条件停工权 (Stop Work Authority)",
      ru: "Безусловное право остановки работ (SWA)",
    },
    desc: {
      vi: "Mọi kỹ sư và công nhân KHOATOM đều có quyền và nghĩa vụ dừng ngay công việc khi phát hiện điều kiện mất an toàn về điện, giông sét hoặc làm việc trên cao.",
      en: "Every technician is empowered and obligated to halt work immediately upon detecting electrical, lightning, or height hazards.",
      zh: "KHOATOM每位工程师及作业人员在发现电气隐患、雷暴天气或高处作业风险时，均有权且有义务立即中止作业。",
      ru: "Каждый инженер и монтажник обязан немедленно остановить работы при выявлении угрозы поражения током, грозы или рисков на высоте.",
    },
  },
  {
    code: "HSE-04",
    title: {
      vi: "Kỷ luật Kỹ thuật Hiện trường Năng lượng",
      en: "Energy Field Technical Discipline",
      zh: "能源现场专项工艺红线纪律",
      ru: "Технологическая дисциплина на энергообъектах",
    },
    desc: {
      vi: "Cấm rửa tấm pin khung giờ 10h00–15h00 chống sốc nhiệt gây nứt kính; bắt buộc đào dò thủ công khi xử lý hạ tầng gần tuyến cáp ngầm DC/AC.",
      en: "Zero PV washing during 10:00–15:00 thermal shock hours; mandatory hand-trenching near underground DC/AC cable routes.",
      zh: "严禁10:00–15:00强日照时段清洗光伏板以防热震爆裂；在地下DC/AC电缆廊道施工强制执行人工探挖。",
      ru: "Запрет мойки панелей в 10:00–15:00 для исключения термошока; обязательная ручная шурфовка вблизи подземных кабелей DC/AC.",
    },
  },
];

/** Toàn bộ nhãn giao diện (UI Chrome) cho 4 ngôn ngữ Việt – Anh – Trung – Nga */
export const PROFILE_UI = {
  editionBadge: {
    vi: "HỒ SƠ NĂNG LỰC DOANH NGHIỆP • ẤN BẢN 2026",
    en: "CORPORATE CAPABILITY PROFILE • 2026 EDITION",
    zh: "企业资质与能力介绍 • 2026版",
    ru: "ПРОФИЛЬ КОМПАНИИ И КОМПЕТЕНЦИИ • ИЗДАНИЕ 2026",
  },
  selectLangAria: {
    vi: "Chọn ngôn ngữ Hồ sơ năng lực (Việt, Anh, Trung, Nga)",
    en: "Select Company Profile language (Vietnamese, English, Chinese, Russian)",
    zh: "选择企业资质介绍语言（越南语、英语、中文、俄语）",
    ru: "Выберите язык профиля компании (вьетнамский, английский, китайский, русский)",
  },
  selectLangPrompt: {
    vi: "Ngôn ngữ HSNL:",
    en: "Language:",
    zh: "切换语言：",
    ru: "Язык:",
  },
  printBtn: {
    vi: "In / Xuất PDF A4 Dự thầu",
    en: "Print / Export A4 PDF",
    zh: "打印 / 导出 A4 投标 PDF",
    ru: "Печать / Экспорт PDF A4",
  },
  printBtnShort: {
    vi: "Xuất PDF A4",
    en: "Export PDF A4",
    zh: "导出 PDF A4",
    ru: "Экспорт PDF A4",
  },
  coverPill: {
    vi: "Đa dạng · Đa năng · Đáng tin cậy • Chuẩn Mạng Đấu Thầu Quốc Gia",
    en: "Diverse · Versatile · Reliable • National e-GP Registered Contractor",
    zh: "多元 · 全能 · 可靠 • 越南国家电子招投标系统 (e-GP) 认证承包商",
    ru: "Многопрофильность · Гибкость · Надёжность • Реестр e-GP Вьетнама",
  },
  coverHeadingPrefix: {
    vi: "ĐỐI TÁC CÔNG NGHIỆP &",
    en: "COMPREHENSIVE INDUSTRIAL &",
    zh: "全方位工业与",
    ru: "КОМПЛЕКСНЫЙ ПРОМЫШЛЕННЫЙ И",
  },
  coverHeadingAccent: {
    vi: "NĂNG LƯỢNG TOÀN DIỆN",
    en: "ENERGY ENGINEERING PARTNER",
    zh: "综合能源工程合作伙伴",
    ru: "ЭНЕРГЕТИЧЕСКИЙ ПАРТНЁР",
  },
  coverDesc: {
    vi: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ CÔNG NGHIỆP HÓA KHOATOM — Đơn vị cung cấp giải pháp trọn gói về Thi công lắp đặt, Quản lý vận hành O&M nhà máy điện (NMĐMT, NMĐG, NMNĐ, NMTĐ), Điện mặt trời áp mái Hybrid, SCADA – AI và Cải tạo hạ tầng công nghiệp tại Khánh Hòa, Nam Trung Bộ & toàn quốc.",
    en: "KHOATOM INDUSTRIALIZATION TRADING SERVICES CO., LTD — Delivering turnkey EPC construction, multi-source Power Plant O&M (Solar, Wind, Thermal, Hydro), Hybrid Rooftop Solar, SCADA & AI monitoring, and Industrial Infrastructure upgrades across Vietnam.",
    zh: "KHOATOM工业化商贸服务有限公司 — 专注为越南庆和省、南中部及全国提供一站式EPC工程总包、多类型大型电站运维（光伏、风电、火电、水电）、工商业混合光储、SCADA–AI智能监控及工业基础设施改造服务。",
    ru: "ООО «Торгово-сервисная компания индустриализации KHOATOM» — комплексный подрядчик по строительству и монтажу (EPC), эксплуатации O&M электростанций (СЭС, ВЭС, ТЭС, ГЭС), гибридным кровельным СЭС, системам SCADA/ИИ и промышленной инфраструктуре во Вьетнаме.",
  },
  coverCtaLegal: {
    vi: "Xem Hồ sơ Pháp lý & e-GP",
    en: "Legal & Bidding Credentials",
    zh: "查看法定资质与 e-GP 编码",
    ru: "Юридический профиль и e-GP",
  },
  coverCtaProjects: {
    vi: "Kinh nghiệm Hợp đồng tiêu biểu",
    en: "Verified Project Track Record",
    zh: "查看典型工程业绩",
    ru: "Реализованные контракты",
  },
  ch1Eyebrow: {
    vi: "CHƯƠNG 01 • TỔNG QUAN & PHÁP LÝ",
    en: "CHAPTER 01 • EXECUTIVE OVERVIEW & LEGAL",
    zh: "第一章 • 企业概况与投标法定资质",
    ru: "ГЛАВА 01 • ОБЗОР КОМПАНИИ И ПРАВОВОЙ СТАТУС",
  },
  ch1Title: {
    vi: "Thư ngỏ Giám đốc & Hồ sơ Pháp lý Dự thầu",
    en: "Director's Foreword & Bidding Legal Profile",
    zh: "总经理致辞与法定投标资质档案",
    ru: "Обращение директора и юридический профиль подрядчика",
  },
  ch1Badge: {
    vi: "Tư cách Nhà thầu hợp lệ trên Hệ thống e-GP Quốc gia",
    en: "Verified Contractor on Vietnam National e-GP",
    zh: "越南国家电子招投标系统 (e-GP) 认证合格承包商",
    ru: "Аккредитованный подрядчик в системе e-GP Вьетнама",
  },
  forewordEyebrow: {
    vi: "THƯ NGỎ / LỜI MỞ ĐẦU",
    en: "DIRECTOR'S FOREWORD",
    zh: "总经理致辞 / 卷首语",
    ru: "ОБРАЩЕНИЕ РУКОВОДСТВА",
  },
  forewordQuote: {
    vi: "“KHOATOM – Đối tác công nghiệp toàn diện, kiến tạo giải pháp kỹ thuật – xây dựng – công nghệ đáng tin cậy và bền vững.”",
    en: "“KHOATOM — Your all-in-one industrial partner delivering reliable, sustainable engineering, construction, and smart energy solutions.”",
    zh: "“KHOATOM — 您值得信赖的全方位工业合作伙伴，打造可靠、灵活且可持续的工程、建筑与智慧能源解决方案。”",
    ru: "«KHOATOM — ваш комплексный промышленный партнёр, создающий надёжные и устойчивые инженерные, строительные и энергетические решения».",
  },
  forewordP1: {
    vi: "Kính gửi Quý Chủ đầu tư, Quý Đối tác và Quý Khách hàng,",
    en: "Dear Valued Investors, Partners, and Clients,",
    zh: "尊敬的各位业主、合作伙伴及客户：",
    ru: "Уважаемые инвесторы, партнёры и заказчики!",
  },
  forewordP2: {
    vi: "Trong bối cảnh chuyển dịch năng lượng xanh và công nghiệp hóa hiện đại đang diễn ra mạnh mẽ tại Việt Nam, Công ty TNHH TMDV Công nghiệp hóa KHOATOM ra đời tại tâm điểm năng lượng Nam Trung Bộ với khát vọng trở thành nhà thầu kỹ thuật “Đa dạng – Đa năng – Đáng tin cậy”.",
    en: "Amid Vietnam's accelerating clean energy transition and industrial modernization, KHOATOM Industrialization Trading Services Co., Ltd was established in the heart of South Central Vietnam's energy hub with a clear purpose: to serve as a Diverse, Versatile, and Reliable technical contractor.",
    zh: "在越南绿色能源转型与现代化工业浪潮蓬勃发展的背景下，KHOATOM工业化商贸服务有限公司立足越南南中部能源核心区，致力于成为“多元、全能、可靠”的综合技术工程总包商。",
    ru: "В эпоху активного энергетического перехода и индустриализации Вьетнама компания KHOATOM создана в энергетическом центре Южно-Центрального региона с целью стать многопрофильным, гибким и надёжным техническим подрядчиком.",
  },
  forewordP3: {
    vi: "Kế thừa kinh nghiệm thực chiến từ các nhà máy điện quy mô công nghiệp (NMNĐ Vĩnh Tân 4, NMĐMT Sơn Mỹ 3.1, Cụm ĐMT Trà Co, Thiên Tân 1.4, Tổ hợp BIM) kết hợp với tư duy số hóa SCADA – AI và hệ thống quản trị chuẩn 21 Quy trình ISO SOP, chúng tôi cam kết đồng hành cùng Quý Đối tác bằng kỷ luật An toàn tuyệt đối, Chất lượng chuẩn mực và Tiến độ minh bạch.",
    en: "Backed by hands-on execution across utility power plants (Vinh Tan 4 Thermal, Son My 3.1 Solar, Tra Co Cluster, Thien Tan 1.4, BIM Complex), integrated SCADA–AI diagnostics, and 21 ISO-aligned SOPs, KHOATOM stands committed to Zero-Incident HSE, IEC/EVN Engineering Quality, and Transparent Delivery.",
    zh: "依托永新4号火电厂、山美3.1光伏电站、茶古电站群、天新1.4及BIM综合体等大型项目实战积淀，结合SCADA–AI数字化诊断与21套ISO标准化SOP管理体系，我们郑重承诺以“零事故安全、标杆级质量、透明化履约”与您携手共赢。",
    ru: "Опираясь на практический опыт работы на ТЭС Виньтан-4, СЭС Шонми 3.1, кластере Чако, Тхиентан 1.4 и комплексе BIM, а также на технологии SCADA/ИИ и систему 21 регламента ISO SOP, мы гарантируем абсолютную безопасность HSE, качество IEC/EVN и соблюдение сроков.",
  },
  forewordSignOff: {
    vi: "Trân trọng hợp tác,",
    en: "Respectfully yours,",
    zh: "谨祝商祺，期待合作！",
    ru: "С уважением и готовностью к сотрудничеству,",
  },
  directorName: {
    vi: "NGUYỄN LÊ PHƯƠNG",
    en: "NGUYEN LE PHUONG",
    zh: "阮黎芳 (NGUYEN LE PHUONG)",
    ru: "НГУЕН ЛЕ ФЫОНГ",
  },
  directorRole: {
    vi: "Giám đốc • Người đại diện theo pháp luật",
    en: "Director • Legal Representative",
    zh: "总经理 • 法定代表人",
    ru: "Директор • Законный представитель",
  },
  legalCardTitle: {
    vi: "Thông tin Pháp nhân & Tư cách Dự thầu",
    en: "Corporate Identity & Tender Eligibility",
    zh: "企业法人信息与投标资格审查表",
    ru: "Реквизиты и квалификация участника торгов",
  },
  legalActiveBadge: {
    vi: "Đang hoạt động • Minh bạch Thuế",
    en: "Active • Tax Compliant",
    zh: "正常存续 • 税务全合规",
    ru: "Действующее • Налоговый комплаенс",
  },
  codesHeading: {
    vi: "Phạm vi 42 Mã ngành nghề Đăng ký Hợp pháp phục vụ Đấu thầu",
    en: "42 Licensed Business Codes Supporting Multi-Discipline Tenders",
    zh: "服务多专业招投标的42项法定注册经营范围",
    ru: "42 зарегистрированных вида деятельности для комплексных тендеров",
  },
  codesSub: {
    vi: "Đã công khai đồng bộ trên Cổng thông tin Quốc gia về ĐKDN và Hệ thống Mạng Đấu thầu Quốc gia (vn4500670190).",
    en: "Synchronized on the National Business Registration Portal and Vietnam National e-Procurement System (vn4500670190).",
    zh: "已在越南国家企业注册信息门户与国家电子招投标系统 (vn4500670190) 同步公开认证。",
    ru: "Синхронизировано на Национальном портале регистрации бизнеса и в системе госзакупок e-GP (vn4500670190).",
  },
  primaryCodeBadge: {
    vi: "Ngành chính: 4330",
    en: "Primary Code: 4330",
    zh: "主营代码：4330",
    ru: "Основной код: 4330",
  },
  ch2Eyebrow: {
    vi: "CHƯƠNG 02 • BẢN SẮC VĂN HÓA & ĐỊNH VỊ",
    en: "CHAPTER 02 • CORPORATE CULTURE & EDGE",
    zh: "第二章 • 企业文化与核心竞争优势",
    ru: "ГЛАВА 02 • КОРПОРАТИВНАЯ КУЛЬТУРА И ПРЕИМУЩЕСТВА",
  },
  ch2Title: {
    vi: "Tầm nhìn, Sứ mệnh, 5 Giá trị Cốt lõi & 4 Lợi thế Cạnh tranh",
    en: "Vision, Mission, 5 Core Values & 4 Competitive Differentiators",
    zh: "企业愿景、使命、五大核心价值观与四大差异化优势",
    ru: "Видение, миссия, 5 ключевых ценностей и 4 конкурентных преимущества",
  },
  visionTag: { vi: "01. TẦM NHÌN", en: "01. VISION", zh: "01. 企业愿景", ru: "01. ВИДЕНИЕ" },
  visionBody: {
    vi: "Trở thành đơn vị hàng đầu tại Việt Nam trong lĩnh vực dịch vụ công nghiệp tổng hợp, tiên phong ứng dụng công nghệ mới và chuyển đổi số trong xây dựng, bảo trì – sửa chữa – vận hành hệ thống năng lượng, hướng tới phát triển bền vững và hội nhập quốc tế.",
    en: "To become a leading Vietnamese integrated industrial services company, pioneering digital transformation and advanced engineering in power construction, O&M, and repair toward sustainable international standards.",
    zh: "成为越南领先的综合工业服务标杆企业，在能源建设、检修与运维领域率先应用数字化与前沿科技，迈向可持续发展与国际接轨。",
    ru: "Стать ведущей во Вьетнаме компанией комплексных промышленных услуг, лидером цифровизации и передовой инженерии в строительстве, ремонте и эксплуатации энергосистем по международным стандартам.",
  },
  missionTag: { vi: "02. SỨ MỆNH", en: "02. MISSION", zh: "02. 企业使命", ru: "02. МИССИЯ" },
  missionBody: {
    vi: "Cung cấp giải pháp toàn diện trong thi công, sửa chữa, lắp đặt và vận hành hệ thống kỹ thuật – công nghiệp – công nghệ nhằm nâng cao hiệu quả hoạt động, độ bền tài sản và giá trị đầu tư cho khách hàng trên mọi lĩnh vực.",
    en: "Delivering comprehensive engineering, construction, repair, and O&M solutions across technical and energy systems to elevate asset uptime, reliability, and long-term investor value.",
    zh: "提供涵盖施工、检修、安装与运维的全方位工业与能源技术解决方案，全面提升客户资产寿命、运行可靠性与长期投资价值。",
    ru: "Предоставлять комплексные решения в строительстве, ремонте, монтаже и эксплуатации технических и энергетических систем для повышения их эффективности, ресурса и инвестиционной отдачи.",
  },
  brandTag: {
    vi: "03. ĐỊNH VỊ THƯƠNG HIỆU",
    en: "03. BRAND POSITIONING",
    zh: "03. 品牌定位",
    ru: "03. ПОЗИЦИОНИРОВАНИЕ",
  },
  brandBody: {
    vi: "Ba trụ cột nhận diện: Đa dạng – Đa năng – Đáng tin cậy. Khách hàng là trung tâm của sự phát triển, đội ngũ kỹ sư là tài sản cốt lõi, và an toàn HSE là nguyên tắc bất di bất dịch trong mọi dự án.",
    en: "Three brand pillars: Diverse – Versatile – Reliable. Client outcomes anchor our growth, engineers are our greatest asset, and HSE safety is our non-negotiable foundation.",
    zh: "三大品牌基因：多元 · 全能 · 可靠。以客户价值为发展核心，以工程人才为最宝贵财富，以HSE零事故为一切项目不可逾越的底线。",
    ru: "Три опоры бренда: Многопрофильность – Гибкость – Надёжность. Клиент — в центре развития, инженеры — главный актив, безопасность HSE — неизменный принцип каждого проекта.",
  },
  wheelTitle: {
    vi: "5 Giá trị Cốt lõi & Chuẩn mực Thực thi KHOATOM",
    en: "KHOATOM's 5 Core Values & Execution Standards",
    zh: "KHOATOM 五大核心价值观与现场行为准则",
    ru: "5 ключевых ценностей и стандарты исполнения KHOATOM",
  },
  wheelHint: {
    vi: "Nhấn vào từng cánh trên vòng tròn hoặc nút bên cạnh để xem Ý nghĩa và Chuẩn mực hành động.",
    en: "Click any sector on the wheel to explore its corporate meaning and field execution standards.",
    zh: "点击轮盘任意扇区或下方按钮，查看对应核心内涵与现场执行标准。",
    ru: "Нажмите на любой сектор колеса, чтобы изучить философию и стандарты реализации.",
  },
  wheelBadge: {
    vi: "Chuẩn Văn hóa Ngành Điện",
    en: "Power-Sector Culture Model",
    zh: "电力行业标杆文化模型",
    ru: "Культура энергетической отрасли",
  },
  wheelCenterSub: { vi: "5 GIÁ TRỊ", en: "5 VALUES", zh: "五大价值", ru: "5 ЦЕННОСТЕЙ" },
  valuePrefix: { vi: "GIÁ TRỊ", en: "CORE VALUE", zh: "核心价值", ru: "ЦЕННОСТЬ" },
  meaningLabel: { vi: "Ý nghĩa cốt lõi", en: "Core Philosophy", zh: "核心内涵", ru: "Ключевой смысл" },
  actionLabel: { vi: "Chuẩn mực thực thi", en: "Execution Standards", zh: "现场执行准则", ru: "Стандарты исполнения" },
  diffHeading: {
    vi: "4 Thế mạnh Khác biệt Tạo Nên Lợi thế Đấu thầu của KHOATOM",
    en: "4 Strategic Differentiators Behind KHOATOM's Bidding Advantage",
    zh: "铸就 KHOATOM 招投标核心竞争力的四大差异化优势",
    ru: "4 ключевых отличия, формирующих тендерное преимущество KHOATOM",
  },
  ch3Eyebrow: {
    vi: "CHƯƠNG 03 • CHUỖI GIÁ TRỊ CÔNG NGHỆ",
    en: "CHAPTER 03 • INTEGRATED TECHNOLOGY ECOSYSTEM",
    zh: "第三章 • 一体化能源与工业技术生态",
    ru: "ГЛАВА 03 • ТЕХНОЛОГИЧЕСКАЯ ЭКОСИСТЕМА",
  },
  ch3Title: {
    vi: "Hệ sinh thái 05 Vòng Năng lực Kỹ thuật – Năng lượng KHOATOM",
    en: "KHOATOM's 5-Ring Energy & Industrial Capability Ecosystem",
    zh: "KHOATOM 五环同心能源与工程技术能力体系",
    ru: "5-кольцевая экосистема энергетических компетенций KHOATOM",
  },
  ch3Desc: {
    vi: "Kiến trúc mở rộng đồng tâm từ Năng lượng nền (Nhà máy điện) → Năng lượng phân tán → Xây lắp hạ tầng → Số hóa SCADA/AI → Nguồn lực Điện Hạt Nhân tương lai.",
    en: "Concentric expansion from Utility Power Plants → Distributed Solar/EV → Industrial Construction → Digital SCADA/AI → Future Nuclear Energy Readiness.",
    zh: "同心拓展布局：大型公用电站 → 分布式光储与EV充电 → 工业建设 → SCADA/AI数字化 → 未来核电工程人才与体系储备。",
    ru: "Концентрическое развитие: Базовые электростанции → Распределённая энергетика и ЭЗС → Промстроительство → SCADA/ИИ → Готовность к атомной энергетике.",
  },
  ringPrefix: { vi: "VÒNG", en: "RING", zh: "生态环", ru: "КОЛЬЦО" },
  pillarPrefix: { vi: "TRỤ CỘT", en: "PILLAR", zh: "核心支柱", ru: "НАПРАВЛЕНИЕ" },
  ch4Eyebrow: {
    vi: "CHƯƠNG 04 • QUẢN TRỊ & NHÂN SỰ",
    en: "CHAPTER 04 • ORGANIZATION & ISO GOVERNANCE",
    zh: "第四章 • 组织架构与21项ISO标准治理体系",
    ru: "ГЛАВА 04 • ОРГСТРУКТУРА И СИСТЕМА 21 ISO SOP",
  },
  ch4Title: {
    vi: "Cơ cấu Tổ chức 04 Phòng ban & Hệ thống 21 Quy trình Chuẩn hóa",
    en: "4-Department Structure & 21 Standardized ISO SOP System",
    zh: "四大职能部门组织架构与21套ISO标准化作业程序(SOP)",
    ru: "Структура из 4 департаментов и система 21 регламента ISO SOP",
  },
  ch4Badge: {
    vi: "01 Quy chế Phân quyền (DOA) + 20 SOP + 21 Biểu mẫu",
    en: "01 DOA Charter + 20 SOPs + 21 Templates",
    zh: "1套权责章程(DOA) + 20项SOP + 21套标准表单",
    ru: "1 Положение DOA + 20 SOP + 21 типовая форма",
  },
  orgBoardLabel: {
    vi: "BAN GIÁM ĐỐC • QUY CHẾ PHÂN QUYỀN QC.KHOATOM.00",
    en: "EXECUTIVE BOARD • DOA CHARTER QC.KHOATOM.00",
    zh: "公司管理层 • 权责分配章程 QC.KHOATOM.00",
    ru: "РУКОВОДСТВО • РЕГЛАМЕНТ ПОЛНОМОЧИЙ QC.KHOATOM.00",
  },
  orgDirectorLine: {
    vi: "Giám đốc: Ông Nguyễn Lê Phương",
    en: "Director: Mr. Nguyen Le Phuong",
    zh: "总经理：阮黎芳先生 (Nguyen Le Phuong)",
    ru: "Директор: Г-н Нгуен Ле Фыонг",
  },
  orgBoardSub: {
    vi: "Kiểm soát chiến lược, an toàn HSE, tài chính & phê duyệt gói thầu",
    en: "Strategic oversight, HSE accountability, finance & tender approval",
    zh: "统筹战略决策、HSE安全总责、财务风控与重大标段审批",
    ru: "Стратегическое управление, ответственность HSE, финансы и утверждение тендеров",
  },
  gov1Title: {
    vi: "Quản trị theo Mã Dự án (Job Code)",
    en: "Job-Code Project Governance",
    zh: "全生命周期项目编码 (Job Code) 管控",
    ru: "Проектное управление по Job Code",
  },
  gov1Desc: {
    vi: "Mọi dự án được theo dõi xuyên suốt từ Báo giá → Xuất kho S/N → Nhật ký thi công → Nghiệm thu → HĐĐT.",
    en: "End-to-end traceability from Quotation → S/N Dispatch → Field Logs → Commissioning → E-Invoicing.",
    zh: "实现从报价 → 序列号出库 → 施工日志 → 竣工验收 → 电子发票全链路可审计追溯。",
    ru: "Сквозная прослеживаемость: Смета → Отгрузка S/N → Журнал работ → Приёмка → ЭСФ.",
  },
  gov2Title: {
    vi: "Chứng chỉ An toàn Điện & Nhà máy",
    en: "Electrical & Plant Safety Certified",
    zh: "全员持证电工安全与电站入场资质",
    ru: "Допуски по электробезопасности и на станции",
  },
  gov2Desc: {
    vi: "Đội ngũ kỹ sư điện, tự động hóa, xây dựng có Thẻ An toàn điện bậc 3/5–5/5 & đào tạo HSE nhà máy.",
    en: "Power, automation & civil engineers holding Grade 3/5–5/5 Electrical Safety Cards and plant HSE clearance.",
    zh: "电气、自动化及土建工程师全员持有3/5–5/5级电工安全证并通过大型电站HSE准入考核。",
    ru: "Инженеры-энергетики, автоматчики и строители с допусками 3/5–5/5 группы и аттестацией HSE.",
  },
  gov3Title: {
    vi: "Sẵn sàng Mở rộng Chi nhánh & Liên danh",
    en: "Branch & Consortium Ready",
    zh: "模块化体系支持快速扩编与联合体投标",
    ru: "Готовность к филиалам и консорциумам",
  },
  gov3Desc: {
    vi: "Mô hình 21 SOP cho phép nhân bản nhanh lực lượng khi tham gia các gói thầu tổng thầu EPC/O&M lớn.",
    en: "Modular 21-SOP framework enables rapid crew scaling and joint-venture execution for major tenders.",
    zh: "标准化21套SOP体系便于承接大型EPC/O&M总包标段时迅速复制项目部与扩充班组。",
    ru: "Модульная система 21 SOP позволяет оперативно масштабировать команды для крупных EPC/O&M тендеров.",
  },
  ch5Eyebrow: {
    vi: "CHƯƠNG 05 • THIẾT BỊ & AN TOÀN HSE",
    en: "CHAPTER 05 • EQUIPMENT & HSE STANDARDS",
    zh: "第五章 • 专业检测施工装备与HSE安全体系",
    ru: "ГЛАВА 05 • ОБОРУДОВАНИЕ И СТАНДАРТЫ HSE",
  },
  ch5Title: {
    vi: "Năng lực Trang thiết bị Chuyên dụng & Kỷ luật An toàn HSE",
    en: "Specialized Testing Fleet & Zero-Incident HSE Protocol",
    zh: "专业检测施工装备能力与零事故 HSE 安全纪律",
    ru: "Парк диагностического оборудования и протоколы HSE",
  },
  ch6Eyebrow: {
    vi: "CHƯƠNG 06 • NĂNG LỰC KINH NGHIỆM",
    en: "CHAPTER 06 • VERIFIED TRACK RECORD",
    zh: "第六章 • 典型合同业绩与工程实绩",
    ru: "ГЛАВА 06 • ПОДТВЕРЖДЁННЫЙ ОПЫТ И ПРОЕКТЫ",
  },
  ch6Title: {
    vi: "Các Dự án & Hợp đồng Thực tế Tiêu biểu của KHOATOM",
    en: "Flagship Executed Contracts & Industrial Track Record",
    zh: "KHOATOM 代表性已履约能源与工业合同项目",
    ru: "Ключевые реализованные контракты и опыт KHOATOM",
  },
  tableTitle: {
    vi: "Bảng Tóm tắt Danh mục Dự án & Năng lực Thực hiện (Mẫu đối chiếu HSMT)",
    en: "Summary Contract Experience Table (Tender Evaluation Reference)",
    zh: "典型工程合同业绩汇总表（招投标资格审查对照版）",
    ru: "Сводный реестр выполненных контрактов (для тендерной комиссии)",
  },
  tableVideoLink: {
    vi: "Xem thêm Video & 3D SketchUp thực tế",
    en: "View Site Videos & 3D SketchUp",
    zh: "查看现场实拍视频与3D建模案例",
    ru: "Смотреть видео с объектов и 3D SketchUp",
  },
  colNo: { vi: "STT", en: "No.", zh: "序号", ru: "№" },
  colProject: { vi: "Dự án / Hạng mục", en: "Project / Package", zh: "项目 / 标段名称", ru: "Проект / Пакет работ" },
  colClient: { vi: "Lĩnh vực / Chủ đầu tư", en: "Sector / Client", zh: "所属行业 / 业主方", ru: "Отрасль / Заказчик" },
  colScale: { vi: "Quy mô", en: "Scale", zh: "规模", ru: "Масштаб" },
  colLocation: { vi: "Địa điểm", en: "Location", zh: "项目地点", ru: "Регион" },
  backBadge: {
    vi: "SẴN SÀNG THAM GIA MỜI THẦU & HỢP TÁC CHIẾN LƯỢC",
    en: "READY FOR TENDERS & STRATEGIC PARTNERSHIPS",
    zh: "随时响应招投标邀约与战略合作伙伴对接",
    ru: "ГОТОВЫ К ТЕНДЕРАМ И СТРАТЕГИЧЕСКОМУ ПАРТНЁРСТВУ",
  },
  backDesc: {
    vi: "Kính mời Quý Chủ đầu tư, Tổng thầu EPC và Đối tác gửi Hồ sơ mời thầu (HSMT), yêu cầu khảo sát kỹ thuật hoặc đề nghị báo giá dự án. Đội ngũ kỹ sư KHOATOM phản hồi trong vòng 24 giờ.",
    en: "We welcome Tender Invitations (RFP/RFQ), site survey requests, and EPC/O&M subcontracting inquiries. KHOATOM's engineering team responds within 24 hours.",
    zh: "诚邀各位业主、EPC总包方及国际合作伙伴发送招标文件(RFP/RFQ)、现场踏勘或报价需求，KHOATOM工程团队将在24小时内高效响应。",
    ru: "Приглашаем заказчиков, EPC-подрядчиков и партнёров направлять тендерную документацию (RFP/RFQ) и запросы на обследование. Инженеры KHOATOM отвечают в течение 24 часов.",
  },
  backLegalLabel: {
    vi: "Pháp lý & Đấu thầu",
    en: "Legal & Procurement",
    zh: "法定与招投标信息",
    ru: "Реквизиты и закупки",
  },
  backHqLabel: {
    vi: "Trụ sở & Địa bàn",
    en: "Headquarters",
    zh: "总部地址",
    ru: "Штаб-квартира",
  },
  backHqValue: {
    vi: "Tân Sơn 1, P. Bảo An, Khánh Hòa",
    en: "Tan Son 1, Bao An Ward, Khanh Hoa, Vietnam",
    zh: "越南庆和省保安坊新山一",
    ru: "Тан Шон 1, Бао Ан, Кханьхоа, Вьетнам",
  },
  backDeskLabel: {
    vi: "ĐẦU MỐI TIẾP NHẬN HỒ SƠ MỜI THẦU",
    en: "DIRECT BIDDING DESK",
    zh: "招投标与合作对接窗口",
    ru: "ПРЯМОЙ КОНТАКТ ПО ТЕНДЕРАМ",
  },
  backEstimatorBtn: {
    vi: "Ước tính nhanh",
    en: "Quick Estimator",
    zh: "光伏快速测算",
    ru: "Калькулятор СЭС",
  },
  zaloLabel: {
    vi: "Zalo Kỹ thuật",
    en: "Technical Zalo",
    zh: "技术对接 Zalo",
    ru: "Технический Zalo",
  },
} as const;

export type ProfileUiStrings = {
  [K in keyof typeof PROFILE_UI]: MultilingualText;
};

export type CompanyProfileBundle = {
  id: "khoatom" | "tdc";
  shortBrand: string;
  legalIdLine: string;
  egpBadgeTitle: string;
  egpBadgeValue: string;
  bankShortLine: string;
  coverImage: string;
  coverImageAlt: string;
  hideConsortiumBar?: boolean;
  partnerSwitchHref: string;
  partnerSwitchLabel: MultilingualText;
  currentTabLabel: MultilingualText;
  heroMetrics: { value: string; unit?: string; label: MultilingualText; sub: MultilingualText }[];
  legalRows: { label: MultilingualText; value: MultilingualText; highlight?: boolean }[];
  businessClusters: BusinessLineCluster[];
  coreValues: CoreValueItem[];
  differentiators: { code: string; title: MultilingualText; desc: MultilingualText; badge: MultilingualText }[];
  orbitalRings: OrbitalRingItem[];
  departments: DepartmentProfile[];
  machineryGalleryTitle?: MultilingualText;
  machineryGallerySub?: MultilingualText;
  machineryGallery?: MachineryPhotoItem[];
  equipmentGroups: EquipmentGroup[];
  hseCommitments: { code: string; title: MultilingualText; desc: MultilingualText }[];
  trackRecords: ContractTrackRecord[];
  ui: ProfileUiStrings;
};

export const KHOATOM_PROFILE_BUNDLE: CompanyProfileBundle = {
  id: "khoatom",
  shortBrand: "KHOATOM",
  legalIdLine: "KHOATOM — MST: 4500670190 • e-GP: vn4500670190",
  egpBadgeTitle: "e-GP Verified",
  egpBadgeValue: "vn4500670190",
  bankShortLine: "Vietcombank: 7003248888",
  coverImage: "/images/backgrounds/bg-solar-substation.jpg",
  coverImageAlt: "Trạm biến áp nâng áp và nhà máy điện mặt trời đấu nối lưới cao thế do KHOATOM vận hành",
  partnerSwitchHref: "/ho-so-nang-luc-tdc",
  currentTabLabel: {
    vi: "HSNL KHOATOM",
    en: "KHOATOM Profile",
    zh: "KHOATOM 资质档案",
    ru: "Профиль KHOATOM",
  },
  partnerSwitchLabel: {
    vi: "Xem HSNL Thành viên TDC",
    en: "View Partner TDC Profile",
    zh: "查看成员企业 TDC 资质",
    ru: "Профиль партнёра TDC",
  },
  heroMetrics: HERO_METRICS,
  legalRows: LEGAL_PROFILE_ROWS,
  businessClusters: BUSINESS_LINE_CLUSTERS,
  coreValues: CORE_VALUES,
  differentiators: DIFFERENTIATORS,
  orbitalRings: ORBITAL_ECOSYSTEM,
  departments: DEPARTMENTS_ORG,
  equipmentGroups: EQUIPMENT_GROUPS,
  hseCommitments: HSE_COMMITMENTS,
  trackRecords: CONTRACT_TRACK_RECORDS,
  ui: PROFILE_UI,
};
