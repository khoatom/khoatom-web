"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  Flame,
  Layers,
  MapPin,
  Phone,
  Radar,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";

type TechModuleKey = "drone-thermal" | "iv-vscn" | "dvsc-wind" | "scada-110kv";

interface ThermalPinSample {
  id: string;
  label: string;
  severity: "critical" | "warning" | "watch";
  severityLabel: string;
  deltaTemp: string;
  zone: string;
  cause: string;
  action: string;
  x: number;
  y: number;
}

const THERMAL_SAMPLE_PINS: ThermalPinSample[] = [
  {
    id: "p2c6s1",
    label: "Pin p2c6s1",
    severity: "critical",
    severityLabel: "Hotspot Nghiêm trọng",
    deltaTemp: "+24.8°C",
    zone: "Phân khu P2 · Combiner C6 · String S1",
    cause: "Diode bypass quá nhiệt / Cell nứt vi mô gây phát nhiệt cục bộ trên 2 cell cạnh thanh cái.",
    action: "Cô lập string S1, đo I-V Curve & nội trở MC4, lập hồ sơ bảo hành tấm pin chính hãng hoặc thay thế.",
    x: 24,
    y: 34,
  },
  {
    id: "p2c5s29",
    label: "Pin p2c5s29",
    severity: "warning",
    severityLabel: "Bẩn cục bộ / Muối biển",
    deltaTemp: "+11.4°C",
    zone: "Phân khu P2 · Combiner C5 · String S29",
    cause: "Tích tụ bụi xi măng / phân chim vùng mép dưới kính AR làm giảm dòng hở và tăng nhiệt vùng rìa.",
    action: "Triển khai gói VSCN rửa pin nước khử khoáng + chổi mềm áp lực thấp cho toàn tuyến phân khu P2.",
    x: 52,
    y: 52,
  },
  {
    id: "p2c6s8",
    label: "Pin p2c6s8",
    severity: "watch",
    severityLabel: "Che bóng thực vật",
    deltaTemp: "+8.9°C",
    zone: "Phân khu P2 · Combiner C6 · String S8",
    cause: "Dây leo & cỏ cao mọc chạm mép dưới giàn pin làm che bóng dãy cell dưới cùng từ 14h–17h.",
    action: "Cắt phát quang hành lang tuyến cáp và dọn thảm cỏ chân cọc kết hợp phun bảo vệ kẽ rãnh thoát nước.",
    x: 74,
    y: 28,
  },
  {
    id: "p2c9s1",
    label: "Pin p2c9s1",
    severity: "critical",
    severityLabel: "Lệch áp / Lỗi đầu MC4",
    deltaTemp: "+19.6°C",
    zone: "Phân khu P2 · Combiner C9 · String S1",
    cause: "Đầu cos MC4 lỏng tiếp xúc gây tăng trở kháng vòng nối tiếp và sụt 18% sản lượng chuỗi.",
    action: "Bấm lại đầu MC4 chuẩn IP68 bằng kìm thủy lực chuyên dụng & siết lực khóa cáp chống nước.",
    x: 68,
    y: 72,
  },
];

const TECH_MODULES: {
  key: TechModuleKey;
  shortTitle: string;
  title: string;
  badge: string;
  subtitle: string;
  highlights: string[];
  deliverables: string[];
  equipment: string[];
}[] = [
  {
    key: "drone-thermal",
    shortTitle: "AI Drone ThermalScan",
    title: "Bay Flycam Nhiệt & Bản đồ Số hóa Lỗi Tấm Pin (ThermalScan MAP)",
    badge: "Tích hợp từ ThermalScan AI",
    subtitle:
      "Ứng dụng UAV gắn cảm biến kép RGB + Hồng ngoại (DJI Mavic 2 Enterprise Advanced / Matrice 30T / Mavic 3T) lập trình đường bay tự động, ghép bản đồ trực giao 2D/3D định danh tới từng tấm pin.",
    highlights: [
      "Tự động định vị GPS lỗi từng tấm pin theo mã chuỗi (VD: p2c6s1, p2c9s1)",
      "Phân loại chính xác bằng AI: Hotspot cell, hở Diode, bóng che cỏ/cây, vỡ kính",
      "Giảm 80% nhân công rà soát thủ công trên Solar Farm quy mô 10 – 250 MWp",
      "Xem tương tác Online & Offline trên Laptop/Mobile ngay tại hiện trường",
    ],
    deliverables: [
      "Bản đồ Orthomosaic RGB & Thermal chuẩn GeoTIFF",
      "Danh mục tọa độ GPS toàn bộ điểm nóng phân cấp A/B/C",
      "Báo cáo kỹ thuật PDF & Excel từng phân khu chuẩn Chủ đầu tư",
    ],
    equipment: ["DJI MV2EA / M3T", "Camera nhiệt FLIR", "Phần mềm AI ThermalScan MAP"],
  },
  {
    key: "iv-vscn",
    shortTitle: "Đo I-V Curve & VSCN",
    title: "Kiểm định Đường đặc tuyến I-V Curve, Soi FLIR & Vệ sinh Công nghiệp",
    badge: "Phục hồi 12–22% sản lượng",
    subtitle:
      "Kết hợp thiết bị đo đặc tuyến I-V 1500V DC cầm tay với đội ngũ VSCN chuyên nghiệp giúp chẩn đoán suy hao thực tế, vệ sinh an toàn không xước kính và phục hồi hiệu suất PR.",
    highlights: [
      "Đo đường đặc tuyến I-V & Voc/Isc xác định tấm pin suy giảm vượt cam kết NSX",
      "Soi nhiệt FLIR hộp nối Junction Box, đầu MC4 và tủ Combiner Box 1500V DC",
      "Vệ sinh tấm pin Solar Farm & Áp mái bằng chổi quay chuyên dụng, nước sạch đạt chuẩn",
      "Lập hồ sơ chứng cứ kỹ thuật (ảnh nhiệt + file I-V) hỗ trợ khiếu nại bảo hành NSX",
    ],
    deliverables: [
      "Biên bản đo kiểm thông số I-V Curve từng Inverter / String",
      "Bảng đánh giá trước – sau vệ sinh (tăng PR thực đo)",
      "Hồ sơ hình ảnh hiện trường gắn mã KHOATOM",
    ],
    equipment: ["Máy đo I-V 1500V", "Camera nhiệt FLIR", "Hệ bơm & chổi VSCN công nghiệp"],
  },
  {
    key: "dvsc-wind",
    shortTitle: "DVSC Điện gió & Hạ tầng",
    title: "Sửa chữa Cánh quạt Tua-bin Gió, Quan trắc Meteo & Xử lý Xói mòn",
    badge: "Cơ giới & Thiết bị chuyên sâu",
    subtitle:
      "KHOATOM và thành viên TDC trực tiếp huy động siêu cẩu, kỹ sư điện – tự động hóa và máy cơ giới xử lý các hạng mục DVSC đặc thù ngoài hiện trường.",
    highlights: [
      "Hỗ trợ cẩu lắp, bảo dưỡng cánh quạt, đốt tháp và cầu thang tua-bin điện gió",
      "Sửa chữa, hiệu chỉnh trạm quan trắc thời tiết (Datalogger, cảm biến gió, pyranometer)",
      "Tháo dỡ, thu hồi, đóng gói & di dời giàn pin mái siêu thị/nhà xưởng an toàn",
      "Gia cố kè đá hộc, mương thoát lũ, chống xói mòn chân trụ pin (CMX, BIM 2)",
    ],
    deliverables: [
      "Phương án thi công (Biện pháp ATLĐ & Nâng hạ chi tiết)",
      "Nhật ký truy xuất dữ liệu SCADA/Meteo liên tục 24/7",
      "Nghiệm thu hoàn công vật tư – kết cấu chuẩn chủ đầu tư",
    ],
    equipment: ["Siêu cẩu & Sàn thao tác", "Thiết bị đo gió/bức xạ", "Máy xúc, xe ben & đầm kè"],
  },
  {
    key: "scada-110kv",
    shortTitle: "Nhị thứ 110kV & SCADA",
    title: "Thí nghiệm Nhị thứ 110kV/220kV, Cải tạo PĐK & Trực SCADA 24/7",
    badge: "Chuẩn vận hành EVN",
    subtitle:
      "Đội ngũ kỹ sư điện cao áp nhiều năm kinh nghiệm tại các nhà máy BIM 2, Sơn Mỹ 3.1, Trà Co, Vĩnh Tân 4 đảm bảo độ tin cậy vận hành tối đa.",
    highlights: [
      "Cải tạo Phòng Điều Khiển (PĐK), sắp xếp tủ SCADA, màn hình giám sát tập trung",
      "Kiểm tra, thí nghiệm rơ-le bảo vệ, tủ nhị thứ, mạch nhị thứ & tiếp địa trạm 110/220kV",
      "Kéo cáp động lực trung/hạ thế, đo điện trở cách điện và đấu nối tủ phân phối MSB",
      "Trực ca SCADA từ xa 24/7, cảnh báo tức thì khi sụt dòng string hoặc lỗi lưới EVN",
    ],
    deliverables: [
      "Hồ sơ thí nghiệm chỉnh định rơ-le & biên bản cách điện",
      "Sơ đồ đơn tuyến As-built & bảng danh mục cảnh báo SCADA",
      "Báo cáo sản lượng, tỷ lệ sẵn sàng (Availability) hàng tháng",
    ],
    equipment: ["Hợp bộ thử rơ-le", "Máy đo cách điện 5kV & Tiếp địa", "Hệ thống SCADA Web/Mobile"],
  },
];

const SCALE_OPTIONS = [
  { id: "rooftop-small", label: "Áp mái < 100 kWp (Hộ gia đình / Homestay)", mw: 0.05 },
  { id: "rooftop-ci", label: "Thương mại 100 kWp – 1 MWp (Nhà xưởng / Resort)", mw: 0.5 },
  { id: "farm-mid", label: "Nhà máy NMĐMT 5 – 50 MWp", mw: 30 },
  { id: "farm-large", label: "Tổ hợp Solar / Điện gió 50 – 250 MW & Trạm 110kV", mw: 100 },
] as const;

const SERVICE_ADDONS = [
  { id: "drone", label: "Bay Drone AI Nhiệt (ThermalScan MAP)" },
  { id: "iv", label: "Đo đặc tuyến I-V Curve & Soi FLIR" },
  { id: "vscn", label: "VSCN Rửa pin công nghiệp chuyên dụng" },
  { id: "dvsc", label: "Sửa chữa sự cố / Cải tạo tủ PĐK & Hạ tầng" },
  { id: "om", label: "Gói O&M Giám sát SCADA 24/7 (02 năm+)" },
] as const;

export function TechnicalServicesHub() {
  const [activeTab, setActiveTab] = useState<TechModuleKey>("drone-thermal");
  const [selectedPinId, setSelectedPinId] = useState<string>(THERMAL_SAMPLE_PINS[0].id);
  const [viewMode, setViewMode] = useState<"thermal" | "rgb">("thermal");
  const [selectedScale, setSelectedScale] = useState<string>("rooftop-ci");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["drone", "vscn"]);

  const activeModule = useMemo(
    () => TECH_MODULES.find((m) => m.key === activeTab) || TECH_MODULES[0],
    [activeTab]
  );

  const selectedPin = useMemo(
    () => THERMAL_SAMPLE_PINS.find((p) => p.id === selectedPinId) || THERMAL_SAMPLE_PINS[0],
    [selectedPinId]
  );

  const estimatorOutput = useMemo(() => {
    const scale = SCALE_OPTIONS.find((s) => s.id === selectedScale) || SCALE_OPTIONS[1];
    const picked = SERVICE_ADDONS.filter((a) => selectedAddons.includes(a.id));
    const hasDrone = selectedAddons.includes("drone");
    const hasVscn = selectedAddons.includes("vscn");
    const hasIv = selectedAddons.includes("iv");
    const hasDvsc = selectedAddons.includes("dvsc");
    const hasOm = selectedAddons.includes("om");

    const baseDays =
      scale.id === "rooftop-small"
        ? 0.5
        : scale.id === "rooftop-ci"
        ? 2
        : scale.id === "farm-mid"
        ? 5
        : 10;
    const totalDays = Math.max(
      1,
      Math.ceil(baseDays * (0.45 + picked.length * 0.35))
    );
    const engineers =
      scale.id === "rooftop-small"
        ? "2 kỹ thuật viên KHOATOM"
        : scale.id === "rooftop-ci"
        ? "3 – 4 kỹ sư & đội VSCN"
        : scale.id === "farm-mid"
        ? "6 – 10 kỹ sư UAV, I-V & O&M"
        : "12+ kỹ sư cao áp, UAV & cơ giới TDC";

    const eqList: string[] = [];
    if (hasDrone) eqList.push("UAV DJI MV3T/M2EA + AI ThermalScan");
    if (hasIv) eqList.push("Máy đo I-V 1500V & Camera nhiệt FLIR");
    if (hasVscn) eqList.push("Chổi quay VSCN + Bơm khử khoáng");
    if (hasDvsc) eqList.push("Dụng cụ thi công, kìm ép thủy lực / cơ giới");
    if (hasOm) eqList.push("Cổng kết nối SCADA 24/7 & Nhật ký số");
    if (eqList.length === 0) eqList.push("Vui lòng chọn ít nhất 1 hạng mục dịch vụ bên trên");

    return { scale, picked, totalDays, engineers, eqList };
  }, [selectedScale, selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mt-10 space-y-6 rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-blue-50/40 p-4 shadow-xl sm:p-7">
      {/* Header Badge & Title */}
      <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-khoatom-blue/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-khoatom-blue">
            <Radar className="h-3.5 w-3.5" />
            Nền tảng Kỹ thuật Số &amp; Vận hành Chuyên sâu
          </span>
          <h3 className="mt-2 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
            Dịch vụ Kỹ thuật KHOATOM: AI Drone ThermalScan MAP · I-V Curve · O&amp;M 220kV
          </h3>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
            Kết hợp quy trình chuẩn hóa và công nghệ bản đồ nhiệt UAV tiên tiến từ{" "}
            <span className="font-bold text-khoatom-blue">ThermalScan MAP</span> giúp Chủ đầu tư phát
            hiện điểm nóng từng tấm pin, phục hồi sản lượng và nghiệm thu đúng chuẩn EVN.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://thermal-solar.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-khoatom-blue/25 bg-white px-3.5 py-2 text-xs font-bold text-khoatom-blue shadow-xs transition hover:border-khoatom-blue hover:bg-blue-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Mở Demo AI ThermalScan MAP
          </a>
          <Link
            href="/#quy-trinh"
            className="inline-flex items-center gap-1.5 rounded-xl bg-khoatom-blue px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy"
          >
            Xem Quy trình Bảo trì &amp; Pháp lý
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 4 Module Tabs */}
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {TECH_MODULES.map((mod) => {
          const active = mod.key === activeTab;
          return (
            <button
              key={mod.key}
              type="button"
              onClick={() => setActiveTab(mod.key)}
              className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                active
                  ? "border-khoatom-blue bg-khoatom-blue text-white shadow-md shadow-khoatom-blue/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-khoatom-blue/40 hover:bg-blue-50/50"
              }`}
            >
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  active ? "bg-white/20 text-white" : "bg-slate-100 text-khoatom-blue"
                }`}
              >
                {mod.badge}
              </span>
              <span className="mt-1.5 text-sm font-black leading-snug">{mod.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Active Module Details */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Specs, Highlights, Deliverables */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                BH Lắp đặt 02 năm · Xử lý sự cố theo yêu cầu
              </span>
            </div>
            <h4 className="mt-2.5 text-lg font-black text-slate-900">{activeModule.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{activeModule.subtitle}</p>

            <div className="mt-4 space-y-2">
              {activeModule.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Thiết bị triển khai
              </p>
              <ul className="mt-1.5 space-y-1 text-xs font-semibold text-slate-800">
                {activeModule.equipment.map((eq) => (
                  <li key={eq} className="flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-khoatom-blue" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-blue-50/70 p-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-khoatom-blue">
                Hồ sơ bàn giao
              </p>
              <ul className="mt-1.5 space-y-1 text-xs font-semibold text-slate-800">
                {activeModule.deliverables.map((del) => (
                  <li key={del} className="flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Interactive AI Drone Thermal Orthomosaic Fault Simulator */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4 text-white shadow-lg lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Mô phỏng Bản đồ Nhiệt UAV (ThermalScan MAP)
                </span>
              </div>
              <div className="inline-flex rounded-lg bg-slate-800 p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setViewMode("thermal")}
                  className={`rounded-md px-2.5 py-1 transition ${
                    viewMode === "thermal" ? "bg-amber-500 text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    Nhiệt FLIR
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("rgb")}
                  className={`rounded-md px-2.5 py-1 transition ${
                    viewMode === "rgb" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Layers className="h-3 w-3" />
                    2D RGB Flycam
                  </span>
                </button>
              </div>
            </div>

            {/* Orthomosaic Interactive Solar Grid */}
            <div
              className={`relative mt-3 h-48 w-full overflow-hidden rounded-xl border border-white/15 transition-colors duration-300 ${
                viewMode === "thermal"
                  ? "bg-gradient-to-br from-[#1d1145] via-[#4f1964] to-[#1a0f3b]"
                  : "bg-gradient-to-br from-slate-800 via-sky-950 to-slate-900"
              }`}
            >
              {/* Solar Table Rows Pattern */}
              <div className="absolute inset-4 grid grid-cols-6 gap-2 opacity-75">
                {Array.from({ length: 18 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`rounded-sm border ${
                      viewMode === "thermal"
                        ? "border-purple-400/30 bg-gradient-to-b from-indigo-900/70 to-fuchsia-950/60"
                        : "border-sky-400/30 bg-gradient-to-b from-sky-900/70 to-slate-900/80"
                    }`}
                  />
                ))}
              </div>

              {/* Flight Path Dashed Indicator */}
              <svg
                viewBox="0 0 100 60"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
              >
                <path
                  d="M 8 15 L 92 15 L 92 30 L 8 30 L 8 45 L 92 45"
                  fill="none"
                  stroke="#38bdf8"
                  strokeDasharray="2 2"
                  strokeWidth="0.6"
                />
              </svg>

              {/* Interactive Fault Pins */}
              {THERMAL_SAMPLE_PINS.map((pin) => {
                const isSelected = pin.id === selectedPin.id;
                const dotColor =
                  pin.severity === "critical"
                    ? "bg-red-500 ring-red-400/50"
                    : pin.severity === "warning"
                    ? "bg-amber-400 ring-amber-300/50"
                    : "bg-yellow-300 ring-yellow-200/50";
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedPinId(pin.id)}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform ${
                      isSelected ? "z-20 scale-125" : "z-10 hover:scale-110"
                    }`}
                    title={`${pin.label}: ${pin.severityLabel} (${pin.deltaTemp})`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full ring-4 ${dotColor} shadow-lg`}
                    >
                      <AlertTriangle className="h-3 w-3 text-slate-950" />
                    </span>
                    <span className="mt-1 block rounded bg-slate-950/85 px-1.5 py-0.5 text-[9px] font-bold text-white shadow">
                      {pin.id}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-2 left-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] font-semibold text-sky-300 backdrop-blur">
                Bấm từng mã lỗi (p2c6s1…) để xem chẩn đoán AI
              </div>
              <div className="absolute bottom-2 right-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] font-semibold text-white/80 backdrop-blur">
                KHOATOM · DJI M3T Thermal
              </div>
            </div>
          </div>

          {/* Selected Pin Diagnostic Box */}
          <div className="mt-3 rounded-xl border border-white/10 bg-slate-900/95 p-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-black text-white">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                {selectedPin.zone}
              </span>
              <span className="rounded-full bg-red-500/20 px-2.5 py-0.5 text-[11px] font-extrabold text-red-300">
                {selectedPin.severityLabel} · {selectedPin.deltaTemp}
              </span>
            </div>
            <p className="mt-2 leading-relaxed text-slate-300">
              <strong className="text-white">Nguyên nhân AI nhận diện:</strong> {selectedPin.cause}
            </p>
            <p className="mt-1 leading-relaxed text-emerald-300">
              <strong className="text-emerald-200">KHOATOM xử lý:</strong> {selectedPin.action}
            </p>
          </div>
        </div>
      </div>

      {/* Mini Estimator: Tự chọn quy mô & hạng mục kỹ thuật */}
      <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-khoatom-blue" />
            <h4 className="text-sm font-black text-slate-900 sm:text-base">
              Dự trù nhanh Phương án Kỹ thuật &amp; Bảo trì KHOATOM
            </h4>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Chọn quy mô công trình &amp; hạng mục cần triển khai
          </span>
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div>
              <label
                htmlFor="tech-scale-select"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                1. Quy mô công trình của bạn
              </label>
              <select
                id="tech-scale-select"
                value={selectedScale}
                onChange={(e) => setSelectedScale(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-khoatom-blue focus:outline-none sm:text-sm"
              >
                {SCALE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Hạng mục kỹ thuật cần KHOATOM thực hiện
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SERVICE_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                        checked
                          ? "border-khoatom-blue bg-blue-50 text-khoatom-blue"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Sparkles className={`h-3 w-3 ${checked ? "text-khoatom-blue" : "text-slate-400"}`} />
                      {addon.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-4 text-white lg:col-span-5">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-semibold text-slate-300">Thời gian dự kiến</span>
                <span className="inline-flex items-center gap-1 font-black text-amber-300">
                  <Activity className="h-3.5 w-3.5" />
                  {estimatorOutput.totalDays} ngày hiện trường
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-semibold text-slate-300">Nhân lực KHOATOM</span>
                <span className="font-bold text-white">{estimatorOutput.engineers}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-300">Thiết bị mang theo:</span>
                <ul className="mt-1 space-y-0.5 text-[11px] text-sky-200">
                  {estimatorOutput.eqList.map((eq) => (
                    <li key={eq} className="flex items-center gap-1">
                      <Zap className="h-3 w-3 shrink-0 text-amber-400" />
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://zalo.me/0856264686"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-black text-white transition hover:bg-emerald-400"
              >
                <Phone className="h-3.5 w-3.5" />
                Zalo Kỹ thuật: 0856 264 686 (A. Khoa)
              </a>
              <Link
                href="/#lien-he"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20"
              >
                Đội ngũ tư vấn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
