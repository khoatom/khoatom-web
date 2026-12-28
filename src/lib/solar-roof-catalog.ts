import { EVN_QD_2892 } from "./vietnamsolar-pricing";
import {
  businessKwhFromBill,
  residentialBillFromKwh,
  residentialKwhFromBill,
  type ElectricityType,
} from "./calculator";

export type RoofType = "tole" | "ngoi" | "betong" | "san";
export type RoofShape = "mono_1" | "gable_2" | "thai" | "nhat";
export type MountStyle = "flush" | "steel_frame";
export type HouseDirection = "S" | "SE" | "SW" | "E" | "W" | "NE" | "NW" | "N";
export type RegionZone = "south_central" | "south" | "central" | "north";
export type GridPhase = 1 | 3;
export type RoofCondition = "good" | "reinforce";
export type ObstacleType = "water_tank" | "tree" | "vent" | "skylight" | "solar_heater" | "ac_unit";
export type PanelOrientation = "portrait" | "landscape";
export type GroundTreeSize = "small" | "medium" | "large";
export type EquipmentKey = "inverter" | "battery" | "loadBox" | "meter" | "evnPole";

export type PlacedGroundTree = {
  id: string;
  x: number; // world X relative to house center (m)
  y: number; // world Y relative to house center (m)
  size: GroundTreeSize;
  heightM: number;
  crownM: number;
  label: string;
};

export type EquipmentPosition3D = { x: number; y: number; z: number };
export type EquipmentPositions = Record<EquipmentKey, EquipmentPosition3D>;

export const GROUND_TREE_PRESETS: Record<
  GroundTreeSize,
  { label: string; shortLabel: string; heightM: number; crownM: number; description: string }
> = {
  small: {
    label: "Cây nhỏ (Cao 4,0m)",
    shortLabel: "Cây nhỏ 4m",
    heightM: 4.0,
    crownM: 2.2,
    description: "Cây cảnh / cây ăn trái thấp, có thể che mái nhà 1 tầng.",
  },
  medium: {
    label: "Cây vừa (Cao 6,8m)",
    shortLabel: "Cây vừa 6.8m",
    heightM: 6.8,
    crownM: 3.4,
    description: "Cây bóng mát trung bình, đổ bóng lên mái nhà 1–2 tầng.",
  },
  large: {
    label: "Cây lớn / Cổ thụ (Cao 10,2m)",
    shortLabel: "Cây lớn 10m",
    heightM: 10.2,
    crownM: 4.8,
    description: "Tán rộng cao vút, đổ bóng dài qua mái nhà 2–3 tầng lúc sáng/chiều.",
  },
};

export function clampOutsideHouse(
  x: number,
  y: number,
  roof: RoofConfig,
  margin: number,
): { x: number; y: number } {
  if (roof.roofType === "san") {
    return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
  }
  const limX = roof.lengthM / 2 + margin;
  const limY = roof.widthM / 2 + margin;
  if (Math.abs(x) < limX && Math.abs(y) < limY) {
    const distRight = limX - x;
    const distLeft = x + limX;
    const distFront = limY - y;
    const distBack = y + limY;
    const minDist = Math.min(distRight, distLeft, distFront, distBack);
    if (minDist === distRight) return { x: Number(limX.toFixed(2)), y: Number(y.toFixed(2)) };
    if (minDist === distLeft) return { x: Number((-limX).toFixed(2)), y: Number(y.toFixed(2)) };
    if (minDist === distFront) return { x: Number(x.toFixed(2)), y: Number(limY.toFixed(2)) };
    return { x: Number(x.toFixed(2)), y: Number((-limY).toFixed(2)) };
  }
  return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
}

export function getEquipmentExteriorMargin(key: EquipmentKey): number {
  if (key === "evnPole") return 1.15;
  if (key === "meter") return 0.55;
  if (key === "battery") return 0.24;
  return 0.2; // inverter & loadBox mount flush on exterior wall
}

export function getEquipmentHeightRange(key: EquipmentKey, roof: RoofConfig): { minZ: number; maxZ: number } {
  if (key === "evnPole") return { minZ: 0, maxZ: 0 };
  const eaveZ = roof.roofType === "san" ? 3.05 : Math.max(2.95, roof.floors * 2.95);
  if (key === "battery") {
    return { minZ: 0.03, maxZ: Math.max(0.03, Number((eaveZ - 1.35).toFixed(2))) };
  }
  return { minZ: 0.4, maxZ: Math.max(1.2, Number((eaveZ - 0.95).toFixed(2))) };
}

export function clampEquipment3D(
  key: EquipmentKey,
  x: number,
  y: number,
  z: number,
  roof: RoofConfig,
): EquipmentPosition3D {
  const xy = clampOutsideHouse(x, y, roof, getEquipmentExteriorMargin(key));
  const { minZ, maxZ } = getEquipmentHeightRange(key, roof);
  const clampedZ = Number(Math.max(minZ, Math.min(maxZ, z)).toFixed(2));
  return { x: xy.x, y: xy.y, z: clampedZ };
}

export function getFloorElevationZ(floorNumber: number, key: EquipmentKey, roof: RoofConfig): number {
  const fl = Math.max(1, Math.min(roof.floors, floorNumber));
  const floorBase = (fl - 1) * 2.95;
  const offset = key === "battery" ? 0.03 : key === "inverter" ? 1.35 : key === "meter" ? 1.3 : 1.15;
  const { minZ, maxZ } = getEquipmentHeightRange(key, roof);
  return Number(Math.max(minZ, Math.min(maxZ, floorBase + offset)).toFixed(2));
}

export function getDefaultEquipmentPositions(roof: RoofConfig): EquipmentPositions {
  const hl = roof.lengthM / 2;
  const hw = roof.widthM / 2;
  const wallX = hl + 0.2;
  const spreadY = Math.max(hw * 0.72, 2.2);
  return {
    battery: { x: Number((hl + 0.24).toFixed(2)), y: Number((-spreadY).toFixed(2)), z: 0.03 },
    inverter: { x: Number(wallX.toFixed(2)), y: -0.1, z: 1.35 },
    loadBox: { x: Number(wallX.toFixed(2)), y: Number(spreadY.toFixed(2)), z: 1.15 },
    meter: { x: Number((hl + 2.85).toFixed(2)), y: Number((spreadY * 0.45).toFixed(2)), z: 1.3 },
    evnPole: { x: Number((hl + 5.35).toFixed(2)), y: Number((spreadY * 0.88).toFixed(2)), z: 0 },
  };
}

export type RoofConfig = {
  roofType: RoofType;
  roofShape: RoofShape;
  lengthM: number; // X axis along ridge (m)
  widthM: number; // Y axis along depth (m)
  slopeDeg: number; // 0..45 degrees
  floors: number; // 1..5 floors
  mountStyle: MountStyle;
  direction: HouseDirection;
  region: RegionZone;
  gridPhase: GridPhase;
  roofCondition: RoofCondition;
};

export type SolarPanelModel = {
  id: string;
  brand: string;
  model: string;
  watt: number;
  widthM: number; // short side (m)
  heightM: number; // long side (m)
  efficiencyPct: number;
  warrantyYears: number;
  unitPriceVnd: number;
  cellColor: string;
  badge?: string;
};

export type InverterModel = {
  id: string;
  brand: string;
  model: string;
  powerKw: number;
  type: "ongrid" | "hybrid";
  phase: 1 | 3;
  unitPriceVnd: number;
  warrantyYears: number;
  note: string;
};

export type BatteryPackModel = {
  id: string;
  brand: string;
  model: string;
  kwh: number;
  ah: number;
  voltage: number;
  widthMm: number;
  heightMm: number;
  depthMm: number;
  modules: number;
  unitPriceVnd: number;
  backupHoursNote: string;
  cabinetColor: string;
  popular?: boolean;
};

export type ObstacleCatalogItem = {
  type: ObstacleType;
  label: string;
  shortLabel: string;
  widthM: number;
  depthM: number;
  heightM: number;
  color: string;
  accentColor: string;
  description: string;
};

export type PlacedPanel = {
  id: string;
  x: number; // center X in meters (0 .. lengthM)
  y: number; // center Y in meters (0 .. widthM)
  orientation: PanelOrientation;
};

export type PlacedObstacle = {
  id: string;
  type: ObstacleType;
  x: number;
  y: number;
  widthM: number;
  depthM: number;
  heightM: number;
  label: string;
};

export type RoofTypeMeta = {
  id: RoofType;
  label: string;
  shortLabel: string;
  description: string;
  defaultSlope: number;
  extraCostPerKwp: number;
  forceSteelFrame?: boolean;
};

export const ROOF_TYPES: RoofTypeMeta[] = [
  {
    id: "tole",
    label: "Mái Tole (Tôn sóng / Kliplock)",
    shortLabel: "Mái Tole",
    description: "Phổ biến nhất, thi công nhanh bằng ray nhôm & kẹp sóng chống dột.",
    defaultSlope: 12,
    extraCostPerKwp: 0,
  },
  {
    id: "ngoi",
    label: "Mái Ngói (Đất nung / Ngói màu)",
    shortLabel: "Mái Ngói",
    description: "Dùng bát móc ngói Inox 304 chuyên dụng, đảm bảo kín nước tuyệt đối.",
    defaultSlope: 28,
    extraCostPerKwp: 650_000,
  },
  {
    id: "betong",
    label: "Mái Bê tông (Sân thượng bằng)",
    shortLabel: "Mái Bê tông",
    description: "Chân đế bê tông đối trọng hoặc khung giàn tạo góc nghiêng thoát nước.",
    defaultSlope: 5,
    extraCostPerKwp: 900_000,
  },
  {
    id: "san",
    label: "Lắp trên sân / chưa có mái",
    shortLabel: "Trên sân (Chưa mái)",
    description: "Dựng khung giàn thép mạ kẽm cao 3m vừa tạo mái che mát vừa phát điện.",
    defaultSlope: 10,
    extraCostPerKwp: 1_550_000,
    forceSteelFrame: true,
  },
];

export type RoofShapeMeta = {
  id: RoofShape;
  label: string;
  shortLabel: string;
  defaultSlope: number;
  description: string;
};

export const ROOF_SHAPES: RoofShapeMeta[] = [
  {
    id: "mono_1",
    label: "Mái bằng / 1 mái dốc",
    shortLabel: "1 mái / Mái bằng",
    defaultSlope: 10,
    description: "Một mặt phẳng nghiêng đều (nhà phố, sân thượng, xưởng, mái che).",
  },
  {
    id: "gable_2",
    label: "Mái 2 dốc (Mái chữ A)",
    shortLabel: "2 mái (Chữ A)",
    defaultSlope: 20,
    description: "2 cánh mái đối xứng có nóc ở giữa, lắp pin được trên cả 2 mặt mái.",
  },
  {
    id: "thai",
    label: "Mái Thái (Dốc cao)",
    shortLabel: "Mái Thái",
    defaultSlope: 32,
    description: "Kiến trúc chữ A dốc cao 28°–38°, đua mái rộng, thoát nước nhanh.",
  },
  {
    id: "nhat",
    label: "Mái Nhật (4 mặt vát)",
    shortLabel: "Mái Nhật",
    defaultSlope: 22,
    description: "Mái tứ diện vát 4 chiều thanh thoát, thẩm mỹ cao cho biệt thự.",
  },
];

export const REGION_ZONES: { id: RegionZone; label: string; shortLabel: string; sunHours: number; note: string }[] = [
  {
    id: "south_central",
    label: "Nam Trung Bộ & Tây Nguyên (Khánh Hòa, Ninh Thuận...)",
    shortLabel: "Nam Trung Bộ (4,7h)",
    sunHours: 4.7,
    note: "Bức xạ cao nhất cả nước (4,6–5,0 giờ nắng đỉnh/ngày).",
  },
  {
    id: "south",
    label: "Miền Nam & TP.HCM / Miền Tây",
    shortLabel: "Miền Nam (4,4h)",
    sunHours: 4.4,
    note: "Nắng ổn định quanh năm (~4,3–4,5 giờ nắng đỉnh/ngày).",
  },
  {
    id: "central",
    label: "Miền Trung (Đà Nẵng, Huế, Nghệ An...)",
    shortLabel: "Miền Trung (4,0h)",
    sunHours: 4.0,
    note: "Bức xạ khá tốt (~3,9–4,2 giờ nắng đỉnh/ngày).",
  },
  {
    id: "north",
    label: "Miền Bắc & Hà Nội",
    shortLabel: "Miền Bắc (3,5h)",
    sunHours: 3.5,
    note: "Mạnh mùa hè (~3,3–3,7 giờ nắng đỉnh/ngày bình quân năm).",
  },
];

export const DIRECTION_META: Record<
  HouseDirection,
  { label: string; azimuthDeg: number; yieldFactor: number; tip: string }
> = {
  S: {
    label: "Hướng Nam (Tối ưu nhất)",
    azimuthDeg: 180,
    yieldFactor: 1.0,
    tip: "Đón nắng đều cả ngày tại Việt Nam – đạt 100% hiệu suất bức xạ.",
  },
  SE: {
    label: "Đông Nam",
    azimuthDeg: 135,
    yieldFactor: 0.98,
    tip: "Đón nắng sớm buổi sáng, mát hơn vào chiều muộn (~98% tối ưu).",
  },
  SW: {
    label: "Tây Nam",
    azimuthDeg: 225,
    yieldFactor: 0.97,
    tip: "Sản lượng cao vào buổi chiều, phù hợp nhà bật điều hòa nhiều chiều tối (~97%).",
  },
  E: {
    label: "Hướng Đông",
    azimuthDeg: 90,
    yieldFactor: 0.91,
    tip: "Mạnh từ 7h–13h, phù hợp xưởng/cơ sở hoạt động ca sáng (~91%).",
  },
  W: {
    label: "Hướng Tây",
    azimuthDeg: 270,
    yieldFactor: 0.9,
    tip: "Mạnh từ 11h–17h, giảm nóng đáng kể cho tường hướng Tây (~90%).",
  },
  NE: {
    label: "Đông Bắc",
    azimuthDeg: 45,
    yieldFactor: 0.85,
    tip: "Nên lắp góc nghiêng nhỏ (5°–12°) hoặc khung chỉnh hướng để tối ưu (~85%).",
  },
  NW: {
    label: "Tây Bắc",
    azimuthDeg: 315,
    yieldFactor: 0.84,
    tip: "Nên giảm độ dốc mái hoặc dựng khung nghiêng nhẹ về Nam (~84%).",
  },
  N: {
    label: "Hướng Bắc",
    azimuthDeg: 0,
    yieldFactor: 0.81,
    tip: "Nếu mái dốc >15° hướng Bắc, nên dùng khung sắt đảo nghiêng nhẹ (~81%).",
  },
};

export const PANEL_CATALOG: SolarPanelModel[] = [
  {
    id: "aiko-655",
    brand: "AIKO Solar",
    model: "AIKO N-Type ABC 655Wp",
    watt: 655,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 24.2,
    warrantyYears: 25,
    unitPriceVnd: 2_680_000,
    cellColor: "#0c244a",
    badge: "Hiệu suất cao nhất",
  },
  {
    id: "longi-615",
    brand: "LONGi",
    model: "LONGi Hi-MO X10 615Wp",
    watt: 615,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 22.8,
    warrantyYears: 25,
    unitPriceVnd: 2_390_000,
    cellColor: "#0f2e5e",
    badge: "Phổ biến",
  },
  {
    id: "jinko-585",
    brand: "JinkoSolar",
    model: "Jinko Tiger Neo N-Type 585Wp",
    watt: 585,
    widthM: 1.134,
    heightM: 2.278,
    efficiencyPct: 22.6,
    warrantyYears: 25,
    unitPriceVnd: 2_190_000,
    cellColor: "#13346b",
  },
  {
    id: "canadian-575",
    brand: "Canadian Solar",
    model: "Canadian TOPBiHiKu 575Wp",
    watt: 575,
    widthM: 1.134,
    heightM: 2.278,
    efficiencyPct: 22.3,
    warrantyYears: 25,
    unitPriceVnd: 2_120_000,
    cellColor: "#16396e",
  },
  {
    id: "ja-550",
    brand: "JA Solar",
    model: "JA DeepBlue 4.0 550Wp",
    watt: 550,
    widthM: 1.134,
    heightM: 2.278,
    efficiencyPct: 21.3,
    warrantyYears: 25,
    unitPriceVnd: 1_960_000,
    cellColor: "#1b3f75",
  },
  // --- Bổ sung từ báo giá NCC Green Solution SG ---
  {
    id: "ja-640",
    brand: "JA Solar",
    model: "JA Solar JAM72D42-640/LB 640Wp (N-Type 2 mặt kính)",
    watt: 640,
    widthM: 1.134,
    heightM: 2.465,
    efficiencyPct: 22.9,
    warrantyYears: 25,
    unitPriceVnd: 2_048_000,
    cellColor: "#1b3f75",
  },
  {
    id: "canadian-710",
    brand: "Canadian Solar",
    model: "Canadian Solar CS7N-710TB-AG 710Wp (N-Type 2 mặt kính)",
    watt: 710,
    widthM: 1.303,
    heightM: 2.384,
    efficiencyPct: 22.9,
    warrantyYears: 25,
    unitPriceVnd: 2_308_000,
    cellColor: "#16396e",
  },
  {
    id: "astronergy-625",
    brand: "Astronergy",
    model: "Astronergy CHSM66RN(DG)/F-BH 625Wp (N-Type 2 mặt kính)",
    watt: 625,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 23.0,
    warrantyYears: 25,
    unitPriceVnd: 1_906_000,
    cellColor: "#143866",
    badge: "Tối ưu chi phí",
  },
  {
    id: "aesolar-630",
    brand: "AE Solar",
    model: "AE Solar AE CME-132DBS-630W 630Wp (N-Type 2 mặt kính)",
    watt: 630,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 23.34,
    warrantyYears: 25,
    unitPriceVnd: 2_111_000,
    cellColor: "#12305c",
  },
  {
    id: "aesolar-720",
    brand: "AE Solar",
    model: "AE Solar AE CME-132DBS-720W 720Wp (N-Type 2 mặt kính)",
    watt: 720,
    widthM: 1.303,
    heightM: 2.384,
    efficiencyPct: 23.53,
    warrantyYears: 25,
    unitPriceVnd: 2_340_000,
    cellColor: "#102b54",
  },
  {
    id: "tcl-620",
    brand: "TCL Solar",
    model: "TCL Solar HSM-ND66-GR620 620Wp (N-Type 2 mặt kính)",
    watt: 620,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 23.5,
    warrantyYears: 25,
    unitPriceVnd: 1_891_000,
    cellColor: "#163561",
  },
  {
    id: "tcl-645",
    brand: "TCL Solar",
    model: "TCL Solar HSM-GHF-NM645 645Wp (Shingled 2 mặt kính)",
    watt: 645,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 23.9,
    warrantyYears: 25,
    unitPriceVnd: 2_096_000,
    cellColor: "#112d57",
  },
  {
    id: "tcl-655",
    brand: "TCL Solar",
    model: "TCL Solar HSM-BD66-GR655 655Wp (Back-Contact 2 mặt kính)",
    watt: 655,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 24.6,
    warrantyYears: 25,
    unitPriceVnd: 2_325_000,
    cellColor: "#0c244a",
    badge: "Hiệu suất 24,6%",
  },
  {
    id: "longi-620-himo7",
    brand: "LONGi",
    model: "LONGi LR8-66HGD-620M 620Wp (Hi-MO 7 2 mặt kính)",
    watt: 620,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 23.0,
    warrantyYears: 25,
    unitPriceVnd: 2_127_000,
    cellColor: "#0f2e5e",
  },
  {
    id: "longi-650-himox10",
    brand: "LONGi",
    model: "LONGi LR7-72HVHF-650M 650Wp (Hi-MO X10 Back-Contact 2 mặt kính)",
    watt: 650,
    widthM: 1.134,
    heightM: 2.382,
    efficiencyPct: 24.1,
    warrantyYears: 25,
    unitPriceVnd: 2_425_000,
    cellColor: "#0c244a",
  },
  {
    id: "longi-540-light",
    brand: "LONGi",
    model: "LONGi LR7-60HVHL-540M 540Wp (Hi-MO X10 siêu nhẹ)",
    watt: 540,
    widthM: 1.134,
    heightM: 2.094,
    efficiencyPct: 23.9,
    warrantyYears: 25,
    unitPriceVnd: 2_025_000,
    cellColor: "#123266",
    badge: "Siêu nhẹ",
  },
];

export const INVERTER_CATALOG: InverterModel[] = [
  {
    id: "solis-5-ongrid",
    brand: "Solis",
    model: "Solis S6 5kW 1 Pha (Hòa lưới)",
    powerKw: 5,
    type: "ongrid",
    phase: 1,
    unitPriceVnd: 12_800_000,
    warrantyYears: 5,
    note: "Phù hợp hệ hòa lưới 1 pha 3–6,5 kWp",
  },
  {
    id: "huawei-8-ongrid",
    brand: "Huawei",
    model: "Huawei SUN2000 8kW 1 Pha (Hòa lưới)",
    powerKw: 8,
    type: "ongrid",
    phase: 1,
    unitPriceVnd: 21_500_000,
    warrantyYears: 5,
    note: "Hiệu suất 98,6%, bám tải thông minh 1 pha",
  },
  {
    id: "solis-10-ongrid-3p",
    brand: "Solis",
    model: "Solis 10kW 3 Pha (Hòa lưới)",
    powerKw: 10,
    type: "ongrid",
    phase: 3,
    unitPriceVnd: 24_500_000,
    warrantyYears: 5,
    note: "Phù hợp hộ kinh doanh / biệt thự 3 pha",
  },
  {
    id: "huawei-15-ongrid-3p",
    brand: "Huawei",
    model: "Huawei SUN2000 15kW 3 Pha (Hòa lưới)",
    powerKw: 15,
    type: "ongrid",
    phase: 3,
    unitPriceVnd: 34_000_000,
    warrantyYears: 5,
    note: "Cho mái lớn 12–20 kWp 3 pha",
  },
  {
    id: "deye-6-hybrid",
    brand: "Deye",
    model: "Deye SUN-6K-SG04LP1 Hybrid 6kW (1 Pha)",
    powerKw: 6,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 24_800_000,
    warrantyYears: 5,
    note: "Chuyển mạch UPS <10ms, tương thích pin 48–51.2V",
  },
  {
    id: "luxpower-6-hybrid",
    brand: "Luxpower",
    model: "Luxpower SNA 6kW Hybrid (1 Pha)",
    powerKw: 6,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 19_500_000,
    warrantyYears: 5,
    note: "Kinh tế, phổ biến cho gia đình 5–8 kWp",
  },
  {
    id: "deye-8-hybrid",
    brand: "Deye",
    model: "Deye SUN-8K-SG01LP1 Hybrid 8kW (1 Pha)",
    powerKw: 8,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 32_500_000,
    warrantyYears: 5,
    note: "Gánh tải mạnh 1 pha, hỗ trợ cổng Gen/Smart Load",
  },
  {
    id: "deye-12-hybrid-3p",
    brand: "Deye",
    model: "Deye SUN-12K-SG04LP3 Hybrid 12kW (3 Pha)",
    powerKw: 12,
    type: "hybrid",
    phase: 3,
    unitPriceVnd: 46_500_000,
    warrantyYears: 5,
    note: "Hybrid 3 pha lệch tải 100%, siêu bền",
  },
  {
    id: "solis-15-hybrid-3p",
    brand: "Solis",
    model: "Solis S6-EH3P 15kW Hybrid (3 Pha)",
    powerKw: 15,
    type: "hybrid",
    phase: 3,
    unitPriceVnd: 56_000_000,
    warrantyYears: 5,
    note: "Phù hợp biệt thự, nhà nghỉ, xưởng vừa",
  },
  {
    id: "deye-20-hybrid-3p",
    brand: "Deye",
    model: "Deye Hybrid 20kW 3 Pha (Áp cao/Thấp)",
    powerKw: 20,
    type: "hybrid",
    phase: 3,
    unitPriceVnd: 74_000_000,
    warrantyYears: 5,
    note: "Công suất lớn cho mái rộng 16–28 kWp",
  },
  // --- Bổ sung từ báo giá NCC Green Solution SG (SolaX, GoodWe, Sungrow, Sigenergy) ---
  {
    id: "solax-5-ongrid",
    brand: "SolaX Power",
    model: "SolaX X1-BOOST-5-G4 5kW (1 Pha Hòa lưới)",
    powerKw: 5,
    type: "ongrid",
    phase: 1,
    unitPriceVnd: 9_680_000,
    warrantyYears: 5,
    note: "Gọn nhẹ, hiệu suất cao cho hệ hòa lưới 1 pha 4–6,5 kWp",
  },
  {
    id: "solax-10-ongrid-3p",
    brand: "SolaX Power",
    model: "SolaX X3-MIC-10 10kW (3 Pha Hòa lưới)",
    powerKw: 10,
    type: "ongrid",
    phase: 3,
    unitPriceVnd: 18_740_000,
    warrantyYears: 5,
    note: "Biến tần hòa lưới 3 pha kinh tế cho hộ kinh doanh & biệt thự",
  },
  {
    id: "solax-6-hybrid",
    brand: "SolaX Power",
    model: "SolaX X1-HYB-6.0-LV-EU 6kW (1 Pha Hybrid)",
    powerKw: 6,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 26_963_000,
    warrantyYears: 5,
    note: "Hybrid 1 pha áp thấp chuẩn EU, tương thích đa dạng pin 51.2V",
  },
  {
    id: "solax-8-reno-hybrid",
    brand: "SolaX Power",
    model: "SolaX X1-RENO-8.0-LV 8kW (1 Pha Hybrid)",
    powerKw: 8,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 40_796_000,
    warrantyYears: 5,
    note: "Dòng Reno thế hệ mới gánh tải mạnh 1 pha 8kW",
  },
  {
    id: "solax-15-neo-hybrid-3p",
    brand: "SolaX Power",
    model: "SolaX X3-NEO-15.0-LV 15kW (3 Pha Hybrid)",
    powerKw: 15,
    type: "hybrid",
    phase: 3,
    unitPriceVnd: 70_682_000,
    warrantyYears: 5,
    note: "Hybrid 3 pha áp thấp công suất lớn cho biệt thự, nhà nghỉ",
  },
  {
    id: "goodwe-5-hybrid",
    brand: "GoodWe",
    model: "GoodWe GW5000-ES-C10 5kW (1 Pha Hybrid áp thấp)",
    powerKw: 5,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 23_741_000,
    warrantyYears: 5,
    note: "IP66 vận hành cực êm, PV Max input 200% (10kW)",
  },
  {
    id: "goodwe-6-hybrid",
    brand: "GoodWe",
    model: "GoodWe GW6000-ES-C10 6kW (1 Pha Hybrid áp thấp)",
    powerKw: 6,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 24_515_000,
    warrantyYears: 5,
    note: "IP66, chuyển mạch UPS mượt, PV Max input 12kW",
  },
  {
    id: "goodwe-10-ongrid-3p",
    brand: "GoodWe",
    model: "GoodWe GW10K-SDT-30 10kW (3 Pha Hòa lưới)",
    powerKw: 10,
    type: "ongrid",
    phase: 3,
    unitPriceVnd: 21_482_000,
    warrantyYears: 5,
    note: "Hiệu suất 98,6%, IP66, độ ồn thấp <30dB",
  },
  {
    id: "goodwe-15-hybrid-3p",
    brand: "GoodWe",
    model: "GoodWe GW15K-ET-L-G10 15kW (3 Pha Hybrid áp thấp)",
    powerKw: 15,
    type: "hybrid",
    phase: 3,
    unitPriceVnd: 61_416_000,
    warrantyYears: 5,
    note: "Cân bằng lệch tải 3 pha lên đến 150%, IP66",
  },
  {
    id: "sungrow-6-hybrid",
    brand: "Sungrow",
    model: "Sungrow MG6RL 6kW (1 Pha Hybrid áp thấp)",
    powerKw: 6,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 17_700_000,
    warrantyYears: 10,
    note: "Bảo hành 10 năm chính hãng Sungrow, hiệu suất cao",
  },
  {
    id: "sungrow-8-hybrid",
    brand: "Sungrow",
    model: "Sungrow MG8RL 8kW (1 Pha Hybrid áp thấp)",
    powerKw: 8,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 23_200_000,
    warrantyYears: 10,
    note: "Hybrid 1 pha 8kW, bảo hành 10 năm chính hãng",
  },
  {
    id: "sungrow-10-hybrid",
    brand: "Sungrow",
    model: "Sungrow MG10RL 10kW (1 Pha Hybrid áp thấp)",
    powerKw: 10,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 29_200_000,
    warrantyYears: 10,
    note: "Hybrid 1 pha 10kW tải lớn, bảo hành 10 năm",
  },
  {
    id: "sigen-6-hybrid",
    brand: "Sigenergy",
    model: "Sigenergy SigenStor EC 6.0 SP 6kW (1 Pha All-in-One)",
    powerKw: 6,
    type: "hybrid",
    phase: 1,
    unitPriceVnd: 24_017_000,
    warrantyYears: 10,
    note: "Hệ All-in-One thông minh, bảo hành 10 năm lỗi 1 đổi 1",
  },
  {
    id: "sigen-12-hybrid-3p",
    brand: "Sigenergy",
    model: "Sigenergy SigenStor EC 12.0 TP 12kW (3 Pha All-in-One)",
    powerKw: 12,
    type: "hybrid",
    phase: 3,
    unitPriceVnd: 49_702_000,
    warrantyYears: 10,
    note: "Hệ 3 pha All-in-One cao cấp, bảo hành 10 năm lỗi 1 đổi 1",
  },
];

export const BATTERY_CATALOG: BatteryPackModel[] = [
  {
    id: "none",
    brand: "Không lắp pin",
    model: "Hệ Hòa lưới bám tải (On-Grid)",
    kwh: 0,
    ah: 0,
    voltage: 0,
    widthMm: 0,
    heightMm: 0,
    depthMm: 0,
    modules: 0,
    unitPriceVnd: 0,
    backupHoursNote: "Chỉ dùng điện mặt trời ban ngày, không lưu trữ ban đêm.",
    cabinetColor: "#94a3b8",
  },
  {
    id: "deye-5",
    brand: "Deye",
    model: "Deye SE-G5.1 Pro-B 5.12 kWh (100Ah)",
    kwh: 5.12,
    ah: 100,
    voltage: 51.2,
    widthMm: 440,
    heightMm: 540,
    depthMm: 133,
    modules: 1,
    unitPriceVnd: 22_000_000,
    backupHoursNote: "Dự phòng 4–6h cho tủ lạnh, Wi-Fi, đèn, quạt & 1 máy lạnh.",
    cabinetColor: "#ea580c",
  },
  {
    id: "gigabox-10",
    brand: "Gigabox / Narada",
    model: "Pack Lithium 10.24 kWh (200Ah – 51.2V)",
    kwh: 10.24,
    ah: 200,
    voltage: 51.2,
    widthMm: 480,
    heightMm: 740,
    depthMm: 215,
    modules: 1,
    unitPriceVnd: 38_500_000,
    backupHoursNote: "Phổ biến nhất gia đình: chạy 2 máy lạnh + thiết yếu xuyên đêm.",
    cabinetColor: "#f97316",
    popular: true,
  },
  {
    id: "vns-14",
    brand: "EVE / VNS Pack",
    model: "Pack Lithium Grade-A 14.33 kWh (280Ah)",
    kwh: 14.33,
    ah: 280,
    voltage: 51.2,
    widthMm: 520,
    heightMm: 840,
    depthMm: 240,
    modules: 1,
    unitPriceVnd: 48_500_000,
    backupHoursNote: "Tự chủ 85–95% điện ban đêm, 6.000 chu kỳ sạc xả.",
    cabinetColor: "#ea580c",
  },
  {
    id: "deye-16",
    brand: "Deye / UFO",
    model: "Deye RW-F16 / UFO 16.08 kWh (314Ah)",
    kwh: 16.08,
    ah: 314,
    voltage: 51.2,
    widthMm: 540,
    heightMm: 920,
    depthMm: 250,
    modules: 1,
    unitPriceVnd: 54_500_000,
    backupHoursNote: "Tủ đứng bánh xe gọn đẹp, dự phòng cả đêm cho biệt thự.",
    cabinetColor: "#c2410c",
  },
  {
    id: "byd-20",
    brand: "BYD / Deye",
    model: "Tủ ghép 20.48 kWh (2×10.24kWh)",
    kwh: 20.48,
    ah: 400,
    voltage: 51.2,
    widthMm: 520,
    heightMm: 1360,
    depthMm: 240,
    modules: 2,
    unitPriceVnd: 72_000_000,
    backupHoursNote: "Cắt đỉnh giờ cao điểm cho homestay, quán ăn, biệt thự lớn.",
    cabinetColor: "#ea580c",
  },
  {
    id: "byd-30",
    brand: "BYD / Sungrow",
    model: "Hệ lưu trữ 30.72 kWh (3×10.24kWh)",
    kwh: 30.72,
    ah: 600,
    voltage: 51.2,
    widthMm: 560,
    heightMm: 1680,
    depthMm: 260,
    modules: 3,
    unitPriceVnd: 102_000_000,
    backupHoursNote: "Dự phòng chuyên sâu cho cơ sở kinh doanh, trạm sạc, xưởng.",
    cabinetColor: "#c2410c",
  },
  // --- Bổ sung từ báo giá NCC Green Solution SG ---
  {
    id: "yjc-5",
    brand: "YJC Power",
    model: "YJC Power 5.12 kWh (100Ah – IP20)",
    kwh: 5.12,
    ah: 100,
    voltage: 51.2,
    widthMm: 440,
    heightMm: 540,
    depthMm: 140,
    modules: 1,
    unitPriceVnd: 15_500_000,
    backupHoursNote: "Tiết kiệm chi phí, DOD 95%, bảo hành 5 năm.",
    cabinetColor: "#b91c1c",
  },
  {
    id: "yjc-12",
    brand: "YJC Power",
    model: "YJC Power 12 kWh (235Ah – IP20)",
    kwh: 12.0,
    ah: 235,
    voltage: 51.2,
    widthMm: 480,
    heightMm: 780,
    depthMm: 220,
    modules: 1,
    unitPriceVnd: 28_500_000,
    backupHoursNote: "Dung lượng 12kWh giá tối ưu, DOD 95%, bảo hành 5 năm.",
    cabinetColor: "#b91c1c",
  },
  {
    id: "yjc-16-ip65",
    brand: "YJC Power",
    model: "YJC Power 16 kWh (314Ah – IP65)",
    kwh: 16.08,
    ah: 314,
    voltage: 51.2,
    widthMm: 520,
    heightMm: 900,
    depthMm: 245,
    modules: 1,
    unitPriceVnd: 38_980_000,
    backupHoursNote: "Chuẩn ngoài trời IP65, DOD 95%, bảo hành 10 năm.",
    cabinetColor: "#991b1b",
  },
  {
    id: "yjc-20-ip65",
    brand: "YJC Power",
    model: "YJC Power 20 kWh (392Ah – IP65)",
    kwh: 20.07,
    ah: 392,
    voltage: 51.2,
    widthMm: 540,
    heightMm: 980,
    depthMm: 260,
    modules: 1,
    unitPriceVnd: 51_500_000,
    backupHoursNote: "Dung lượng lớn 20kWh, IP65, DOD 95%, bảo hành 10 năm.",
    cabinetColor: "#991b1b",
  },
  {
    id: "dyness-16",
    brand: "Dyness",
    model: "Dyness PowerBrick Plus 16 kWh (314Ah – IP20)",
    kwh: 16.08,
    ah: 314,
    voltage: 51.2,
    widthMm: 480,
    heightMm: 860,
    depthMm: 240,
    modules: 1,
    unitPriceVnd: 37_000_000,
    backupHoursNote: "Thương hiệu quốc tế, DOD 95%, bảo hành 10 năm.",
    cabinetColor: "#047857",
  },
  {
    id: "voris-16",
    brand: "Voris",
    model: "Voris ES-BOX12F MAX+ 16 kWh (314Ah – IP65)",
    kwh: 16.08,
    ah: 314,
    voltage: 51.2,
    widthMm: 520,
    heightMm: 900,
    depthMm: 245,
    modules: 1,
    unitPriceVnd: 38_000_000,
    backupHoursNote: "Tủ ngoài trời IP65, cell 314Ah DOD 95%, bảo hành 10 năm.",
    cabinetColor: "#334155",
  },
  {
    id: "pylontech-16",
    brand: "Pylontech",
    model: "Pylontech Fidus Plus 16 kWh (314Ah – IP65)",
    kwh: 16.08,
    ah: 314,
    voltage: 51.2,
    widthMm: 520,
    heightMm: 910,
    depthMm: 250,
    modules: 1,
    unitPriceVnd: 40_500_000,
    backupHoursNote: "BMS Pylontech cao cấp, IP65, DOD 95%, bảo hành 10 năm.",
    cabinetColor: "#0369a1",
  },
  {
    id: "sigen-bat-10",
    brand: "Sigenergy",
    model: "SigenStor BAT 10.0 10 kWh (IP66 – 5 lớp bảo vệ)",
    kwh: 10.0,
    ah: 195,
    voltage: 51.2,
    widthMm: 700,
    heightMm: 420,
    depthMm: 260,
    modules: 1,
    unitPriceVnd: 51_052_000,
    backupHoursNote: "Pin SigenStor IP66, 5 lớp bảo vệ an toàn, bảo hành 10 năm 1 đổi 1.",
    cabinetColor: "#0f766e",
  },
  {
    id: "goodwe-5",
    brand: "GoodWe",
    model: "GoodWe LX A5.0-30 5.12 kWh (100Ah – IP20)",
    kwh: 5.12,
    ah: 100,
    voltage: 51.2,
    widthMm: 483,
    heightMm: 559,
    depthMm: 133,
    modules: 1,
    unitPriceVnd: 29_231_000,
    backupHoursNote: "Cell EVE AA+, DOD 96% (~6.000 chu kỳ), đồng bộ Inverter GoodWe.",
    cabinetColor: "#b91c1c",
  },
  {
    id: "goodwe-16",
    brand: "GoodWe",
    model: "GoodWe GW16.1-BAT-LV-G10 16.1 kWh (314Ah – IP65)",
    kwh: 16.1,
    ah: 314,
    voltage: 51.2,
    widthMm: 530,
    heightMm: 920,
    depthMm: 250,
    modules: 1,
    unitPriceVnd: 66_718_000,
    backupHoursNote: "Pin áp thấp IP65, DOD 96% (~8.000 chu kỳ), đồng bộ GoodWe.",
    cabinetColor: "#991b1b",
  },
];

export const OBSTACLE_CATALOG: ObstacleCatalogItem[] = [
  {
    type: "water_tank",
    label: "Bồn nước Inox 1500L",
    shortLabel: "Bồn nước",
    widthM: 1.35,
    depthM: 1.35,
    heightM: 1.85,
    color: "#cbd5e1",
    accentColor: "#64748b",
    description: "Gây bóng đổ mạnh quanh chân đế — nên đặt pin cách ≥ 1,2m về phía nắng.",
  },
  {
    type: "tree",
    label: "Bóng cây / Tán cây cao",
    shortLabel: "Bóng cây",
    widthM: 2.3,
    depthM: 2.3,
    heightM: 3.4,
    color: "#22c55e",
    accentColor: "#15803d",
    description: "Tạo vùng bóng che lớn trên mái, làm suy giảm sản lượng chuỗi pin bị che.",
  },
  {
    type: "solar_heater",
    label: "Máy nước nóng NLMT",
    shortLabel: "Thái dương năng",
    widthM: 2.0,
    depthM: 1.65,
    heightM: 1.25,
    color: "#38bdf8",
    accentColor: "#0284c7",
    description: "Bình bảo ôn & giàn ống thủy tinh lắp trên mái.",
  },
  {
    type: "skylight",
    label: "Giếng trời / Ô lấy sáng",
    shortLabel: "Giếng trời",
    widthM: 1.7,
    depthM: 1.3,
    heightM: 0.35,
    color: "#bae6fd",
    accentColor: "#0ea5e9",
    description: "Khu vực lấy sáng không thể đặt tấm pin che phủ.",
  },
  {
    type: "vent",
    label: "Ống thông hơi / Ống khói",
    shortLabel: "Ống thông hơi",
    widthM: 0.55,
    depthM: 0.55,
    heightM: 1.15,
    color: "#94a3b8",
    accentColor: "#475569",
    description: "Vật cản nhỏ nhưng có thể đổ bóng dài lúc sáng sớm/chiều muộn.",
  },
  {
    type: "ac_unit",
    label: "Cục nóng điều hòa",
    shortLabel: "Cục nóng ĐH",
    widthM: 0.95,
    depthM: 0.5,
    heightM: 0.78,
    color: "#e2e8f0",
    accentColor: "#475569",
    description: "Cần chừa khoảng thoáng tản nhiệt xung quanh.",
  },
];

export function getPanelFootprint(panel: SolarPanelModel, orientation: PanelOrientation) {
  return orientation === "portrait"
    ? { w: panel.widthM, d: panel.heightM }
    : { w: panel.heightM, d: panel.widthM };
}

export function getSlopeYieldFactor(slopeDeg: number): number {
  const delta = Math.abs(slopeDeg - 13);
  return Math.max(0.84, Number((1 - delta * 0.0042).toFixed(3)));
}

/** Roof elevation Z above eave height at local (rx, ry) for all 4 roof shapes */
export function getRoofSurfaceDeltaZ(roof: RoofConfig, rx: number, ry: number): number {
  const slopeRad = (roof.slopeDeg * Math.PI) / 180;
  const tanS = Math.tan(slopeRad);
  const clampedX = Math.max(0, Math.min(roof.lengthM, rx));
  const clampedY = Math.max(0, Math.min(roof.widthM, ry));

  if (roof.roofType === "san" || roof.roofShape === "mono_1") {
    return (roof.widthM - clampedY) * tanS;
  }

  if (roof.roofShape === "gable_2" || roof.roofShape === "thai") {
    // Symmetric 2-slope gable with ridge at ry = widthM / 2
    const distFromEdge = Math.min(clampedY, roof.widthM - clampedY);
    return distFromEdge * tanS;
  }

  // Japanese Hip roof (4 sloped faces meeting at central ridge)
  const distEdgeY = Math.min(clampedY, roof.widthM - clampedY);
  const distEdgeX = Math.min(clampedX, roof.lengthM - clampedX);
  return Math.min(distEdgeY, distEdgeX) * tanS;
}

export function getSunShadowVector(
  hour: number,
  direction: HouseDirection,
): { dx: number; dy: number; sunElevDeg: number; isDay: boolean } {
  if (hour < 6 || hour > 18) {
    return { dx: 0, dy: 0, sunElevDeg: 0, isDay: false };
  }
  const t = (hour - 6) / 12;
  const sunElevDeg = Math.max(10, Math.sin(t * Math.PI) * 76);
  const sunAzimuthDeg = 90 + t * 180;
  const roofFacingDeg = DIRECTION_META[direction].azimuthDeg;
  const relShadowRad = ((sunAzimuthDeg + 180 - roofFacingDeg) * Math.PI) / 180;
  const shadowLenFactor = Math.min(2.1, 1 / Math.tan((sunElevDeg * Math.PI) / 180));
  return {
    dx: Math.sin(relShadowRad) * shadowLenFactor,
    dy: -Math.cos(relShadowRad) * shadowLenFactor,
    sunElevDeg,
    isDay: true,
  };
}

export type PanelStatus = {
  id: string;
  outOfBounds: boolean;
  overlappingObstacle: boolean;
  overlappingPanel: boolean;
  shaded: boolean;
};

export type LayoutAnalysis = {
  statuses: Record<string, PanelStatus>;
  validPanelCount: number;
  conflictCount: number;
  shadedCount: number;
  shadingLossPct: number;
  dailyAvgShadingLossPct: number;
  totalKwp: number;
  coveredAreaM2: number;
  roofAreaM2: number;
  coveragePct: number;
};

function rectsOverlap(
  ax: number,
  ay: number,
  aw: number,
  ad: number,
  bx: number,
  by: number,
  bw: number,
  bd: number,
  margin = 0.02,
): boolean {
  return (
    Math.abs(ax - bx) < (aw + bw) / 2 - margin &&
    Math.abs(ay - by) < (ad + bd) / 2 - margin
  );
}

export function analyzeRoofLayout(
  roof: RoofConfig,
  panels: PlacedPanel[],
  obstacles: PlacedObstacle[],
  panelModel: SolarPanelModel,
  simHour = 13,
  groundTrees: PlacedGroundTree[] = [],
): LayoutAnalysis {
  const shadowVec = getSunShadowVector(simHour, roof.direction);
  const eaveZ = roof.roofType === "san" ? 3.05 : Math.max(2.95, roof.floors * 2.95);
  const statuses: Record<string, PanelStatus> = {};
  let conflictCount = 0;
  let shadedCount = 0;

  for (let i = 0; i < panels.length; i++) {
    const p = panels[i];
    const fp = getPanelFootprint(panelModel, p.orientation);
    const halfW = fp.w / 2;
    const halfD = fp.d / 2;

    const outOfBounds =
      p.x - halfW < 0.05 ||
      p.x + halfW > roof.lengthM - 0.05 ||
      p.y - halfD < 0.05 ||
      p.y + halfD > roof.widthM - 0.05;

    let overlappingObstacle = false;
    let shaded = false;

    for (const obs of obstacles) {
      if (rectsOverlap(p.x, p.y, fp.w, fp.d, obs.x, obs.y, obs.widthM, obs.depthM, 0.03)) {
        overlappingObstacle = true;
      }
      if (shadowVec.isDay && obs.heightM > 0.45) {
        const sx = obs.x + shadowVec.dx * obs.heightM * 0.55;
        const sy = obs.y + shadowVec.dy * obs.heightM * 0.55;
        const sw = obs.widthM + Math.abs(shadowVec.dx * obs.heightM * 0.5);
        const sd = obs.depthM + Math.abs(shadowVec.dy * obs.heightM * 0.5);
        if (rectsOverlap(p.x, p.y, fp.w, fp.d, sx, sy, sw, sd, 0.08)) {
          shaded = true;
        }
      }
    }

    // Check shadows projected onto roof from nearby tall ground trees!
    if (shadowVec.isDay && groundTrees.length > 0) {
      const panelRoofZ = eaveZ + getRoofSurfaceDeltaZ(roof, p.x, p.y);
      const pWorldX = p.x - roof.lengthM / 2;
      const pWorldY = p.y - roof.widthM / 2;
      for (const gt of groundTrees) {
        const aboveRoof = gt.heightM - panelRoofZ;
        if (aboveRoof > 0.35) {
          const castDist = aboveRoof * 0.72;
          const shCenterX = gt.x + shadowVec.dx * castDist;
          const shCenterY = gt.y + shadowVec.dy * castDist;
          const shRadius = gt.crownM * 0.54;
          const dist = Math.hypot(pWorldX - shCenterX, pWorldY - shCenterY);
          if (dist < shRadius + Math.max(fp.w, fp.d) * 0.35) {
            shaded = true;
          }
        }
      }
    }

    let overlappingPanel = false;
    for (let j = 0; j < panels.length; j++) {
      if (i === j) continue;
      const other = panels[j];
      const ofp = getPanelFootprint(panelModel, other.orientation);
      if (rectsOverlap(p.x, p.y, fp.w, fp.d, other.x, other.y, ofp.w, ofp.d, 0.04)) {
        overlappingPanel = true;
        break;
      }
    }

    const hasConflict = outOfBounds || overlappingObstacle || overlappingPanel;
    if (hasConflict) conflictCount++;
    if (shaded && !hasConflict) shadedCount++;

    statuses[p.id] = {
      id: p.id,
      outOfBounds,
      overlappingObstacle,
      overlappingPanel,
      shaded,
    };
  }

  const validPanelCount = Math.max(0, panels.length - conflictCount);
  const totalKwp = Number(((panels.length * panelModel.watt) / 1000).toFixed(2));
  const coveredAreaM2 = Number((panels.length * panelModel.widthM * panelModel.heightM).toFixed(1));
  const roofAreaM2 = Number((roof.lengthM * roof.widthM).toFixed(1));
  const coveragePct = roofAreaM2 > 0 ? Math.min(100, Math.round((coveredAreaM2 / roofAreaM2) * 100)) : 0;
  const shadingLossPct =
    panels.length > 0 ? Math.min(35, Math.round((shadedCount / panels.length) * 24)) : 0;

  // Average daytime shading loss (08:30, 10:30, 13:00, 15:30) from trees & roof obstacles
  let dailyAvgShadingLossPct = shadingLossPct;
  if (panels.length > 0 && (obstacles.length > 0 || groundTrees.length > 0)) {
    const sampleHours = [8.5, 10.5, 13, 15.5];
    let totalSampleLoss = 0;
    for (const h of sampleHours) {
      const sv = getSunShadowVector(h, roof.direction);
      let sCount = 0;
      for (const p of panels) {
        const fp = getPanelFootprint(panelModel, p.orientation);
        let hit = false;
        for (const obs of obstacles) {
          if (obs.heightM > 0.45) {
            const sx = obs.x + sv.dx * obs.heightM * 0.55;
            const sy = obs.y + sv.dy * obs.heightM * 0.55;
            const sw = obs.widthM + Math.abs(sv.dx * obs.heightM * 0.5);
            const sd = obs.depthM + Math.abs(sv.dy * obs.heightM * 0.5);
            if (rectsOverlap(p.x, p.y, fp.w, fp.d, sx, sy, sw, sd, 0.08)) {
              hit = true;
              break;
            }
          }
        }
        if (!hit && groundTrees.length > 0) {
          const panelRoofZ = eaveZ + getRoofSurfaceDeltaZ(roof, p.x, p.y);
          const pWorldX = p.x - roof.lengthM / 2;
          const pWorldY = p.y - roof.widthM / 2;
          for (const gt of groundTrees) {
            const aboveRoof = gt.heightM - panelRoofZ;
            if (aboveRoof > 0.35) {
              const castDist = aboveRoof * 0.72;
              const shCenterX = gt.x + sv.dx * castDist;
              const shCenterY = gt.y + sv.dy * castDist;
              const shRadius = gt.crownM * 0.54;
              if (Math.hypot(pWorldX - shCenterX, pWorldY - shCenterY) < shRadius + Math.max(fp.w, fp.d) * 0.35) {
                hit = true;
                break;
              }
            }
          }
        }
        if (hit) sCount++;
      }
      totalSampleLoss += Math.min(35, (sCount / panels.length) * 24);
    }
    dailyAvgShadingLossPct = Math.round(totalSampleLoss / sampleHours.length);
  }

  return {
    statuses,
    validPanelCount,
    conflictCount,
    shadedCount,
    shadingLossPct,
    dailyAvgShadingLossPct,
    totalKwp,
    coveredAreaM2,
    roofAreaM2,
    coveragePct,
  };
}

export function autoFillRoofPanels(
  roof: RoofConfig,
  obstacles: PlacedObstacle[],
  panelModel: SolarPanelModel,
  orientation: PanelOrientation,
  maxPanels = 40,
): PlacedPanel[] {
  const fp = getPanelFootprint(panelModel, orientation);
  const marginX = roof.roofShape === "nhat" ? 0.65 : 0.35;
  const marginY = roof.roofShape === "nhat" ? 0.55 : 0.35;
  const gapX = 0.08;
  const gapY = 0.14;

  const usableW = roof.lengthM - marginX * 2;
  const usableD = roof.widthM - marginY * 2;
  if (usableW < fp.w || usableD < fp.d) return [];

  const cols = Math.floor((usableW + gapX) / (fp.w + gapX));
  const rows = Math.floor((usableD + gapY) / (fp.d + gapY));
  if (cols <= 0 || rows <= 0) return [];

  const gridW = cols * fp.w + (cols - 1) * gapX;
  const gridD = rows * fp.d + (rows - 1) * gapY;
  const startX = (roof.lengthM - gridW) / 2 + fp.w / 2;
  const startY = (roof.widthM - gridD) / 2 + fp.d / 2;

  const placed: PlacedPanel[] = [];
  let idx = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (placed.length >= maxPanels) break;
      const x = Number((startX + c * (fp.w + gapX)).toFixed(2));
      const y = Number((startY + r * (fp.d + gapY)).toFixed(2));
      const hitsObstacle = obstacles.some((obs) =>
        rectsOverlap(x, y, fp.w + 0.12, fp.d + 0.12, obs.x, obs.y, obs.widthM, obs.depthM, 0),
      );
      if (!hitsObstacle) {
        placed.push({
          id: `pv-${idx++}-${Date.now().toString(36)}`,
          x,
          y,
          orientation,
        });
      }
    }
  }
  return placed;
}

export function recommendInverter(totalKwp: number, batteryKwh: number, gridPhase: GridPhase = 1): InverterModel {
  const wantHybrid = batteryKwh > 0;
  const byType = INVERTER_CATALOG.filter((inv) => (wantHybrid ? inv.type === "hybrid" : inv.type === "ongrid"));
  const targetKw = Math.max(5, totalKwp * 0.86);
  // Prefer matching user's electrical phase if capacity allows
  const phasePool = byType.filter((inv) => inv.phase === gridPhase);
  const matchPhase = phasePool.find((inv) => inv.powerKw >= targetKw);
  if (matchPhase) return matchPhase;
  const matchAny = byType.find((inv) => inv.powerKw >= targetKw);
  return matchAny ?? byType[byType.length - 1];
}

export type DesignEconomicsInput = {
  roof: RoofConfig;
  panelCount: number;
  panelModel: SolarPanelModel;
  inverter: InverterModel;
  battery: BatteryPackModel;
  shadingLossPct: number;
  includeTwoWayMeter: boolean;
  monthlyBillVnd: number;
  electricityType: ElectricityType;
  daytimeRatioPct: number;
};

export type QuoteLineItem = {
  label: string;
  spec: string;
  amountVnd: number;
};

export type DaytimeScenarioResult = {
  ratioPct: number;
  label: string;
  monthlySavingsVnd: number;
  yearlySavingsVnd: number;
  autonomyPct: number;
  paybackYears: number | null;
  profit25YearsVnd: number;
};

export type DesignEconomicsResult = {
  totalKwp: number;
  effectiveSunHours: number;
  directionFactor: number;
  slopeFactor: number;
  shadingFactorPct: number;
  dailyKwh: number;
  monthlyKwh: number;
  yearlyKwh: number;
  lineItems: QuoteLineItem[];
  totalInvestmentVnd: number;
  estimatedRangeLowVnd: number;
  estimatedRangeHighVnd: number;
  monthlySavingsVnd: number;
  yearlySavingsVnd: number;
  autonomyPct: number;
  paybackYears: number | null;
  profit25YearsVnd: number;
  co2TonsPerYear: number;
  treesEquivalent: number;
  projection10Years: { year: number; annual: number; cumulative: number; net: number }[];
  daytimeScenarios: DaytimeScenarioResult[];
};

function evaluateUsageScenario(params: {
  ratioPct: number;
  label: string;
  dailyKwh: number;
  monthlyKwh: number;
  batteryKwh: number;
  totalInvestmentVnd: number;
  monthlyBillVnd: number;
  electricityType: ElectricityType;
}): DaytimeScenarioResult & {
  projection10Years: { year: number; annual: number; cumulative: number; net: number }[];
} {
  const {
    ratioPct,
    label,
    dailyKwh,
    monthlyKwh,
    batteryKwh,
    totalInvestmentVnd,
    monthlyBillVnd,
    electricityType,
  } = params;

  const vat = EVN_QD_2892.vatRate;
  const dayRatio = Math.min(0.85, Math.max(0.15, ratioPct / 100));
  const tiers = EVN_QD_2892.residentialTiers.map((t) => ({ maxKwh: t.maxKwh, price: t.price }));

  const customerMonthlyKwh =
    monthlyBillVnd > 0
      ? electricityType === "residential"
        ? residentialKwhFromBill(monthlyBillVnd, tiers, vat)
        : electricityType === "industrial"
          ? businessKwhFromBill(monthlyBillVnd, dayRatio, EVN_QD_2892.industrialLowVoltage, vat)
          : electricityType === "ev_charging"
            ? businessKwhFromBill(monthlyBillVnd, dayRatio, EVN_QD_2892.evChargingLowVoltage, vat)
            : businessKwhFromBill(monthlyBillVnd, dayRatio, EVN_QD_2892.businessLowVoltage, vat)
      : Math.max(monthlyKwh * 1.15, 300);

  const dailyLoad = customerMonthlyKwh / 30;
  const dailyDayLoad = dailyLoad * dayRatio;
  const dailyNightLoad = dailyLoad * (1 - dayRatio);
  const directDayUsed = Math.min(dailyKwh, dailyDayLoad);
  const surplusDay = Math.max(0, dailyKwh - directDayUsed);
  const usableBattery = batteryKwh * 0.9;
  const batteryDischarged = Math.min(surplusDay * 0.95, usableBattery, dailyNightLoad);
  const effectiveMonthlyOffsetKwh = Math.min(customerMonthlyKwh * 0.96, (directDayUsed + batteryDischarged) * 30);
  const autonomyPct =
    customerMonthlyKwh > 0
      ? Math.min(97, Math.round((effectiveMonthlyOffsetKwh / customerMonthlyKwh) * 100))
      : 0;

  let monthlySavingsVnd = 0;
  if (effectiveMonthlyOffsetKwh > 0) {
    if (electricityType === "residential") {
      const billBefore = residentialBillFromKwh(customerMonthlyKwh, tiers, vat);
      const billAfter = residentialBillFromKwh(Math.max(0, customerMonthlyKwh - effectiveMonthlyOffsetKwh), tiers, vat);
      monthlySavingsVnd = Math.round(Math.max(0, billBefore - billAfter));
    } else {
      const tariff =
        electricityType === "industrial"
          ? EVN_QD_2892.industrialLowVoltage
          : electricityType === "ev_charging"
            ? EVN_QD_2892.evChargingLowVoltage
            : EVN_QD_2892.businessLowVoltage;
      const peakWeight = batteryKwh >= 10 ? 0.5 : batteryKwh > 0 ? 0.4 : 0.25;
      const unitExVat = tariff.normal * (1 - peakWeight) + tariff.peak * peakWeight;
      monthlySavingsVnd = Math.round(effectiveMonthlyOffsetKwh * unitExVat * (1 + vat));
    }
  }

  const yearlySavingsVnd = monthlySavingsVnd * 12;

  let cumulative = 0;
  let paybackYears: number | null = null;
  let cum25 = 0;
  const projection10Years: { year: number; annual: number; cumulative: number; net: number }[] = [];

  if (yearlySavingsVnd > 0 && totalInvestmentVnd > 0) {
    for (let yr = 1; yr <= 25; yr++) {
      const annual = Math.round(yearlySavingsVnd * Math.pow(0.995, yr - 1) * Math.pow(1.04, yr - 1));
      const prev = cumulative;
      cumulative += annual;
      if (paybackYears === null && cumulative >= totalInvestmentVnd) {
        const frac = (totalInvestmentVnd - prev) / Math.max(annual, 1);
        paybackYears = Number((yr - 1 + Math.max(0, Math.min(1, frac))).toFixed(1));
      }
      if (yr <= 10) {
        projection10Years.push({
          year: yr,
          annual,
          cumulative,
          net: cumulative - totalInvestmentVnd,
        });
      }
      if (yr === 25) cum25 = cumulative;
    }
  }

  const profit25YearsVnd = cum25 > 0 ? cum25 - totalInvestmentVnd : 0;

  return {
    ratioPct,
    label,
    monthlySavingsVnd,
    yearlySavingsVnd,
    autonomyPct,
    paybackYears,
    profit25YearsVnd,
    projection10Years,
  };
}

export function calculateDesignEconomics(input: DesignEconomicsInput): DesignEconomicsResult {
  const {
    roof,
    panelCount,
    panelModel,
    inverter,
    battery,
    shadingLossPct,
    includeTwoWayMeter,
    monthlyBillVnd,
    electricityType,
    daytimeRatioPct,
  } = input;

  const totalKwp = Number(((panelCount * panelModel.watt) / 1000).toFixed(2));
  const roofMeta = ROOF_TYPES.find((r) => r.id === roof.roofType) ?? ROOF_TYPES[0];
  const shapeMeta = ROOF_SHAPES.find((s) => s.id === roof.roofShape) ?? ROOF_SHAPES[0];
  const regionMeta = REGION_ZONES.find((z) => z.id === roof.region) ?? REGION_ZONES[0];
  const dirMeta = DIRECTION_META[roof.direction];
  const slopeFactor = getSlopeYieldFactor(roof.slopeDeg);
  const shadingFactor = Math.max(0.65, 1 - shadingLossPct / 100);
  const effectiveSunHours = Number(
    (regionMeta.sunHours * dirMeta.yieldFactor * slopeFactor * shadingFactor).toFixed(2),
  );

  const dailyKwh = Number((totalKwp * effectiveSunHours).toFixed(1));
  const monthlyKwh = Math.round(dailyKwh * 30);
  const yearlyKwh = Math.round(dailyKwh * 365);

  const panelsCost = panelCount * panelModel.unitPriceVnd;
  const inverterCost = panelCount > 0 ? inverter.unitPriceVnd : 0;
  const batteryCost = battery.kwh > 0 ? battery.unitPriceVnd : 0;

  const isSteelFrame = roof.mountStyle === "steel_frame" || Boolean(roofMeta.forceSteelFrame);
  const baseRailPerKwp = 1_450_000;
  const steelFrameAddonPerKwp = roof.roofType === "san" ? 0 : isSteelFrame ? 1_250_000 : 0;
  const shapeAddonPerKwp =
    roof.roofShape === "thai" ? 350_000 : roof.roofShape === "nhat" ? 400_000 : roof.roofShape === "gable_2" ? 150_000 : 0;
  const reinforceAddonPerKwp = roof.roofCondition === "reinforce" ? 350_000 : 0;

  const mountingCost =
    panelCount > 0
      ? Math.round(
          totalKwp *
            (baseRailPerKwp +
              roofMeta.extraCostPerKwp +
              steelFrameAddonPerKwp +
              shapeAddonPerKwp +
              reinforceAddonPerKwp),
        )
      : 0;

  const auxElectricalCost =
    panelCount > 0 ? Math.round(4_200_000 + totalKwp * 200_000 + (battery.kwh > 0 ? 1_800_000 : 0)) : 0;

  const floorSurcharge = roof.floors >= 3 ? (roof.floors - 2) * 850_000 : 0;
  const installLaborCost =
    panelCount > 0 ? Math.round(Math.max(4_500_000, totalKwp * 1_150_000) + floorSurcharge) : 0;

  const meterCost = panelCount > 0 && includeTwoWayMeter ? 5_000_000 : 0;

  const lineItems: QuoteLineItem[] = [
    {
      label: `Tấm pin ${panelModel.brand} ${panelModel.watt}Wp`,
      spec: `${panelCount} tấm (${totalKwp.toFixed(2)} kWp) • BH ${panelModel.warrantyYears} năm`,
      amountVnd: panelsCost,
    },
    {
      label: `Biến tần ${inverter.brand} ${inverter.powerKw}kW (${inverter.phase} pha)`,
      spec: `${inverter.model} • BH ${inverter.warrantyYears} năm`,
      amountVnd: inverterCost,
    },
  ];

  if (battery.kwh > 0) {
    lineItems.push({
      label: `Pin lưu trữ ${battery.brand} ${battery.kwh} kWh`,
      spec: `${battery.model} (${battery.widthMm}×${battery.heightMm}×${battery.depthMm}mm)`,
      amountVnd: batteryCost,
    });
  }

  lineItems.push(
    {
      label: isSteelFrame
        ? `Khung giàn thép mạ kẽm & Ray nhôm (${roofMeta.shortLabel} • ${shapeMeta.shortLabel})`
        : `Hệ khung ray nhôm ốp sát (${roofMeta.shortLabel} • ${shapeMeta.shortLabel})`,
      spec: `Dốc ${roof.slopeDeg}° • Mái ${roof.lengthM}×${roof.widthM}m${roof.roofCondition === "reinforce" ? " • Có gia cố xà gồ" : ""}`,
      amountVnd: mountingCost,
    },
    {
      label: "Tủ điện AC/DC, chống sét SPD, cáp DC đỏ/đen & vật tư phụ",
      spec:
        battery.kwh > 0
          ? "Gồm ATS chuyển mạch <10ms & vật tư phụ 200k/kWp"
          : "Gồm CB chống sét & vật tư phụ 200k/kWp",
      amountVnd: auxElectricalCost,
    },
    {
      label: `Thi công lắp đặt, vận chuyển & nghiệm thu (Nhà ${roof.floors} tầng)`,
      spec:
        roof.floors >= 3
          ? `Gồm phụ phí tời kéo thiết bị lên tầng ${roof.floors}`
          : "Thi công trọn gói chuẩn an toàn điện",
      amountVnd: installLaborCost,
    },
  );

  if (includeTwoWayMeter && panelCount > 0) {
    lineItems.push({
      label: `Lắp đặt & kiểm định đồng hồ 2 chiều EVN (${roof.gridPhase} pha)`,
      spec: "Hồ sơ đấu nối & kiểm định đồng hồ EVN",
      amountVnd: meterCost,
    });
  }

  const totalInvestmentVnd = lineItems.reduce((sum, item) => sum + item.amountVnd, 0);
  const estimatedRangeLowVnd =
    totalInvestmentVnd > 0 ? Math.round((totalInvestmentVnd * 0.95) / 1_000_000) * 1_000_000 : 0;
  const estimatedRangeHighVnd =
    totalInvestmentVnd > 0 ? Math.round((totalInvestmentVnd * 1.05) / 1_000_000) * 1_000_000 : 0;

  const activeScenario = evaluateUsageScenario({
    ratioPct: daytimeRatioPct,
    label: `Hiện tại (${daytimeRatioPct}%)`,
    dailyKwh,
    monthlyKwh,
    batteryKwh: battery.kwh,
    totalInvestmentVnd,
    monthlyBillVnd,
    electricityType,
  });

  const daytimeScenarios: DaytimeScenarioResult[] = [
    { ratioPct: 30, label: "Ít dùng ban ngày (30%)" },
    { ratioPct: 50, label: "Cân bằng ngày/đêm (50%)" },
    { ratioPct: 70, label: "Dùng nhiều ban ngày (70%)" },
  ].map((s) => {
    const res = evaluateUsageScenario({
      ratioPct: s.ratioPct,
      label: s.label,
      dailyKwh,
      monthlyKwh,
      batteryKwh: battery.kwh,
      totalInvestmentVnd,
      monthlyBillVnd,
      electricityType,
    });
    return {
      ratioPct: res.ratioPct,
      label: res.label,
      monthlySavingsVnd: res.monthlySavingsVnd,
      yearlySavingsVnd: res.yearlySavingsVnd,
      autonomyPct: res.autonomyPct,
      paybackYears: res.paybackYears,
      profit25YearsVnd: res.profit25YearsVnd,
    };
  });

  const co2TonsPerYear = Number(((yearlyKwh * 0.6766) / 1000).toFixed(2));
  const treesEquivalent = Math.round(co2TonsPerYear * 46);

  return {
    totalKwp,
    effectiveSunHours,
    directionFactor: dirMeta.yieldFactor,
    slopeFactor,
    shadingFactorPct: Math.round(shadingFactor * 100),
    dailyKwh,
    monthlyKwh,
    yearlyKwh,
    lineItems,
    totalInvestmentVnd,
    estimatedRangeLowVnd,
    estimatedRangeHighVnd,
    monthlySavingsVnd: activeScenario.monthlySavingsVnd,
    yearlySavingsVnd: activeScenario.yearlySavingsVnd,
    autonomyPct: activeScenario.autonomyPct,
    paybackYears: activeScenario.paybackYears,
    profit25YearsVnd: activeScenario.profit25YearsVnd,
    co2TonsPerYear,
    treesEquivalent,
    projection10Years: activeScenario.projection10Years,
    daytimeScenarios,
  };
}
