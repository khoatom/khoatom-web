"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  Flame,
  Globe,
  Images,
  Layers,
  MapPin,
  Phone,
  Radar,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from "lucide-react";

type TechModuleKey = "drone-thermal" | "iv-vscn" | "dvsc-wind" | "scada-110kv";

interface GalleryPhoto {
  url: string;
  caption: string;
  tag: string;
}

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

const REFERENCE_LINKS = {
  thermalSolar: "https://thermal-solar.lovable.app/",
  thermalLiveMap: "https://share.autotimelapse.com/z3QEl4WZ5asWMAXYAanyfJJwnR7j",
  previewApp2: "https://id-preview--24fb587b-26f8-4031-8912-dad35ff5aba9.lovable.app/",
};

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
  gallery: GalleryPhoto[];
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
    gallery: [
      {
        url: "/images/sectors/sector-cleaning-testing.jpg",
        caption: "Kỹ sư KHOATOM điều khiển UAV quét bản đồ nhiệt song song vệ sinh công nghiệp",
        tag: "UAV ThermalScan",
      },
      {
        url: "/images/maintenance/step-thermal-inspection.jpg",
        caption: "Soi camera hồng ngoại FLIR cầm tay kiểm chứng điểm nóng cell & hộp nối",
        tag: "FLIR Hotspot",
      },
      {
        url: "/images/projects/bim2-pano.jpg",
        caption: "Lập đường bay Flycam tự động độ phủ 75% cho Solar Farm hàng trăm MWp",
        tag: "Bay tự động MV3T",
      },
      {
        url: "/images/projects/adani-pano.jpg",
        caption: "Số hóa từng dãy chuỗi pin phục vụ xuất báo cáo GPS p2c6s1 – p2c9s1",
        tag: "Số hóa Orthomosaic",
      },
      {
        url: "/images/maintenance/step-handover-app.jpg",
        caption: "Bàn giao bản đồ nhiệt & thông số sản lượng trực tiếp trên ứng dụng di động",
        tag: "Báo cáo App Mobile",
      },
    ],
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
      "Hồ sơ hình ảnh hiện trường gắn logo KHOATOM",
    ],
    equipment: ["Máy đo I-V 1500V", "Camera nhiệt FLIR", "Hệ bơm & chổi VSCN công nghiệp"],
    gallery: [
      {
        url: "/images/projects/movenpick-vscn.jpg",
        caption: "Đội kỹ thuật KHOATOM kiểm tra, vệ sinh hệ thống tấm pin mái khu du lịch",
        tag: "VSCN Resort 5 sao",
      },
      {
        url: "/images/projects/hondo-vscn-1.jpg",
        caption: "Rửa trôi muối biển & bụi bám bằng chổi mềm khử khoáng phục hồi 18% công suất",
        tag: "Rửa pin Ven biển",
      },
      {
        url: "/images/sectors/sector-cleaning-testing.jpg",
        caption: "Kết hợp VSCN áp lực chuẩn và bay nhiệt kiểm tra hiệu suất sau vệ sinh",
        tag: "Đo PR Sau VSCN",
      },
      {
        url: "/images/maintenance/step-thermal-inspection.jpg",
        caption: "Đo dòng điện nhánh bằng ampe kìm & đối chiếu ảnh nhiệt tại mái",
        tag: "I-V & Soi FLIR",
      },
      {
        url: "/images/projects/sofar-sr-07.jpg",
        caption: "Kiểm tra, vệ sinh và đo cách điện tủ đấu nối AC/DC bảo vệ hệ thống",
        tag: "Nghiệm thu An toàn",
      },
    ],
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
    gallery: [
      {
        url: "/images/projects/dvsc-blade-repair.jpg",
        caption: "Huy động siêu cẩu sửa chữa, tháo lắp cánh quạt tua-bin gió an toàn tuyệt đối",
        tag: "DVSC Tua-bin Gió",
      },
      {
        url: "/images/projects/dvsc-weather-station.jpg",
        caption: "Kỹ sư KHOATOM kiểm tra, sửa chữa tủ thu thập dữ liệu quan trắc thời tiết",
        tag: "Trạm Meteo SCADA",
      },
      {
        url: "/images/projects/dvsc-supermarket-remove.jpg",
        caption: "Tháo dỡ, phân loại và thu hồi giàn tấm pin trên mái Siêu thị GO!",
        tag: "Tháo dỡ & Di dời",
      },
      {
        url: "/images/projects/dvsc-tower-repair.jpg",
        caption: "Bảo dưỡng chân trụ tháp điện gió và kiểm tra lực siết bu-lông kết cấu",
        tag: "Bảo dưỡng Tháp gió",
      },
      {
        url: "/images/tdc/tdc-cmx-xoi-mon.jpg",
        caption: "Gia cố rãnh thoát nước bằng đá hộc chống xói mòn chân trụ pin tại CMX",
        tag: "Xử lý Xói mòn",
      },
      {
        url: "/images/tdc/tdc-may-xuc-xe-ben.jpg",
        caption: "Cơ giới máy đào, xe ben của KHOATOM & TDC xử lý mặt bằng công trường",
        tag: "Hạ tầng Cơ giới",
      },
    ],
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
    gallery: [
      {
        url: "/images/sectors/sector-scada-om.jpg",
        caption: "Trung tâm giám sát SCADA KHOATOM trực 24/7 phân tích sản lượng & cảnh báo",
        tag: "SCADA 24/7",
      },
      {
        url: "/images/projects/bim2-caipdk.jpg",
        caption: "Cải tạo Phòng Điều Khiển (PĐK) & bố trí hệ thống màn hình giám sát BIM 2",
        tag: "Cải tạo PĐK",
      },
      {
        url: "/images/projects/bim2-tu-nhi-thu.jpg",
        caption: "Kỹ sư KHOATOM kiểm tra dãy tủ rơ-le bảo vệ nhị thứ trong nhà trạm 110kV",
        tag: "Tủ Nhị thứ 110kV",
      },
      {
        url: "/images/projects/bim2-survey-tba.jpg",
        caption: "Kiểm tra thiết bị sân phân phối cao áp, máy cắt và dao cách ly trạm biến áp",
        tag: "Sân trạm 110/220kV",
      },
      {
        url: "/images/projects/radisson-om.jpg",
        caption: "Kỹ sư KHOATOM kiểm tra tủ đóng cắt MSB và thông số vận hành phòng điện",
        tag: "O&M Phòng điện",
      },
      {
        url: "/images/maintenance/step-remote-intake.jpg",
        caption: "Tư vấn kỹ thuật từ xa và trích xuất nhật ký lỗi xử lý kịp thời cho chủ đầu tư",
        tag: "Hỗ trợ Từ xa",
      },
    ],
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
  const [droneRightTab, setDroneRightTab] = useState<"map" | "photos">("map");
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [isHoveringVisual, setIsHoveringVisual] = useState<boolean>(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    items: GalleryPhoto[];
    idx: number;
    serviceTitle: string;
  } | null>(null);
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

  const activeGallery = activeModule.gallery;
  const safeSlideIdx = activeGallery.length > 0 ? slideIdx % activeGallery.length : 0;
  const currentPhoto = activeGallery[safeSlideIdx] || activeGallery[0];

  // Auto-glide featured visual carousel every 3.5s
  useEffect(() => {
    if (isHoveringVisual || lightboxPhoto || activeGallery.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % activeGallery.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [activeGallery.length, isHoveringVisual, lightboxPhoto]);

  // Reset slide index gracefully when switching service tab
  const handleSelectTab = (key: TechModuleKey) => {
    setActiveTab(key);
    setSlideIdx(0);
  };

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxPhoto(null);
      } else if (e.key === "ArrowRight") {
        setLightboxPhoto((prev) =>
          prev ? { ...prev, idx: (prev.idx + 1) % prev.items.length } : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxPhoto((prev) =>
          prev ? { ...prev, idx: (prev.idx - 1 + prev.items.length) % prev.items.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxPhoto]);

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
    const totalDays = Math.max(1, Math.ceil(baseDays * (0.45 + picked.length * 0.35)));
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
      {/* Header Badge, Title & Direct Reference Links */}
      <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 lg:flex-row lg:items-end lg:justify-between">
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
            href={REFERENCE_LINKS.thermalSolar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-khoatom-blue/30 bg-white px-3.5 py-2 text-xs font-bold text-khoatom-blue shadow-xs transition hover:border-khoatom-blue hover:bg-blue-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Xem chi tiết AI ThermalScan MAP
          </a>
          <a
            href={REFERENCE_LINKS.previewApp2}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 shadow-xs transition hover:border-emerald-500 hover:bg-emerald-100"
          >
            <Globe className="h-3.5 w-3.5" />
            Cổng Kỹ thuật Chi tiết (Link 2)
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
              onClick={() => handleSelectTab(mod.key)}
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
              <span
                className={`mt-1 inline-flex items-center gap-1 text-[10px] font-semibold ${
                  active ? "text-sky-100" : "text-slate-500"
                }`}
              >
                <Images className="h-3 w-3" />
                {mod.gallery.length} ảnh thực tế lướt qua
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Module Details + Interactive Right Showcase */}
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
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                >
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

        {/* Right: Tailored Visual Card (Interactive Map / Gliding Photo Carousel per Service Type) */}
        <div
          className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4 text-white shadow-lg lg:col-span-6"
          onMouseEnter={() => setIsHoveringVisual(true)}
          onMouseLeave={() => setIsHoveringVisual(false)}
        >
          {activeTab === "drone-thermal" ? (
            <>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                      Bản đồ Nhiệt UAV &amp; Ảnh bay KHOATOM
                    </span>
                  </div>
                  <div className="inline-flex rounded-lg bg-slate-800 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setDroneRightTab("map")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        droneRightTab === "map"
                          ? "bg-amber-500 text-slate-950"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      Bản đồ Nhiệt AI
                    </button>
                    <button
                      type="button"
                      onClick={() => setDroneRightTab("photos")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        droneRightTab === "photos"
                          ? "bg-sky-500 text-slate-950"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      Ảnh lướt qua ({activeGallery.length})
                    </button>
                  </div>
                </div>

                {droneRightTab === "map" ? (
                  <>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex rounded-lg bg-slate-900 p-0.5 text-[11px] font-bold ring-1 ring-white/10">
                        <button
                          type="button"
                          onClick={() => setViewMode("thermal")}
                          className={`rounded-md px-2.5 py-1 transition ${
                            viewMode === "thermal"
                              ? "bg-amber-500 text-slate-950"
                              : "text-slate-300 hover:text-white"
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
                            viewMode === "rgb"
                              ? "bg-sky-500 text-slate-950"
                              : "text-slate-300 hover:text-white"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1">
                            <Layers className="h-3 w-3" />
                            2D RGB Flycam
                          </span>
                        </button>
                      </div>

                      <a
                        href={REFERENCE_LINKS.thermalLiveMap}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-200"
                      >
                        Mở bản đồ nhiệt 2D/3D thực tế
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    {/* Orthomosaic Interactive Solar Grid */}
                    <div
                      className={`relative mt-2.5 h-48 w-full overflow-hidden rounded-xl border border-white/15 transition-colors duration-300 ${
                        viewMode === "thermal"
                          ? "bg-gradient-to-br from-[#1d1145] via-[#4f1964] to-[#1a0f3b]"
                          : "bg-gradient-to-br from-slate-800 via-sky-950 to-slate-900"
                      }`}
                    >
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
                  </>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setLightboxPhoto({
                        items: activeGallery,
                        idx: safeSlideIdx,
                        serviceTitle: activeModule.shortTitle,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxPhoto({
                          items: activeGallery,
                          idx: safeSlideIdx,
                          serviceTitle: activeModule.shortTitle,
                        });
                      }
                    }}
                    className="group relative mt-3 aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black"
                  >
                    <Image
                      key={currentPhoto.url}
                      src={currentPhoto.url}
                      alt={currentPhoto.caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover animate-[pecc2-kenburns_8s_ease-in-out_infinite_alternate]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-amber-500/95 px-2.5 py-0.5 text-[10px] font-black text-slate-950">
                      {currentPhoto.tag}
                    </span>
                    <button
                      type="button"
                      aria-label="Ảnh trước"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSlideIdx((prev) => (prev - 1 + activeGallery.length) % activeGallery.length);
                      }}
                      className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/70 text-white transition hover:bg-slate-800"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Ảnh tiếp theo"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSlideIdx((prev) => (prev + 1) % activeGallery.length);
                      }}
                      className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/70 text-white transition hover:bg-slate-800"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white">
                      {currentPhoto.caption}
                    </div>
                  </div>
                )}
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
            </>
          ) : (
            /* Tailored Featured Gliding Photo Carousel for Tabs 2, 3, 4 */
            <div className="flex h-full flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Images className="h-4 w-4 text-sky-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-sky-300">
                    Hình ảnh Thực tế KHOATOM ({activeModule.shortTitle})
                  </span>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                  {safeSlideIdx + 1} / {activeGallery.length} · Lướt tự động
                </span>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  setLightboxPhoto({
                    items: activeGallery,
                    idx: safeSlideIdx,
                    serviceTitle: activeModule.shortTitle,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxPhoto({
                      items: activeGallery,
                      idx: safeSlideIdx,
                      serviceTitle: activeModule.shortTitle,
                    });
                  }
                }}
                className="group relative mt-3 aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black"
              >
                <Image
                  key={currentPhoto.url}
                  src={currentPhoto.url}
                  alt={currentPhoto.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover animate-[pecc2-kenburns_8s_ease-in-out_infinite_alternate]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-khoatom-blue/90 px-2.5 py-0.5 text-[10px] font-black text-white ring-1 ring-white/25">
                  {currentPhoto.tag}
                </span>
                <button
                  type="button"
                  aria-label="Ảnh trước"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx((prev) => (prev - 1 + activeGallery.length) % activeGallery.length);
                  }}
                  className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/20 transition hover:bg-slate-800"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Ảnh tiếp theo"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx((prev) => (prev + 1) % activeGallery.length);
                  }}
                  className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/20 transition hover:bg-slate-800"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <p className="text-xs font-semibold leading-snug text-white sm:text-[13px]">
                    {currentPhoto.caption}
                  </p>
                  <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                    Phóng to
                  </span>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="mt-3 flex items-center gap-1.5">
                {activeGallery.map((item, idx) => (
                  <button
                    key={`${activeModule.key}-bar-${idx}`}
                    type="button"
                    aria-label={`Xem ảnh ${idx + 1}: ${item.tag}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                      idx === safeSlideIdx
                        ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]"
                        : "bg-white/25 hover:bg-white/55"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Continuous Horizontal Gliding Gallery Strip ("Hiệu ứng lướt qua") per Service Type */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <p className="text-xs font-black uppercase tracking-wider text-slate-800">
              Thư viện Hình ảnh Thực tế — {activeModule.shortTitle} (Lướt liên tục · Bấm ảnh để phóng to)
            </p>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            Rê chuột vào ảnh để tạm dừng &amp; xem chi tiết
          </span>
        </div>

        <div className="group/marquee relative overflow-hidden rounded-xl">
          <div className="flex w-max gap-3 animate-[marquee-left_34s_linear_infinite] group-hover/marquee:[animation-play-state:paused]">
            {[...activeGallery, ...activeGallery].map((photo, idx) => {
              const realIdx = idx % activeGallery.length;
              return (
                <button
                  key={`${activeModule.key}-glide-${idx}`}
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      items: activeGallery,
                      idx: realIdx,
                      serviceTitle: activeModule.shortTitle,
                    })
                  }
                  className="group/card relative h-36 w-60 shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-900 text-left shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-khoatom-blue hover:shadow-md sm:h-40 sm:w-64"
                >
                  <Image
                    src={photo.url}
                    alt={photo.caption}
                    fill
                    sizes="260px"
                    className="object-cover transition duration-500 group-hover/card:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-extrabold text-khoatom-blue shadow-xs">
                    {photo.tag}
                  </span>
                  <span className="absolute bottom-2 left-2.5 right-2.5 line-clamp-2 text-[11px] font-semibold leading-snug text-white">
                    {photo.caption}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Direct Reference Portals Bar (Both 02 Links + Live Map Link) */}
      <div className="grid gap-3 md:grid-cols-2">
        <a
          href={REFERENCE_LINKS.thermalSolar}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-khoatom-blue hover:shadow-md"
        >
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-khoatom-blue px-2 py-0.5 text-[10px] font-bold text-white">
              <Radar className="h-3 w-3" />
              Liên kết chi tiết 01 · Công khai
            </span>
            <p className="mt-1.5 text-sm font-black text-slate-900 group-hover:text-khoatom-blue">
              Nền tảng AI Drone &amp; Bản đồ Nhiệt ThermalScan MAP
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500">{REFERENCE_LINKS.thermalSolar}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-khoatom-blue px-3 py-2 text-xs font-bold text-white transition group-hover:bg-khoatom-navy">
            Mở xem
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <a
          href={REFERENCE_LINKS.previewApp2}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md"
        >
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
              <Globe className="h-3 w-3" />
              Liên kết chi tiết 02 · Tài khoản nội bộ / Preview
            </span>
            <p className="mt-1.5 text-sm font-black text-slate-900 group-hover:text-emerald-700">
              Hệ thống Dịch vụ Kỹ thuật &amp; Giám sát Solar Chi tiết
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500">{REFERENCE_LINKS.previewApp2}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition group-hover:bg-emerald-700">
            Mở xem
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>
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
                      <Sparkles
                        className={`h-3 w-3 ${checked ? "text-khoatom-blue" : "text-slate-400"}`}
                      />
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

      {/* Lightbox Modal when clicking any gliding photo */}
      {lightboxPhoto &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.serviceTitle}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-md sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-slate-950 text-white shadow-2xl ring-1 ring-white/15"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-slate-900 px-4 py-3 sm:px-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    {lightboxPhoto.serviceTitle} · {lightboxPhoto.items[lightboxPhoto.idx]?.tag}
                  </span>
                  <h4 className="text-sm font-black sm:text-base">
                    {lightboxPhoto.items[lightboxPhoto.idx]?.caption}
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Đóng cửa sổ"
                  onClick={() => setLightboxPhoto(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/9] max-h-[68vh] w-full bg-black">
                <Image
                  src={lightboxPhoto.items[lightboxPhoto.idx]?.url || lightboxPhoto.items[0].url}
                  alt={lightboxPhoto.items[lightboxPhoto.idx]?.caption || ""}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
                {lightboxPhoto.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Ảnh trước"
                      onClick={() =>
                        setLightboxPhoto((prev) =>
                          prev
                            ? {
                                ...prev,
                                idx: (prev.idx - 1 + prev.items.length) % prev.items.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/25 hover:bg-slate-800"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Ảnh tiếp theo"
                      onClick={() =>
                        setLightboxPhoto((prev) =>
                          prev ? { ...prev, idx: (prev.idx + 1) % prev.items.length } : null
                        )
                      }
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/25 hover:bg-slate-800"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-slate-900 px-4 py-2.5 text-xs text-slate-300 sm:px-6">
                <span>
                  Ảnh {lightboxPhoto.idx + 1} / {lightboxPhoto.items.length}
                </span>
                <a
                  href="https://zalo.me/0856264686"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 font-bold text-white hover:bg-emerald-400"
                >
                  <Phone className="h-3 w-3" />
                  Tư vấn dịch vụ kỹ thuật
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
