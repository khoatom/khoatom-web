"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  Compass,
  Eye,
  LayoutGrid,
  Maximize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  clampEquipment3D,
  clampOutsideHouse,
  DIRECTION_META,
  getEquipmentExteriorMargin,
  getEquipmentHeightRange,
  getPanelFootprint,
  getRoofSurfaceDeltaZ,
  getSunShadowVector,
  ROOF_SHAPES,
  type BatteryPackModel,
  type EquipmentKey,
  type EquipmentPositions,
  type InverterModel,
  type LayoutAnalysis,
  type PlacedGroundTree,
  type PlacedObstacle,
  type PlacedPanel,
  type RoofConfig,
  type SolarPanelModel,
} from "@/lib/solar-roof-catalog";

export type SelectedItem =
  | { kind: "panel"; id: string }
  | { kind: "obstacle"; id: string }
  | { kind: "ground_tree"; id: string }
  | { kind: "equipment"; key: EquipmentKey }
  | null;

export type PowerFlowState = {
  solarKw: number;
  loadKw: number;
  batteryKw: number; // + charging (Inverter -> Battery), - discharging (Battery -> Inverter)
  gridKw: number; // + importing (EVN -> Meter -> Inverter)
  batterySocPct: number;
  gridOutage: boolean;
  houseBlackout: boolean;
};

export type SolarRoof3DCanvasHandle = {
  captureSnapshot: () => string | null;
  setPresetView: (preset: "iso" | "top" | "equipment") => void;
};

type Vec3 = { x: number; y: number; z: number };

type CameraBasis = {
  camPos: Vec3;
  forward: Vec3;
  right: Vec3;
  up: Vec3;
  focal: number;
  cx: number;
  cy: number;
};

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function scale(a: Vec3, s: number): Vec3 {
  return { x: a.x * s, y: a.y * s, z: a.z * s };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function normalize(a: Vec3): Vec3 {
  const len = Math.hypot(a.x, a.y, a.z) || 1;
  return { x: a.x / len, y: a.y / len, z: a.z / len };
}

function projectPoint(p: Vec3, cam: CameraBasis): { x: number; y: number; z: number } {
  const v = sub(p, cam.camPos);
  const cz = dot(v, cam.forward);
  const rx = dot(v, cam.right);
  const ry = dot(v, cam.up);
  const s = cam.focal / Math.max(0.8, cz);
  return {
    x: cam.cx + rx * s,
    y: cam.cy - ry * s,
    z: cz,
  };
}

function getEaveZ(roof: RoofConfig): number {
  if (roof.roofType === "san") return 3.05;
  return Math.max(2.95, roof.floors * 2.95);
}

function roofLocalToWorld(roof: RoofConfig, rx: number, ry: number, extraZ = 0): Vec3 {
  const eaveZ = getEaveZ(roof);
  const wx = rx - roof.lengthM / 2;
  const wy = ry - roof.widthM / 2;
  const wz = eaveZ + getRoofSurfaceDeltaZ(roof, rx, ry) + extraZ;
  return { x: wx, y: wy, z: wz };
}

/** Exact 3D Ray-vs-AABB occlusion test: returns true if the solid house body sits between camPos and targetPt */
function isPointOccludedByHouse(camPos: Vec3, targetPt: Vec3, roof: RoofConfig): boolean {
  if (roof.roofType === "san") return false;
  const hl = roof.lengthM / 2 - 0.06;
  const hw = roof.widthM / 2 - 0.06;
  const maxZ = getEaveZ(roof) - 0.05;
  const d = sub(targetPt, camPos);

  let tMin = 0.01;
  let tMax = 0.97;

  const axes: [number, number, number, number][] = [
    [camPos.x, d.x, -hl, hl],
    [camPos.y, d.y, -hw, hw],
    [camPos.z, d.z, 0.02, maxZ],
  ];

  for (const [o, dir, bMin, bMax] of axes) {
    if (Math.abs(dir) < 1e-6) {
      if (o < bMin || o > bMax) return false;
    } else {
      let t1 = (bMin - o) / dir;
      let t2 = (bMax - o) / dir;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return false;
    }
  }
  return tMax > tMin;
}

/** Route any 2D horizontal cable cleanly AROUND the exterior of the house (never cutting inside!) */
function routeExteriorPoints(a: Vec3, b: Vec3, roof: RoofConfig): Vec3[] {
  if (roof.roofType === "san") return [a, b];
  const hl = roof.lengthM / 2 + 0.14;
  const hw = roof.widthM / 2 + 0.14;

  // Check if segment A->B intersects the house interior rectangle [-hl, +hl] x [-hw, +hw]
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let tMin = 0.02;
  let tMax = 0.98;
  let hits = true;

  for (const [o, dir, bMin, bMax] of [
    [a.x, dx, -hl, hl],
    [a.y, dy, -hw, hw],
  ] as [number, number, number, number][]) {
    if (Math.abs(dir) < 1e-6) {
      if (o <= bMin || o >= bMax) {
        hits = false;
        break;
      }
    } else {
      let t1 = (bMin - o) / dir;
      let t2 = (bMax - o) / dir;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin >= tMax) {
        hits = false;
        break;
      }
    }
  }

  if (!hits) return [a, b];

  // Pick shortest exterior corner detour outside the house walls
  const ox = roof.lengthM / 2 + 0.34;
  const oy = roof.widthM / 2 + 0.34;
  const corners: [number, number][] = [
    [ox, oy],
    [ox, -oy],
    [-ox, oy],
    [-ox, -oy],
  ];
  let bestCorner = corners[0];
  let bestLen = Infinity;
  for (const c of corners) {
    const len = Math.hypot(a.x - c[0], a.y - c[1]) + Math.hypot(b.x - c[0], b.y - c[1]);
    if (len < bestLen) {
      bestLen = len;
      bestCorner = c;
    }
  }
  const midZ = (a.z + b.z) / 2;
  return [a, { x: bestCorner[0], y: bestCorner[1], z: midZ }, b];
}

function raycastToVerticalWall(
  screenX: number,
  screenY: number,
  cam: CameraBasis,
  roof: RoofConfig,
  margin: number,
): Vec3 | null {
  if (roof.roofType === "san") return null;
  const rayDir = normalize(
    add(
      add(scale(cam.forward, cam.focal), scale(cam.right, screenX - cam.cx)),
      scale(cam.up, -(screenY - cam.cy)),
    ),
  );
  const hl = roof.lengthM / 2 + margin;
  const hw = roof.widthM / 2 + margin;
  const maxH = getEaveZ(roof);

  type WallPlane = { normal: Vec3; p0: Vec3; checkBounds: (h: Vec3) => boolean };
  const planes: WallPlane[] = [
    { normal: { x: 1, y: 0, z: 0 }, p0: { x: hl, y: 0, z: 0 }, checkBounds: (h) => Math.abs(h.y) <= hw + 0.15 },
    { normal: { x: -1, y: 0, z: 0 }, p0: { x: -hl, y: 0, z: 0 }, checkBounds: (h) => Math.abs(h.y) <= hw + 0.15 },
    { normal: { x: 0, y: 1, z: 0 }, p0: { x: 0, y: hw, z: 0 }, checkBounds: (h) => Math.abs(h.x) <= hl + 0.15 },
    { normal: { x: 0, y: -1, z: 0 }, p0: { x: 0, y: -hw, z: 0 }, checkBounds: (h) => Math.abs(h.x) <= hl + 0.15 },
  ];

  let bestHit: Vec3 | null = null;
  let bestT = Infinity;

  for (const pl of planes) {
    // Only consider exterior faces turned toward the camera
    const denom = dot(rayDir, pl.normal);
    if (denom >= -1e-4) continue;
    const t = dot(sub(pl.p0, cam.camPos), pl.normal) / denom;
    if (t <= 0 || t >= bestT) continue;
    const hit = add(cam.camPos, scale(rayDir, t));
    if (hit.z >= 0.02 && hit.z <= maxH - 0.1 && pl.checkBounds(hit)) {
      bestT = t;
      bestHit = hit;
    }
  }
  return bestHit;
}

function raycastToHorizontalPlane(
  screenX: number,
  screenY: number,
  cam: CameraBasis,
  planeZ = 0,
): { x: number; y: number } | null {
  const rayDir = normalize(
    add(
      add(scale(cam.forward, cam.focal), scale(cam.right, screenX - cam.cx)),
      scale(cam.up, -(screenY - cam.cy)),
    ),
  );
  if (Math.abs(rayDir.z) < 1e-4) return null;
  const t = (planeZ - cam.camPos.z) / rayDir.z;
  if (t <= 0) return null;
  const hit = add(cam.camPos, scale(rayDir, t));
  return { x: hit.x, y: hit.y };
}

function raycastToRoof(
  screenX: number,
  screenY: number,
  cam: CameraBasis,
  roof: RoofConfig,
  extraZ = 0,
): { rx: number; ry: number } | null {
  const rayDir = normalize(
    add(
      add(scale(cam.forward, cam.focal), scale(cam.right, screenX - cam.cx)),
      scale(cam.up, -(screenY - cam.cy)),
    ),
  );
  const eaveZ = getEaveZ(roof);

  if (roof.roofType === "san" || roof.roofShape === "mono_1") {
    const slopeRad = (roof.slopeDeg * Math.PI) / 180;
    const p0: Vec3 = { x: 0, y: roof.widthM / 2, z: eaveZ + extraZ };
    const normal = normalize({ x: 0, y: Math.sin(slopeRad), z: Math.cos(slopeRad) });
    const denom = dot(rayDir, normal);
    if (Math.abs(denom) < 1e-4) return null;
    const t = dot(sub(p0, cam.camPos), normal) / denom;
    if (t <= 0) return null;
    const hit = add(cam.camPos, scale(rayDir, t));
    return { rx: hit.x + roof.lengthM / 2, ry: hit.y + roof.widthM / 2 };
  }

  const midRise = getRoofSurfaceDeltaZ(roof, roof.lengthM / 2, roof.widthM / 2) * 0.5;
  const pPlane: Vec3 = { x: 0, y: 0, z: eaveZ + midRise + extraZ };
  const nUp: Vec3 = { x: 0, y: 0, z: 1 };
  const denom = dot(rayDir, nUp);
  if (Math.abs(denom) < 1e-4) return null;
  let t = dot(sub(pPlane, cam.camPos), nUp) / denom;
  if (t <= 0) return null;
  for (let iter = 0; iter < 3; iter++) {
    const h = add(cam.camPos, scale(rayDir, t));
    const rx = h.x + roof.lengthM / 2;
    const ry = h.y + roof.widthM / 2;
    const targetZ = eaveZ + getRoofSurfaceDeltaZ(roof, rx, ry) + extraZ;
    const errZ = targetZ - h.z;
    t += errZ / rayDir.z;
  }
  const hit = add(cam.camPos, scale(rayDir, t));
  return { rx: hit.x + roof.lengthM / 2, ry: hit.y + roof.widthM / 2 };
}

function snapValue(val: number, step = 0.15): number {
  return Number((Math.round(val / step) * step).toFixed(2));
}

function drawRoundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  pts: { x: number; y: number }[],
  fill: string | CanvasGradient | null,
  stroke?: string,
  lineWidth = 1,
) {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

type RenderBoxOpts = {
  center: Vec3;
  sizeX: number;
  sizeY: number;
  sizeZ: number;
  topColor: string;
  frontColor: string;
  sideColor: string;
  strokeColor?: string;
  lineWidth?: number;
};

function drawBox3D(ctx: CanvasRenderingContext2D, cam: CameraBasis, opts: RenderBoxOpts) {
  const {
    center,
    sizeX,
    sizeY,
    sizeZ,
    topColor,
    frontColor,
    sideColor,
    strokeColor = "rgba(15,23,42,0.22)",
    lineWidth = 1,
  } = opts;
  const hx = sizeX / 2;
  const hy = sizeY / 2;
  const z0 = center.z;
  const z1 = center.z + sizeZ;

  const corners: Vec3[] = [
    { x: center.x - hx, y: center.y - hy, z: z0 },
    { x: center.x + hx, y: center.y - hy, z: z0 },
    { x: center.x + hx, y: center.y + hy, z: z0 },
    { x: center.x - hx, y: center.y + hy, z: z0 },
    { x: center.x - hx, y: center.y - hy, z: z1 },
    { x: center.x + hx, y: center.y - hy, z: z1 },
    { x: center.x + hx, y: center.y + hy, z: z1 },
    { x: center.x - hx, y: center.y + hy, z: z1 },
  ];
  const proj = corners.map((c) => projectPoint(c, cam));

  const faces: { indices: number[]; color: string; normal: Vec3 }[] = [
    { indices: [3, 2, 6, 7], color: frontColor, normal: { x: 0, y: 1, z: 0 } },
    { indices: [0, 1, 5, 4], color: frontColor, normal: { x: 0, y: -1, z: 0 } },
    { indices: [1, 2, 6, 5], color: sideColor, normal: { x: 1, y: 0, z: 0 } },
    { indices: [0, 3, 7, 4], color: sideColor, normal: { x: -1, y: 0, z: 0 } },
    { indices: [4, 5, 6, 7], color: topColor, normal: { x: 0, y: 0, z: 1 } },
  ];

  const visible = faces
    .map((f) => {
      const avgZ = f.indices.reduce((sum, idx) => sum + proj[idx].z, 0) / 4;
      const faceCenter = f.indices.reduce(
        (acc, idx) => ({
          x: acc.x + corners[idx].x / 4,
          y: acc.y + corners[idx].y / 4,
          z: acc.z + corners[idx].z / 4,
        }),
        { x: 0, y: 0, z: 0 },
      );
      const toCam = sub(cam.camPos, faceCenter);
      return { ...f, avgZ, facing: dot(toCam, f.normal) > 0 };
    })
    .filter((f) => f.facing)
    .sort((a, b) => b.avgZ - a.avgZ);

  for (const f of visible) {
    drawPolygon(
      ctx,
      f.indices.map((idx) => proj[idx]),
      f.color,
      strokeColor,
      lineWidth,
    );
  }
}

function getSunWorldPos(hour: number, roof: RoofConfig, eaveZ: number): Vec3 {
  const sunT = Math.max(0, Math.min(1, (hour - 6) / 12));
  const elevDeg = Math.max(4, Math.sin(sunT * Math.PI) * 76);
  const sunAzDeg = 90 + sunT * 180;
  const relRad = ((sunAzDeg - DIRECTION_META[roof.direction].azimuthDeg) * Math.PI) / 180;
  const elevRad = (elevDeg * Math.PI) / 180;
  const sunDist = Math.max(roof.lengthM, roof.widthM) * 1.45 + 12.5;
  return {
    x: Math.sin(relRad) * Math.cos(elevRad) * sunDist,
    y: -Math.cos(relRad) * Math.cos(elevRad) * sunDist,
    z: eaveZ + Math.sin(elevRad) * sunDist * 0.85,
  };
}

export const SolarRoof3DCanvas = forwardRef<
  SolarRoof3DCanvasHandle,
  {
    roof: RoofConfig;
    panels: PlacedPanel[];
    obstacles: PlacedObstacle[];
    groundTrees: PlacedGroundTree[];
    equipmentPos: EquipmentPositions;
    panelModel: SolarPanelModel;
    inverter: InverterModel;
    battery: BatteryPackModel;
    analysis: LayoutAnalysis;
    selected: SelectedItem;
    simHour: number;
    isPlaying24h: boolean;
    showWiring: boolean;
    powerFlow: PowerFlowState;
    onSelect: (sel: SelectedItem) => void;
    onMovePanel: (id: string, x: number, y: number) => void;
    onMoveObstacle: (id: string, x: number, y: number) => void;
    onMoveGroundTree: (id: string, x: number, y: number) => void;
    onMoveEquipment: (key: EquipmentKey, x: number, y: number, z: number) => void;
  }
>(function SolarRoof3DCanvas(
  {
    roof,
    panels,
    obstacles,
    groundTrees,
    equipmentPos,
    panelModel,
    inverter,
    battery,
    analysis,
    selected,
    simHour,
    isPlaying24h,
    showWiring,
    powerFlow,
    onSelect,
    onMovePanel,
    onMoveObstacle,
    onMoveGroundTree,
    onMoveEquipment,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [yaw, setYaw] = useState<number>(0.72);
  const [pitch, setPitch] = useState<number>(0.54);
  const [zoom, setZoom] = useState<number>(0.94);
  const [hoverMode, setHoverMode] = useState<"orbit" | "grab" | "grabbing">("orbit");

  const dragRef = useRef<
    | { mode: "orbit"; startX: number; startY: number; startYaw: number; startPitch: number }
    | { mode: "panel"; id: string; offsetX: number; offsetY: number }
    | { mode: "obstacle"; id: string; offsetX: number; offsetY: number }
    | { mode: "ground_tree"; id: string; offsetX: number; offsetY: number }
    | { mode: "equipment"; key: EquipmentKey; offsetX: number; offsetY: number }
    | null
  >(null);

  const buildCamera = useCallback(
    (width: number, height: number): CameraBasis => {
      const eaveZ = getEaveZ(roof);
      const peakRise = getRoofSurfaceDeltaZ(roof, roof.lengthM / 2, roof.widthM / 2);
      const target: Vec3 = {
        x: 1.2,
        y: 0.2,
        z: eaveZ * 0.55 + peakRise * 0.35,
      };
      const maxDim = Math.max(roof.lengthM + 5.2, roof.widthM + 4.0, eaveZ + peakRise) + 5.8;
      const dist = (maxDim * 1.92) / Math.max(0.55, Math.min(2.2, zoom));

      const camPos: Vec3 = {
        x: target.x + dist * Math.cos(pitch) * Math.sin(yaw),
        y: target.y + dist * Math.cos(pitch) * Math.cos(yaw),
        z: target.z + dist * Math.sin(pitch),
      };
      const forward = normalize(sub(target, camPos));
      const worldUp: Vec3 = { x: 0, y: 0, z: 1 };
      let right = cross(forward, worldUp);
      if (Math.hypot(right.x, right.y, right.z) < 1e-4) {
        right = { x: 1, y: 0, z: 0 };
      } else {
        right = normalize(right);
      }
      const up = cross(right, forward);
      const focal = Math.min(width, height) * 1.15;
      return {
        camPos,
        forward,
        right,
        up,
        focal,
        cx: width * 0.48,
        cy: height * 0.54,
      };
    },
    [roof, yaw, pitch, zoom],
  );

  useImperativeHandle(
    ref,
    () => ({
      captureSnapshot: () => {
        const canvas = canvasRef.current;
        if (!canvas) return null;
        try {
          return canvas.toDataURL("image/png");
        } catch {
          return null;
        }
      },
      setPresetView: (preset) => {
        if (preset === "iso") {
          setYaw(0.72);
          setPitch(0.54);
          setZoom(0.94);
        } else if (preset === "top") {
          setYaw(0.0);
          setPitch(1.48);
          setZoom(1.0);
        } else {
          setYaw(1.32);
          setPitch(0.32);
          setZoom(1.15);
        }
      },
    }),
    [],
  );

  const drawScene = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, animPhase: number) => {
      const cam = buildCamera(width, height);
      const isNight = simHour < 5.8 || simHour >= 18.4;
      const isGolden = (simHour >= 5.8 && simHour <= 8.2) || (simHour >= 16.0 && simHour < 18.4);
      const eaveZ = getEaveZ(roof);
      const isSteelFrame = roof.mountStyle === "steel_frame" || roof.roofType === "san";
      const panelLiftZ = roof.roofType === "san" ? 0.14 : isSteelFrame ? 0.72 : 0.14;
      const shadowVec = getSunShadowVector(simHour, roof.direction);

      // 1. Dynamic 24h Sky Background
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      if (isNight) {
        sky.addColorStop(0, "#050d1e");
        sky.addColorStop(0.55, "#0f2140");
        sky.addColorStop(1, "#1e293b");
      } else if (isGolden) {
        sky.addColorStop(0, "#1e3a8a");
        sky.addColorStop(0.5, "#60a5fa");
        sky.addColorStop(1, "#fed7aa");
      } else {
        sky.addColorStop(0, "#0284c7");
        sky.addColorStop(0.55, "#bae6fd");
        sky.addColorStop(1, "#eef6ff");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // 1B. Sun Path Arc Trajectory (06:00 -> 18:00) & Clean Sun Orb
      ctx.save();
      const arcPoints: { x: number; y: number; z: number }[] = [];
      for (let h = 6; h <= 18; h += 0.5) {
        arcPoints.push(projectPoint(getSunWorldPos(h, roof, eaveZ), cam));
      }
      ctx.strokeStyle = isNight ? "rgba(251,191,36,0.18)" : "rgba(251,191,36,0.55)";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      let started = false;
      for (const ap of arcPoints) {
        if (ap.z > 1) {
          if (!started) {
            ctx.moveTo(ap.x, ap.y);
            started = true;
          } else {
            ctx.lineTo(ap.x, ap.y);
          }
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = "700 9.5px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const hr of [6, 9, 12, 15, 18]) {
        const pt = projectPoint(getSunWorldPos(hr, roof, eaveZ), cam);
        if (pt.z > 1 && pt.y > 12 && pt.y < height - 40) {
          ctx.fillStyle = isNight ? "rgba(253,224,71,0.45)" : "rgba(180,83,9,0.85)";
          ctx.fillText(`${String(hr).padStart(2, "0")}h`, pt.x, pt.y - 12);
        }
      }
      ctx.restore();

      if (isNight) {
        ctx.fillStyle = "rgba(255,255,255,0.68)";
        for (let i = 0; i < 28; i++) {
          const sx = ((i * 97) % Math.max(100, Math.floor(width))) + 10;
          const sy = ((i * 53) % Math.max(80, Math.floor(height * 0.42))) + 10;
          ctx.beginPath();
          ctx.arc(sx, sy, (i % 2) + 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const sunWorld = getSunWorldPos(simHour, roof, eaveZ);
        const sunProj = projectPoint(sunWorld, cam);
        if (sunProj.z > 1) {
          const glow = ctx.createRadialGradient(sunProj.x, sunProj.y, 4, sunProj.x, sunProj.y, 44);
          glow.addColorStop(0, "rgba(254, 240, 138, 0.98)");
          glow.addColorStop(0.38, "rgba(251, 191, 36, 0.55)");
          glow.addColorStop(1, "rgba(251, 191, 36, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(sunProj.x, sunProj.y, 44, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(sunProj.x, sunProj.y, 13, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Ground Yard & Courtyard Concrete Pad
      const hl = roof.lengthM / 2;
      const hw = roof.widthM / 2;
      const yardLeft = -hl - 6.2;
      const yardRight = hl + 7.8;
      const yardBack = -Math.max(hw + 4.8, 6.2);
      const yardFront = Math.max(hw + 4.8, 6.2);

      drawPolygon(
        ctx,
        [
          { x: yardLeft, y: yardBack, z: 0 },
          { x: yardRight, y: yardBack, z: 0 },
          { x: yardRight, y: yardFront, z: 0 },
          { x: yardLeft, y: yardFront, z: 0 },
        ].map((p) => projectPoint(p, cam)),
        isNight ? "#1e293b" : "#d9e7d1",
        isNight ? "rgba(148,163,184,0.25)" : "rgba(100,116,139,0.28)",
        1.2,
      );

      drawPolygon(
        ctx,
        [
          { x: -hl - 1.2, y: -Math.max(hw + 1.2, 3.8), z: 0.02 },
          { x: hl + 4.2, y: -Math.max(hw + 1.2, 3.8), z: 0.02 },
          { x: hl + 4.2, y: Math.max(hw + 1.5, 4.1), z: 0.02 },
          { x: -hl - 1.2, y: Math.max(hw + 1.5, 4.1), z: 0.02 },
        ].map((p) => projectPoint(p, cam)),
        isNight ? "#334155" : "#e2e8f0",
        "rgba(100,116,139,0.32)",
        1,
      );

      // Ground Shadows cast by Ground Trees onto the Yard
      if (shadowVec.isDay) {
        for (const gt of groundTrees) {
          const sx = gt.x + shadowVec.dx * gt.heightM * 0.52;
          const sy = gt.y + shadowVec.dy * gt.heightM * 0.52;
          const r = gt.crownM * 0.52;
          const shPoly: { x: number; y: number }[] = [];
          for (let a = 0; a < 10; a++) {
            const ang = (a / 10) * Math.PI * 2;
            shPoly.push(
              projectPoint(
                { x: sx + Math.cos(ang) * r * 1.15, y: sy + Math.sin(ang) * r * 0.9, z: 0.03 },
                cam,
              ),
            );
          }
          drawPolygon(ctx, shPoly, "rgba(15,23,42,0.22)");
        }
      }

      // 3. Compass Ring Labels outside yard perimeter
      const compassRx = hl + 6.9;
      const compassRy = Math.max(hw + 4.6, 6.5);
      const facingDeg = DIRECTION_META[roof.direction].azimuthDeg;
      const cardinals: { label: string; az: number; color: string }[] = [
        { label: "BẮC (N)", az: 0, color: "#ef4444" },
        { label: "ĐÔNG (E)", az: 90, color: "#0284c7" },
        { label: "NAM (S)", az: 180, color: "#16a34a" },
        { label: "TÂY (W)", az: 270, color: "#d97706" },
      ];
      ctx.font = "700 10px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const c of cardinals) {
        const rel = ((c.az - facingDeg) * Math.PI) / 180;
        const pt = projectPoint(
          { x: 0.8 + Math.sin(rel) * compassRx, y: -Math.cos(rel) * compassRy, z: 0.05 },
          cam,
        );
        ctx.fillStyle = isNight ? "rgba(15,23,42,0.85)" : "rgba(255,255,255,0.92)";
        drawRoundRectPath(ctx, pt.x - 27, pt.y - 9, 54, 18, 9);
        ctx.fill();
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = c.color;
        ctx.fillText(c.label, pt.x, pt.y);
      }

      // =========================================================================
      // UNIFIED 3D DEPTH-SORTED SCENE QUEUE FOR REALISTIC 360° OCCLUSION
      // Every wall, roof assembly, ground tree, equipment unit & cable segment
      // is sorted back-to-front in true 3D camera space!
      // =========================================================================
      type SceneItem = { depth: number; draw: () => void };
      const sceneQueue: SceneItem[] = [];

      const drawBadge = (worldPos: Vec3, bg: string, text: string, isHighlighted = false) => {
        const pt = projectPoint(worldPos, cam);
        ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const w = ctx.measureText(text).width + 14;
        ctx.fillStyle = bg;
        drawRoundRectPath(ctx, pt.x - w / 2, pt.y - 10, w, 20, 6);
        ctx.fill();
        ctx.strokeStyle = isHighlighted ? "#38bdf8" : "rgba(255,255,255,0.5)";
        ctx.lineWidth = isHighlighted ? 2.2 : 1;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.fillText(text, pt.x, pt.y + 0.5);
      };

      const effectiveShape = roof.roofType === "san" ? "mono_1" : roof.roofShape;
      const backZ = eaveZ + getRoofSurfaceDeltaZ(roof, 0, 0);
      const ridgeZ = eaveZ + getRoofSurfaceDeltaZ(roof, roof.lengthM / 2, roof.widthM / 2);
      const eqSpreadY = Math.max(hw * 0.72, 2.2);

      // A. House Structure (Walls + Roof Assembly pushed into unified sceneQueue)
      const houseCoreDepth = projectPoint({ x: 0, y: 0, z: eaveZ * 0.45 }, cam).z;
      const drawHouseAndRoof = () => {
        if (roof.roofType === "san") {
          const colCoords: [number, number][] = [
            [-hl + 0.25, -hw + 0.25],
            [0, -hw + 0.25],
            [hl - 0.25, -hw + 0.25],
            [-hl + 0.25, hw - 0.25],
            [0, hw - 0.25],
            [hl - 0.25, hw - 0.25],
          ];
          const sortedCols = colCoords
            .map(([cx, cy]) => ({ cx, cy, z: projectPoint({ x: cx, y: cy, z: eaveZ * 0.5 }, cam).z }))
            .sort((a, b) => b.z - a.z);
          for (const col of sortedCols) {
            const topZ = eaveZ + getRoofSurfaceDeltaZ(roof, col.cx + hl, col.cy + hw);
            drawBox3D(ctx, cam, {
              center: { x: col.cx, y: col.cy, z: 0 },
              sizeX: 0.16,
              sizeY: 0.16,
              sizeZ: topZ,
              topColor: "#94a3b8",
              frontColor: "#64748b",
              sideColor: "#475569",
            });
          }
          drawBox3D(ctx, cam, {
            center: { x: hl - 0.12, y: 0, z: 0 },
            sizeX: 0.24,
            sizeY: eqSpreadY * 2 + 1.5,
            sizeZ: 2.45,
            topColor: "#cbd5e1",
            frontColor: isNight ? "#475569" : "#e2e8f0",
            sideColor: isNight ? "#334155" : "#cbd5e1",
          });
        } else {
          const rightSidePts: Vec3[] =
            effectiveShape === "gable_2" || effectiveShape === "thai"
              ? [
                  { x: hl, y: -hw, z: 0 },
                  { x: hl, y: hw, z: 0 },
                  { x: hl, y: hw, z: eaveZ },
                  { x: hl, y: 0, z: ridgeZ },
                  { x: hl, y: -hw, z: eaveZ },
                ]
              : effectiveShape === "nhat"
                ? [
                    { x: hl, y: -hw, z: 0 },
                    { x: hl, y: hw, z: 0 },
                    { x: hl, y: hw, z: eaveZ },
                    { x: hl, y: -hw, z: eaveZ },
                  ]
                : [
                    { x: hl, y: -hw, z: 0 },
                    { x: hl, y: hw, z: 0 },
                    { x: hl, y: hw, z: eaveZ },
                    { x: hl, y: -hw, z: backZ },
                  ];

          const leftSidePts: Vec3[] = rightSidePts.map((p) => ({ x: -hl, y: p.y, z: p.z }));
          const backTopZ = effectiveShape === "mono_1" ? backZ : eaveZ;

          const walls: { pts: Vec3[]; fill: string; normal: Vec3 }[] = [
            {
              pts: [
                { x: -hl, y: hw, z: 0 },
                { x: hl, y: hw, z: 0 },
                { x: hl, y: hw, z: eaveZ },
                { x: -hl, y: hw, z: eaveZ },
              ],
              fill: isNight ? "#334155" : "#f8fafc",
              normal: { x: 0, y: 1, z: 0 },
            },
            {
              pts: [
                { x: -hl, y: -hw, z: 0 },
                { x: hl, y: -hw, z: 0 },
                { x: hl, y: -hw, z: backTopZ },
                { x: -hl, y: -hw, z: backTopZ },
              ],
              fill: isNight ? "#1e293b" : "#e2e8f0",
              normal: { x: 0, y: -1, z: 0 },
            },
            {
              pts: rightSidePts,
              fill: isNight ? "#293548" : "#edf2f7",
              normal: { x: 1, y: 0, z: 0 },
            },
            {
              pts: leftSidePts,
              fill: isNight ? "#243044" : "#e5ebf3",
              normal: { x: -1, y: 0, z: 0 },
            },
          ];

          const visibleWalls = walls
            .map((w) => {
              const proj = w.pts.map((p) => projectPoint(p, cam));
              const n = w.pts.length;
              const center = w.pts.reduce(
                (acc, p) => ({ x: acc.x + p.x / n, y: acc.y + p.y / n, z: acc.z + p.z / n }),
                { x: 0, y: 0, z: 0 },
              );
              const facing = dot(sub(cam.camPos, center), w.normal) > 0;
              const avgZ = proj.reduce((s, p) => s + p.z, 0) / n;
              return { ...w, proj, facing, avgZ };
            })
            .filter((w) => w.facing)
            .sort((a, b) => b.avgZ - a.avgZ);

          for (const w of visibleWalls) {
            drawPolygon(ctx, w.proj, w.fill, isNight ? "#475569" : "#94a3b8", 1.2);
            if (w.normal.y === 1) {
              const winFill = powerFlow.houseBlackout
                ? "#334155"
                : isNight
                  ? "#fde68a"
                  : "#93c5fd";
              const floorH = eaveZ / roof.floors;
              for (let fl = 0; fl < roof.floors; fl++) {
                const fz0 = fl * floorH;
                if (fl > 0) {
                  const l1 = projectPoint({ x: -hl, y: hw + 0.02, z: fz0 }, cam);
                  const l2 = projectPoint({ x: hl, y: hw + 0.02, z: fz0 }, cam);
                  ctx.strokeStyle = isNight ? "rgba(148,163,184,0.35)" : "rgba(100,116,139,0.4)";
                  ctx.lineWidth = 1.4;
                  ctx.beginPath();
                  ctx.moveTo(l1.x, l1.y);
                  ctx.lineTo(l2.x, l2.y);
                  ctx.stroke();
                }

                const cols = Math.max(2, Math.min(4, Math.floor(roof.lengthM / 2.8)));
                for (let c = 0; c < cols; c++) {
                  const wx = -hl + ((c + 0.5) / cols) * roof.lengthM;
                  const isDoor = fl === 0 && c === Math.floor(cols / 2);
                  const wWidth = isDoor ? 1.15 : 1.1;
                  const wzBot = isDoor ? 0.05 : fz0 + floorH * 0.32;
                  const wzTop = isDoor ? floorH * 0.78 : fz0 + floorH * 0.76;
                  const wPts = [
                    { x: wx - wWidth / 2, y: hw + 0.03, z: wzBot },
                    { x: wx + wWidth / 2, y: hw + 0.03, z: wzBot },
                    { x: wx + wWidth / 2, y: hw + 0.03, z: wzTop },
                    { x: wx - wWidth / 2, y: hw + 0.03, z: wzTop },
                  ].map((p) => projectPoint(p, cam));
                  drawPolygon(
                    ctx,
                    wPts,
                    isDoor ? (powerFlow.houseBlackout ? "#475569" : "#1e3a8a") : winFill,
                    isNight ? "#64748b" : "#475569",
                    1,
                  );
                }
              }
            }
          }
        }

        // Roof Surfaces
        const baseRoofColor =
          roof.roofType === "tole"
            ? isNight
              ? "#1e3a5f"
              : "#5c7fa6"
            : roof.roofType === "ngoi"
              ? isNight
                ? "#7c2d12"
                : "#c85a32"
              : roof.roofType === "betong"
                ? isNight
                  ? "#475569"
                  : "#cbd5e1"
                : isNight
                  ? "rgba(71,85,105,0.45)"
                  : "rgba(148,163,184,0.34)";
        const altRoofColor =
          roof.roofType === "tole"
            ? isNight
              ? "#172d4a"
              : "#4c6e94"
            : roof.roofType === "ngoi"
              ? isNight
                ? "#66230d"
                : "#b34d28"
              : roof.roofType === "betong"
                ? isNight
                  ? "#3f4d61"
                  : "#bcc7d4"
                : baseRoofColor;

        if (effectiveShape === "mono_1") {
          const roofPoly = [
            roofLocalToWorld(roof, 0, 0, 0),
            roofLocalToWorld(roof, roof.lengthM, 0, 0),
            roofLocalToWorld(roof, roof.lengthM, roof.widthM, 0),
            roofLocalToWorld(roof, 0, roof.widthM, 0),
          ].map((p) => projectPoint(p, cam));
          drawPolygon(ctx, roofPoly, baseRoofColor, "#0f172a", 1.8);
        } else if (effectiveShape === "gable_2" || effectiveShape === "thai") {
          const overhang = effectiveShape === "thai" ? 0.45 : 0.15;
          const rL0 = -overhang;
          const rL1 = roof.lengthM + overhang;
          const rW0 = -overhang;
          const rW1 = roof.widthM + overhang;
          const midY = roof.widthM / 2;

          const backSlope = [
            { x: rL0 - hl, y: rW0 - hw, z: eaveZ },
            { x: rL1 - hl, y: rW0 - hw, z: eaveZ },
            { x: rL1 - hl, y: midY - hw, z: ridgeZ },
            { x: rL0 - hl, y: midY - hw, z: ridgeZ },
          ];
          const frontSlope = [
            { x: rL0 - hl, y: midY - hw, z: ridgeZ },
            { x: rL1 - hl, y: midY - hw, z: ridgeZ },
            { x: rL1 - hl, y: rW1 - hw, z: eaveZ },
            { x: rL0 - hl, y: rW1 - hw, z: eaveZ },
          ];
          const slopes = [
            { pts: backSlope, fill: altRoofColor },
            { pts: frontSlope, fill: baseRoofColor },
          ]
            .map((s) => {
              const proj = s.pts.map((p) => projectPoint(p, cam));
              const avgZ = proj.reduce((sum, p) => sum + p.z, 0) / 4;
              return { ...s, proj, avgZ };
            })
            .sort((a, b) => b.avgZ - a.avgZ);

          for (const s of slopes) drawPolygon(ctx, s.proj, s.fill, "#0f172a", 1.8);

          const rA = projectPoint({ x: rL0 - hl, y: 0, z: ridgeZ + 0.04 }, cam);
          const rB = projectPoint({ x: rL1 - hl, y: 0, z: ridgeZ + 0.04 }, cam);
          ctx.strokeStyle = effectiveShape === "thai" ? "#fef3c7" : "#e2e8f0";
          ctx.lineWidth = effectiveShape === "thai" ? 3.2 : 2.2;
          ctx.beginPath();
          ctx.moveTo(rA.x, rA.y);
          ctx.lineTo(rB.x, rB.y);
          ctx.stroke();
        } else {
          const ov = 0.35;
          const inset = Math.min(roof.lengthM * 0.32, roof.widthM * 0.48);
          const ridgeX0 = -hl + inset;
          const ridgeX1 = hl - inset;
          const pBL: Vec3 = { x: -hl - ov, y: -hw - ov, z: eaveZ };
          const pBR: Vec3 = { x: hl + ov, y: -hw - ov, z: eaveZ };
          const pFR: Vec3 = { x: hl + ov, y: hw + ov, z: eaveZ };
          const pFL: Vec3 = { x: -hl - ov, y: hw + ov, z: eaveZ };
          const pR0: Vec3 = { x: ridgeX0, y: 0, z: ridgeZ };
          const pR1: Vec3 = { x: ridgeX1, y: 0, z: ridgeZ };

          const hipFaces = [
            { pts: [pBL, pBR, pR1, pR0], fill: altRoofColor },
            { pts: [pFL, pFR, pR1, pR0], fill: baseRoofColor },
            { pts: [pBL, pFL, pR0], fill: altRoofColor },
            { pts: [pBR, pFR, pR1], fill: baseRoofColor },
          ]
            .map((f) => {
              const proj = f.pts.map((p) => projectPoint(p, cam));
              const avgZ = proj.reduce((sum, p) => sum + p.z, 0) / proj.length;
              return { ...f, proj, avgZ };
            })
            .sort((a, b) => b.avgZ - a.avgZ);

          for (const f of hipFaces) drawPolygon(ctx, f.proj, f.fill, "#0f172a", 1.7);
          const hipEdges: [Vec3, Vec3][] = [
            [pR0, pR1],
            [pR0, pFL],
            [pR0, pBL],
            [pR1, pFR],
            [pR1, pBR],
          ];
          ctx.strokeStyle = "rgba(248,250,252,0.65)";
          ctx.lineWidth = 1.6;
          for (const [a, b] of hipEdges) {
            const pa = projectPoint(a, cam);
            const pb = projectPoint(b, cam);
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.stroke();
          }
        }

        // Roof surface ribs / grid
        ctx.save();
        ctx.strokeStyle =
          roof.roofType === "ngoi"
            ? "rgba(124,45,18,0.3)"
            : roof.roofType === "san"
              ? "rgba(51,65,85,0.65)"
              : "rgba(15,23,42,0.16)";
        ctx.lineWidth = roof.roofType === "san" ? 1.5 : 0.75;
        const xStep = roof.roofType === "tole" ? 0.7 : 0.9;
        for (let rx = xStep; rx < roof.lengthM; rx += xStep) {
          const p1 = projectPoint(roofLocalToWorld(roof, rx, 0, 0.01), cam);
          const pMid = projectPoint(roofLocalToWorld(roof, rx, roof.widthM / 2, 0.01), cam);
          const p2 = projectPoint(roofLocalToWorld(roof, rx, roof.widthM, 0.01), cam);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(pMid.x, pMid.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        if (roof.roofType === "ngoi" || roof.roofType === "betong" || roof.roofType === "san") {
          const yStep = roof.roofType === "ngoi" ? 0.6 : 1.0;
          for (let ry = yStep; ry < roof.widthM; ry += yStep) {
            const p1 = projectPoint(roofLocalToWorld(roof, 0, ry, 0.01), cam);
            const pMid = projectPoint(roofLocalToWorld(roof, roof.lengthM / 2, ry, 0.01), cam);
            const p2 = projectPoint(roofLocalToWorld(roof, roof.lengthM, ry, 0.01), cam);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(pMid.x, pMid.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
        ctx.restore();

        if (roof.roofType === "betong" && effectiveShape === "mono_1") {
          const paraH = 0.42;
          const rimPts = [
            roofLocalToWorld(roof, 0, 0, paraH),
            roofLocalToWorld(roof, roof.lengthM, 0, paraH),
            roofLocalToWorld(roof, roof.lengthM, roof.widthM, paraH),
            roofLocalToWorld(roof, 0, roof.widthM, paraH),
          ].map((p) => projectPoint(p, cam));
          ctx.strokeStyle = isNight ? "#94a3b8" : "#64748b";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(rimPts[0].x, rimPts[0].y);
          for (let i = 1; i < 4; i++) ctx.lineTo(rimPts[i].x, rimPts[i].y);
          ctx.closePath();
          ctx.stroke();
        }

        // Roof Shadows (Obstacles + Tall Ground Trees)
        if (shadowVec.isDay) {
          const clampX = (v: number) => Math.max(0, Math.min(roof.lengthM, v));
          const clampY = (v: number) => Math.max(0, Math.min(roof.widthM, v));

          for (const obs of obstacles) {
            if (obs.heightM < 0.45) continue;
            const sx = obs.x + shadowVec.dx * obs.heightM * 0.65;
            const sy = obs.y + shadowVec.dy * obs.heightM * 0.65;
            const hwO = obs.widthM / 2;
            const hdO = obs.depthM / 2;
            const shadowQuad = [
              roofLocalToWorld(roof, clampX(obs.x - hwO), clampY(obs.y - hdO), 0.02),
              roofLocalToWorld(roof, clampX(obs.x + hwO), clampY(obs.y + hdO), 0.02),
              roofLocalToWorld(roof, clampX(sx + hwO), clampY(sy + hdO), 0.02),
              roofLocalToWorld(roof, clampX(sx - hwO), clampY(sy - hdO), 0.02),
            ].map((p) => projectPoint(p, cam));
            drawPolygon(ctx, shadowQuad, "rgba(15, 23, 42, 0.30)");
          }

          for (const gt of groundTrees) {
            const aboveRoof = gt.heightM - eaveZ;
            if (aboveRoof <= 0.35) continue;
            const shWorldX = gt.x + shadowVec.dx * aboveRoof * 0.72;
            const shWorldY = gt.y + shadowVec.dy * aboveRoof * 0.72;
            const shRx = shWorldX + hl;
            const shRy = shWorldY + hw;
            const r = gt.crownM * 0.54;
            if (shRx + r < 0 || shRx - r > roof.lengthM || shRy + r < 0 || shRy - r > roof.widthM) {
              continue;
            }
            const roofShPoly: { x: number; y: number }[] = [];
            for (let a = 0; a < 12; a++) {
              const ang = (a / 12) * Math.PI * 2;
              const px = clampX(shRx + Math.cos(ang) * r);
              const py = clampY(shRy + Math.sin(ang) * r);
              roofShPoly.push(projectPoint(roofLocalToWorld(roof, px, py, 0.03), cam));
            }
            drawPolygon(ctx, roofShPoly, "rgba(15, 23, 42, 0.34)");
          }
        }

        // Depth-Sorted Solar Panels & Roof Obstacles ON the roof
        const roofDrawables: SceneItem[] = [];
        for (const panel of panels) {
          const fp = getPanelFootprint(panelModel, panel.orientation);
          const centerWorld = roofLocalToWorld(roof, panel.x, panel.y, panelLiftZ);
          const depth = projectPoint(centerWorld, cam).z;
          const st = analysis.statuses[panel.id];
          const isSel = selected?.kind === "panel" && selected.id === panel.id;
          const hasConflict = Boolean(st?.outOfBounds || st?.overlappingObstacle || st?.overlappingPanel);
          const isShaded = Boolean(st?.shaded && !hasConflict);

          roofDrawables.push({
            depth,
            draw: () => {
              const x0 = panel.x - fp.w / 2;
              const x1 = panel.x + fp.w / 2;
              const y0 = panel.y - fp.d / 2;
              const y1 = panel.y + fp.d / 2;

              if (isSteelFrame && roof.roofType !== "san") {
                ctx.strokeStyle = "#94a3b8";
                ctx.lineWidth = 2;
                const legCorners: [number, number][] = [
                  [x0 + 0.12, y0 + 0.12],
                  [x1 - 0.12, y0 + 0.12],
                  [x1 - 0.12, y1 - 0.12],
                  [x0 + 0.12, y1 - 0.12],
                ];
                for (const [lx, ly] of legCorners) {
                  const bPt = projectPoint(roofLocalToWorld(roof, lx, ly, 0.02), cam);
                  const tPt = projectPoint(roofLocalToWorld(roof, lx, ly, panelLiftZ), cam);
                  ctx.beginPath();
                  ctx.moveTo(bPt.x, bPt.y);
                  ctx.lineTo(tPt.x, tPt.y);
                  ctx.stroke();
                }
              }

              const pCorners = [
                roofLocalToWorld(roof, x0, y0, panelLiftZ),
                roofLocalToWorld(roof, x1, y0, panelLiftZ),
                roofLocalToWorld(roof, x1, y1, panelLiftZ),
                roofLocalToWorld(roof, x0, y1, panelLiftZ),
              ].map((p) => projectPoint(p, cam));

              const pBot = [
                roofLocalToWorld(roof, x0, y1, panelLiftZ - 0.07),
                roofLocalToWorld(roof, x1, y1, panelLiftZ - 0.07),
              ].map((p) => projectPoint(p, cam));
              drawPolygon(ctx, [pCorners[3], pCorners[2], pBot[1], pBot[0]], "#334155");

              const baseFill = hasConflict
                ? "#7f1d1d"
                : isShaded
                  ? "#1e3a5f"
                  : panelModel.cellColor;
              const borderColor = isSel
                ? "#38bdf8"
                : hasConflict
                  ? "#ef4444"
                  : isShaded
                    ? "#f59e0b"
                    : "#cbd5e1";
              drawPolygon(ctx, pCorners, baseFill, borderColor, isSel ? 2.8 : hasConflict || isShaded ? 2 : 1.3);

              ctx.strokeStyle = "rgba(148, 197, 255, 0.25)";
              ctx.lineWidth = 0.7;
              const cellCols = panel.orientation === "portrait" ? 3 : 6;
              const cellRows = panel.orientation === "portrait" ? 6 : 3;
              for (let c = 1; c < cellCols; c++) {
                const t = c / cellCols;
                const a = projectPoint(roofLocalToWorld(roof, x0 + fp.w * t, y0, panelLiftZ + 0.005), cam);
                const b = projectPoint(roofLocalToWorld(roof, x0 + fp.w * t, y1, panelLiftZ + 0.005), cam);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
              for (let r = 1; r < cellRows; r++) {
                const t = r / cellRows;
                const a = projectPoint(roofLocalToWorld(roof, x0, y0 + fp.d * t, panelLiftZ + 0.005), cam);
                const b = projectPoint(roofLocalToWorld(roof, x1, y0 + fp.d * t, panelLiftZ + 0.005), cam);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }

              if (hasConflict || isShaded) {
                const cp = projectPoint(centerWorld, cam);
                ctx.fillStyle = hasConflict ? "#ef4444" : "#f59e0b";
                ctx.beginPath();
                ctx.arc(cp.x, cp.y, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#ffffff";
                ctx.font = "900 9px 'Segoe UI', sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText("!", cp.x, cp.y + 0.5);
              }
            },
          });
        }

        for (const obs of obstacles) {
          const baseWorld = roofLocalToWorld(roof, obs.x, obs.y, 0.02);
          const depth = projectPoint(baseWorld, cam).z - 0.15;
          const isSel = selected?.kind === "obstacle" && selected.id === obs.id;

          roofDrawables.push({
            depth,
            draw: () => {
              if (obs.type === "water_tank") {
                drawBox3D(ctx, cam, {
                  center: baseWorld,
                  sizeX: obs.widthM * 0.75,
                  sizeY: obs.depthM * 0.75,
                  sizeZ: 0.45,
                  topColor: "#64748b",
                  frontColor: "#475569",
                  sideColor: "#334155",
                });
                drawBox3D(ctx, cam, {
                  center: { x: baseWorld.x, y: baseWorld.y, z: baseWorld.z + 0.45 },
                  sizeX: obs.widthM * 0.85,
                  sizeY: obs.depthM * 0.85,
                  sizeZ: obs.heightM - 0.45,
                  topColor: "#f1f5f9",
                  frontColor: "#cbd5e1",
                  sideColor: "#94a3b8",
                  strokeColor: isSel ? "#38bdf8" : "#475569",
                  lineWidth: isSel ? 2.2 : 1,
                });
              } else if (obs.type === "solar_heater") {
                drawBox3D(ctx, cam, {
                  center: baseWorld,
                  sizeX: obs.widthM,
                  sizeY: obs.depthM,
                  sizeZ: 0.28,
                  topColor: "#0284c7",
                  frontColor: "#0369a1",
                  sideColor: "#075985",
                  strokeColor: isSel ? "#38bdf8" : "#0c4a6e",
                  lineWidth: isSel ? 2.2 : 1,
                });
                drawBox3D(ctx, cam, {
                  center: { x: baseWorld.x, y: baseWorld.y - obs.depthM * 0.28, z: baseWorld.z + 0.28 },
                  sizeX: obs.widthM * 0.94,
                  sizeY: 0.48,
                  sizeZ: 0.52,
                  topColor: "#f8fafc",
                  frontColor: "#e2e8f0",
                  sideColor: "#cbd5e1",
                  strokeColor: isSel ? "#38bdf8" : "#64748b",
                });
              } else if (obs.type === "skylight") {
                drawBox3D(ctx, cam, {
                  center: baseWorld,
                  sizeX: obs.widthM,
                  sizeY: obs.depthM,
                  sizeZ: obs.heightM,
                  topColor: "rgba(186, 230, 253, 0.9)",
                  frontColor: "#64748b",
                  sideColor: "#475569",
                  strokeColor: isSel ? "#38bdf8" : "#0284c7",
                  lineWidth: isSel ? 2.2 : 1,
                });
              } else {
                drawBox3D(ctx, cam, {
                  center: baseWorld,
                  sizeX: obs.widthM,
                  sizeY: obs.depthM,
                  sizeZ: obs.heightM,
                  topColor: "#e2e8f0",
                  frontColor: "#cbd5e1",
                  sideColor: "#94a3b8",
                  strokeColor: isSel ? "#38bdf8" : "#475569",
                  lineWidth: isSel ? 2.2 : 1,
                });
              }

              const lblPt = projectPoint(
                { x: baseWorld.x, y: baseWorld.y, z: baseWorld.z + obs.heightM + 0.35 },
                cam,
              );
              ctx.font = "700 10px 'Segoe UI', system-ui, sans-serif";
              ctx.textAlign = "center";
              ctx.fillStyle = isNight ? "rgba(15,23,42,0.88)" : "rgba(255,255,255,0.92)";
              const textW = ctx.measureText(obs.label).width + 10;
              drawRoundRectPath(ctx, lblPt.x - textW / 2, lblPt.y - 8, textW, 16, 6);
              ctx.fill();
              ctx.strokeStyle = isSel ? "#0284c7" : "rgba(100,116,139,0.45)";
              ctx.lineWidth = isSel ? 1.5 : 1;
              ctx.stroke();
              ctx.fillStyle = isNight ? "#f8fafc" : "#1e293b";
              ctx.fillText(obs.label, lblPt.x, lblPt.y + 0.5);
            },
          });
        }

        roofDrawables.sort((a, b) => b.depth - a.depth);
        for (const rd of roofDrawables) rd.draw();

        // Dimension pills
        const drawDimPill = (pt: { x: number; y: number }, text: string) => {
          ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const tw = ctx.measureText(text).width + 12;
          ctx.fillStyle = isNight ? "rgba(15,23,42,0.82)" : "rgba(255,255,255,0.88)";
          drawRoundRectPath(ctx, pt.x - tw / 2, pt.y - 9, tw, 18, 6);
          ctx.fill();
          ctx.strokeStyle = "rgba(100,116,139,0.4)";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = isNight ? "#f1f5f9" : "#0f172a";
          ctx.fillText(text, pt.x, pt.y + 0.5);
        };
        drawDimPill(
          projectPoint(roofLocalToWorld(roof, roof.lengthM / 2, roof.widthM + 0.85, 0), cam),
          `Dài ${roof.lengthM.toFixed(1)}m`,
        );
        drawDimPill(
          projectPoint(roofLocalToWorld(roof, -0.95, roof.widthM / 2, 0), cam),
          `Rộng ${roof.widthM.toFixed(1)}m`,
        );
      };

      sceneQueue.push({ depth: houseCoreDepth, draw: drawHouseAndRoof });

      // B. Ground Trees pushed into unified sceneQueue (true occlusion in front of / behind house!)
      for (const gt of groundTrees) {
        const isSel = selected?.kind === "ground_tree" && selected.id === gt.id;
        const treeDepth = projectPoint({ x: gt.x, y: gt.y, z: gt.heightM * 0.4 }, cam).z;
        sceneQueue.push({
          depth: treeDepth,
          draw: () => {
            const trunkW = gt.size === "large" ? 0.52 : gt.size === "medium" ? 0.38 : 0.26;
            const trunkH = gt.heightM * 0.5;

            const soilPts: { x: number; y: number }[] = [];
            for (let a = 0; a < 14; a++) {
              const ang = (a / 14) * Math.PI * 2;
              soilPts.push(
                projectPoint(
                  {
                    x: gt.x + Math.cos(ang) * (isSel ? gt.crownM * 0.46 : trunkW * 1.45),
                    y: gt.y + Math.sin(ang) * (isSel ? gt.crownM * 0.46 : trunkW * 1.45),
                    z: 0.05,
                  },
                  cam,
                ),
              );
            }
            drawPolygon(
              ctx,
              soilPts,
              isSel ? "rgba(56,189,248,0.18)" : isNight ? "rgba(15,23,42,0.45)" : "rgba(120,80,40,0.22)",
              isSel ? "#38bdf8" : "rgba(120,80,40,0.3)",
              isSel ? 2 : 1,
            );

            // Tapered trunk
            const bL = projectPoint({ x: gt.x - trunkW * 0.72, y: gt.y, z: 0 }, cam);
            const bR = projectPoint({ x: gt.x + trunkW * 0.72, y: gt.y, z: 0 }, cam);
            const tR = projectPoint({ x: gt.x + trunkW * 0.38, y: gt.y, z: trunkH }, cam);
            const tL = projectPoint({ x: gt.x - trunkW * 0.38, y: gt.y, z: trunkH }, cam);
            const trunkGrad = ctx.createLinearGradient(bL.x, bL.y, bR.x, bR.y);
            trunkGrad.addColorStop(0, "#451a03");
            trunkGrad.addColorStop(0.55, "#78350f");
            trunkGrad.addColorStop(1, "#92400e");
            drawPolygon(ctx, [bL, bR, tR, tL], trunkGrad, "#3b1706", 1);

            // Y-branches
            const forkPt = projectPoint({ x: gt.x, y: gt.y, z: trunkH * 0.78 }, cam);
            const brLeft = projectPoint({ x: gt.x - gt.crownM * 0.24, y: gt.y - 0.1, z: gt.heightM * 0.64 }, cam);
            const brRight = projectPoint({ x: gt.x + gt.crownM * 0.24, y: gt.y + 0.1, z: gt.heightM * 0.66 }, cam);
            ctx.save();
            ctx.strokeStyle = "#5c2a0d";
            ctx.lineCap = "round";
            ctx.lineWidth = Math.max(2.5, (trunkW * 0.55 * cam.focal) / Math.max(3, forkPt.z));
            ctx.beginPath();
            ctx.moveTo(forkPt.x, forkPt.y);
            ctx.lineTo(brLeft.x, brLeft.y);
            ctx.moveTo(forkPt.x, forkPt.y);
            ctx.lineTo(brRight.x, brRight.y);
            ctx.stroke();
            ctx.restore();

            // 10-cluster organic leaf canopy
            const rBase = gt.crownM;
            const clusters: { dx: number; dy: number; dz: number; r: number; tone: "dark" | "mid" | "bright" }[] = [
              { dx: -rBase * 0.28, dy: rBase * 0.14, dz: gt.heightM * 0.55, r: 0.26, tone: "dark" },
              { dx: rBase * 0.26, dy: rBase * 0.16, dz: gt.heightM * 0.54, r: 0.25, tone: "dark" },
              { dx: 0, dy: rBase * 0.22, dz: gt.heightM * 0.52, r: 0.27, tone: "dark" },
              { dx: -rBase * 0.32, dy: -rBase * 0.06, dz: gt.heightM * 0.67, r: 0.29, tone: "mid" },
              { dx: rBase * 0.3, dy: -rBase * 0.05, dz: gt.heightM * 0.68, r: 0.28, tone: "mid" },
              { dx: -rBase * 0.12, dy: -rBase * 0.24, dz: gt.heightM * 0.66, r: 0.28, tone: "mid" },
              { dx: rBase * 0.14, dy: -rBase * 0.22, dz: gt.heightM * 0.7, r: 0.27, tone: "mid" },
              { dx: -rBase * 0.14, dy: 0.02, dz: gt.heightM * 0.8, r: 0.27, tone: "bright" },
              { dx: rBase * 0.15, dy: -0.02, dz: gt.heightM * 0.82, r: 0.26, tone: "bright" },
              { dx: 0, dy: -0.04, dz: gt.heightM * 0.9, r: 0.24, tone: "bright" },
            ];

            const sortedClusters = clusters
              .map((cl) => ({
                ...cl,
                pt: projectPoint({ x: gt.x + cl.dx, y: gt.y + cl.dy, z: cl.dz }, cam),
              }))
              .sort((a, b) => b.pt.z - a.pt.z);

            for (const cl of sortedClusters) {
              const rPx = Math.max(9, (rBase * cl.r * cam.focal) / Math.max(2, cl.pt.z));
              const grad = ctx.createRadialGradient(
                cl.pt.x - rPx * 0.3,
                cl.pt.y - rPx * 0.32,
                rPx * 0.1,
                cl.pt.x,
                cl.pt.y,
                rPx,
              );
              if (isNight) {
                grad.addColorStop(0, cl.tone === "bright" ? "#15803d" : "#14532d");
                grad.addColorStop(1, "#052e16");
              } else if (cl.tone === "bright") {
                grad.addColorStop(0, "#a3e635");
                grad.addColorStop(0.5, "#22c55e");
                grad.addColorStop(1, "#15803d");
              } else if (cl.tone === "mid") {
                grad.addColorStop(0, "#4ade80");
                grad.addColorStop(0.55, "#16a34a");
                grad.addColorStop(1, "#14532d");
              } else {
                grad.addColorStop(0, "#15803d");
                grad.addColorStop(0.65, "#14532d");
                grad.addColorStop(1, "#052e16");
              }

              ctx.beginPath();
              const lobes = 9;
              for (let k = 0; k <= lobes * 2; k++) {
                const ang = (k / (lobes * 2)) * Math.PI * 2;
                const wobble = k % 2 === 0 ? 1.06 : 0.88;
                const px = cl.pt.x + Math.cos(ang) * rPx * wobble;
                const py = cl.pt.y + Math.sin(ang) * rPx * wobble * 0.92;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.closePath();
              ctx.fillStyle = grad;
              ctx.fill();
              ctx.strokeStyle = isNight ? "rgba(5,46,22,0.5)" : "rgba(20,83,45,0.28)";
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }

            if (!isPointOccludedByHouse(cam.camPos, { x: gt.x, y: gt.y, z: gt.heightM + 0.5 }, roof)) {
              drawBadge(
                { x: gt.x, y: gt.y, z: gt.heightM + 0.65 },
                isSel ? "#0284c7" : "#15803d",
                `${gt.label} (${gt.heightM}m)`,
                isSel,
              );
            }
          },
        });
      }

      // C. Exterior-Clamped 3D Equipment Units (full X/Y/Z placement across all floors!)
      //    NO support posts for Inverter, Battery, or Load Box; EVN Utility Pole height = 6.0m (2-story house)
      const clampedBat = clampEquipment3D("battery", equipmentPos.battery.x, equipmentPos.battery.y, equipmentPos.battery.z, roof);
      const clampedInv = clampEquipment3D("inverter", equipmentPos.inverter.x, equipmentPos.inverter.y, equipmentPos.inverter.z, roof);
      const clampedLoad = clampEquipment3D("loadBox", equipmentPos.loadBox.x, equipmentPos.loadBox.y, equipmentPos.loadBox.z, roof);
      const clampedMeter = clampEquipment3D("meter", equipmentPos.meter.x, equipmentPos.meter.y, equipmentPos.meter.z, roof);
      const clampedEvn = clampEquipment3D("evnPole", equipmentPos.evnPole.x, equipmentPos.evnPole.y, 0, roof);

      const batScaleH = battery.kwh > 0 ? Math.max(0.68, Math.min(1.65, battery.heightMm / 1000)) : 0;
      const batScaleW = battery.kwh > 0 ? Math.max(0.5, Math.min(0.7, battery.widthMm / 1000)) : 0;

      const batCenter: Vec3 = { x: clampedBat.x, y: clampedBat.y, z: clampedBat.z };
      const invCenter: Vec3 = { x: clampedInv.x, y: clampedInv.y, z: clampedInv.z };
      const loadCenter: Vec3 = { x: clampedLoad.x, y: clampedLoad.y, z: clampedLoad.z };
      const meterBase: Vec3 = { x: clampedMeter.x, y: clampedMeter.y, z: 0 };
      const meterBox: Vec3 = { x: clampedMeter.x, y: clampedMeter.y, z: clampedMeter.z };
      const evnBase: Vec3 = { x: clampedEvn.x, y: clampedEvn.y, z: 0 };
      const evnPoleHeight = 6.0; // Exact height of a 2-story house (2 × 3.0m)

      const isFrontOrBackWall = (pt: { x: number; y: number }) =>
        Math.abs(Math.abs(pt.y) - hw) < Math.abs(Math.abs(pt.x) - hl);

      // 1. Inverter (Wall-mounted, NO post underneath!)
      const invOccluded = isPointOccludedByHouse(cam.camPos, { x: invCenter.x, y: invCenter.y, z: invCenter.z + 0.35 }, roof);
      const isInvSel = selected?.kind === "equipment" && selected.key === "inverter";
      const invAlongX = isFrontOrBackWall(clampedInv);
      sceneQueue.push({
        depth: invOccluded ? houseCoreDepth + 3 : projectPoint({ x: invCenter.x, y: invCenter.y, z: invCenter.z + 0.35 }, cam).z,
        draw: () => {
          drawBox3D(ctx, cam, {
            center: invCenter,
            sizeX: invAlongX ? 0.62 : 0.28,
            sizeY: invAlongX ? 0.28 : 0.62,
            sizeZ: 0.74,
            topColor: "#f8fafc",
            frontColor: "#e2e8f0",
            sideColor: "#ffffff",
            strokeColor: isInvSel ? "#38bdf8" : "#003da5",
            lineWidth: isInvSel ? 2.6 : 1.4,
          });
          if (!invOccluded) {
            drawBadge(
              { x: invCenter.x, y: invCenter.y, z: invCenter.z + 1.05 },
              "#003da5",
              `Inverter ${inverter.powerKw}kW`,
              isInvSel,
            );
          }
        },
      });

      // 2. Lithium Battery Cabinet (Floor-standing directly on ground, NO post!)
      if (battery.kwh > 0) {
        const batOccluded = isPointOccludedByHouse(cam.camPos, { x: batCenter.x, y: batCenter.y, z: batCenter.z + batScaleH * 0.5 }, roof);
        const isBatSel = selected?.kind === "equipment" && selected.key === "battery";
        const batAlongX = isFrontOrBackWall(clampedBat);
        sceneQueue.push({
          depth: batOccluded ? houseCoreDepth + 3 : projectPoint({ x: batCenter.x, y: batCenter.y, z: batCenter.z + batScaleH * 0.5 }, cam).z,
          draw: () => {
            drawBox3D(ctx, cam, {
              center: batCenter,
              sizeX: batAlongX ? batScaleW : 0.34,
              sizeY: batAlongX ? 0.34 : batScaleW,
              sizeZ: batScaleH,
              topColor: "#fb923c",
              frontColor: "#f97316",
              sideColor: "#c2410c",
              strokeColor: isBatSel ? "#38bdf8" : "#9a3412",
              lineWidth: isBatSel ? 2.6 : 1.3,
            });
            if (!batOccluded) {
              drawBadge(
                { x: batCenter.x, y: batCenter.y, z: batCenter.z + batScaleH + 0.42 },
                "#ea580c",
                `Pin ${battery.kwh}kWh · ${powerFlow.batterySocPct}%`,
                isBatSel,
              );
            }
          },
        });
      }

      // 3. Home Load Distribution Box (Wall-mounted directly, NO post!)
      const loadOccluded = isPointOccludedByHouse(cam.camPos, { x: loadCenter.x, y: loadCenter.y, z: loadCenter.z + 0.3 }, roof);
      const isLoadSel = selected?.kind === "equipment" && selected.key === "loadBox";
      const loadAlongX = isFrontOrBackWall(clampedLoad);
      sceneQueue.push({
        depth: loadOccluded ? houseCoreDepth + 3 : projectPoint({ x: loadCenter.x, y: loadCenter.y, z: loadCenter.z + 0.3 }, cam).z,
        draw: () => {
          drawBox3D(ctx, cam, {
            center: loadCenter,
            sizeX: loadAlongX ? 0.5 : 0.24,
            sizeY: loadAlongX ? 0.24 : 0.5,
            sizeZ: 0.6,
            topColor: powerFlow.houseBlackout ? "#94a3b8" : "#4ade80",
            frontColor: powerFlow.houseBlackout ? "#64748b" : "#16a34a",
            sideColor: powerFlow.houseBlackout ? "#475569" : "#15803d",
            strokeColor: isLoadSel ? "#38bdf8" : "#14532d",
            lineWidth: isLoadSel ? 2.6 : 1.3,
          });
          if (!loadOccluded) {
            drawBadge(
              { x: loadCenter.x, y: loadCenter.y, z: loadCenter.z + 0.88 },
              powerFlow.houseBlackout ? "#dc2626" : "#16a34a",
              powerFlow.houseBlackout ? "Tủ nhà: MẤT ĐIỆN" : `Tủ điện nhà (${powerFlow.loadKw.toFixed(1)}kW)`,
              isLoadSel,
            );
          }
        },
      });

      // 4. 2-Way EVN Meter (slim yard post only if out in yard away from house wall)
      const meterOccluded = isPointOccludedByHouse(cam.camPos, { x: meterBox.x, y: meterBox.y, z: meterBox.z + 0.25 }, roof);
      const isMeterSel = selected?.kind === "equipment" && selected.key === "meter";
      const meterFarFromWall =
        roof.roofType === "san" ||
        Math.abs(clampedMeter.x) > hl + 0.85 ||
        Math.abs(clampedMeter.y) > hw + 0.85;
      sceneQueue.push({
        depth: meterOccluded ? houseCoreDepth + 3 : projectPoint({ x: meterBox.x, y: meterBox.y, z: meterBox.z + 0.25 }, cam).z,
        draw: () => {
          if (meterFarFromWall) {
            drawBox3D(ctx, cam, {
              center: meterBase,
              sizeX: 0.16,
              sizeY: 0.16,
              sizeZ: 1.35,
              topColor: "#94a3b8",
              frontColor: "#64748b",
              sideColor: "#475569",
            });
          }
          drawBox3D(ctx, cam, {
            center: meterBox,
            sizeX: 0.3,
            sizeY: 0.4,
            sizeZ: 0.5,
            topColor: "#e0f2fe",
            frontColor: "#bae6fd",
            sideColor: "#7dd3fc",
            strokeColor: isMeterSel ? "#38bdf8" : "#0284c7",
            lineWidth: isMeterSel ? 2.6 : 1.4,
          });
          if (!meterOccluded) {
            drawBadge(
              { x: meterBase.x, y: meterBase.y, z: meterBox.z + 0.82 },
              "#0369a1",
              `Công tơ 2 chiều (${roof.gridPhase}P)`,
              isMeterSel,
            );
          }
        },
      });

      // 5. EVN Utility Pole — Tall 6.0m concrete pole (equal to 2-story house height!)
      const evnOccludedBase = isPointOccludedByHouse(cam.camPos, { x: evnBase.x, y: evnBase.y, z: 2.0 }, roof);
      const isEvnSel = selected?.kind === "equipment" && selected.key === "evnPole";
      sceneQueue.push({
        depth: evnOccludedBase
          ? houseCoreDepth + 2.5
          : projectPoint({ x: evnBase.x, y: evnBase.y, z: evnPoleHeight * 0.45 }, cam).z,
        draw: () => {
          // Lower concrete shaft (0 -> 3.2m)
          drawBox3D(ctx, cam, {
            center: evnBase,
            sizeX: 0.3,
            sizeY: 0.3,
            sizeZ: 3.2,
            topColor: "#94a3b8",
            frontColor: "#64748b",
            sideColor: "#475569",
            strokeColor: isEvnSel ? "#38bdf8" : "rgba(15,23,42,0.3)",
            lineWidth: isEvnSel ? 2.4 : 1,
          });
          // Upper tapered concrete shaft (3.2m -> 6.0m, matches 2-story house height!)
          drawBox3D(ctx, cam, {
            center: { x: evnBase.x, y: evnBase.y, z: 3.2 },
            sizeX: 0.22,
            sizeY: 0.22,
            sizeZ: evnPoleHeight - 3.2,
            topColor: "#cbd5e1",
            frontColor: "#7c8ca1",
            sideColor: "#526277",
            strokeColor: isEvnSel ? "#38bdf8" : "rgba(15,23,42,0.3)",
            lineWidth: isEvnSel ? 2.4 : 1,
          });
          // Top HV/LV cross-arm at 5.65m + Service cross-arm at 5.15m
          drawBox3D(ctx, cam, {
            center: { x: evnBase.x, y: evnBase.y, z: 5.65 },
            sizeX: 0.16,
            sizeY: 1.55,
            sizeZ: 0.13,
            topColor: "#cbd5e1",
            frontColor: "#475569",
            sideColor: "#334155",
            strokeColor: isEvnSel ? "#38bdf8" : "rgba(15,23,42,0.3)",
          });
          drawBox3D(ctx, cam, {
            center: { x: evnBase.x, y: evnBase.y, z: 5.15 },
            sizeX: 0.14,
            sizeY: 1.15,
            sizeZ: 0.11,
            topColor: "#cbd5e1",
            frontColor: "#475569",
            sideColor: "#334155",
          });
          drawBadge(
            { x: evnBase.x, y: evnBase.y, z: evnPoleHeight + 0.42 },
            powerFlow.gridOutage ? "#dc2626" : "#0284c7",
            powerFlow.gridOutage
              ? "Trụ EVN: MẤT ĐIỆN"
              : powerFlow.gridKw > 0.05
                ? `Trụ EVN (+${powerFlow.gridKw.toFixed(1)}kW)`
                : "Trụ điện EVN (0kW)",
            isEvnSel,
          );
        },
      });

      // D. Exterior-Routed Color-Coded Wires pushed into unified sceneQueue (proper 3D occlusion!)
      const pushArrowCable = (
        points3D: Vec3[],
        color: string,
        active: boolean,
        reverse: boolean,
        widthPx = 2.6,
        arrowSpacing = 44,
      ) => {
        if (points3D.length < 2) return;
        const midPt = points3D[Math.floor(points3D.length / 2)];
        const cableOccluded =
          isPointOccludedByHouse(cam.camPos, midPt, roof) &&
          isPointOccludedByHouse(cam.camPos, points3D[0], roof);
        const cableDepth = cableOccluded
          ? houseCoreDepth + 3.2
          : Math.min(...points3D.map((p) => projectPoint(p, cam).z)) - 0.12;

        sceneQueue.push({
          depth: cableDepth,
          draw: () => {
            const pts = points3D.map((p) => projectPoint(p, cam));
            ctx.save();
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = active ? color : "rgba(148,163,184,0.48)";
            ctx.lineWidth = widthPx;
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
            ctx.stroke();

            if (active) {
              const segLens: number[] = [];
              let totalLen = 0;
              for (let i = 0; i < pts.length - 1; i++) {
                const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
                segLens.push(len);
                totalLen += len;
              }
              if (totalLen > 20) {
                const count = Math.max(2, Math.floor(totalLen / arrowSpacing));
                for (let k = 0; k < count; k++) {
                  const rawT = (k / count + (reverse ? 1 - animPhase : animPhase)) % 1;
                  const targetDist = rawT * totalLen;
                  let acc = 0;
                  for (let s = 0; s < segLens.length; s++) {
                    if (acc + segLens[s] >= targetDist) {
                      const segLen = Math.max(1e-4, segLens[s]);
                      const localT = (targetDist - acc) / segLen;
                      const px = pts[s].x + (pts[s + 1].x - pts[s].x) * localT;
                      const py = pts[s].y + (pts[s + 1].y - pts[s].y) * localT;
                      let angle = Math.atan2(pts[s + 1].y - pts[s].y, pts[s + 1].x - pts[s].x);
                      if (reverse) angle += Math.PI;

                      ctx.save();
                      ctx.translate(px, py);
                      ctx.rotate(angle);
                      ctx.fillStyle = color;
                      ctx.beginPath();
                      ctx.moveTo(7.5, 0);
                      ctx.lineTo(-5.2, -5.2);
                      ctx.lineTo(-2.5, 0);
                      ctx.lineTo(-5.2, 5.2);
                      ctx.closePath();
                      ctx.fill();
                      ctx.strokeStyle = "rgba(255,255,255,0.65)";
                      ctx.lineWidth = 0.7;
                      ctx.stroke();
                      ctx.restore();
                      break;
                    }
                    acc += segLens[s];
                  }
                }
              }
            }
            ctx.restore();
          },
        });
      };

      if (showWiring) {
        const invTop: Vec3 = { x: invCenter.x, y: invCenter.y, z: invCenter.z + 0.72 };
        const invMid: Vec3 = { x: invCenter.x, y: invCenter.y, z: invCenter.z + 0.36 };
        const invBot: Vec3 = { x: invCenter.x, y: invCenter.y, z: invCenter.z + 0.08 };

        // 1. SOLAR DC -> INVERTER: 2 parallel wires RED (+) & BLACK (-) running outside down exterior wall
        if (panels.length > 0) {
          const avgX = panels.reduce((s, p) => s + p.x, 0) / panels.length;
          const avgY = panels.reduce((s, p) => s + p.y, 0) / panels.length;
          const startPos = roofLocalToWorld(roof, avgX, avgY, panelLiftZ + 0.05);
          const edgeRx = Math.max(0.1, Math.min(roof.lengthM - 0.1, invCenter.x + hl));
          const edgeRy = Math.max(0.1, Math.min(roof.widthM - 0.1, invCenter.y + hw));
          const edgePos = roofLocalToWorld(roof, edgeRx, edgeRy, 0.14);
          const extDropTop: Vec3 = { x: invCenter.x, y: invCenter.y, z: Math.max(invTop.z + 0.5, edgePos.z) };
          const dcActive = powerFlow.solarKw > 0.05 && !powerFlow.houseBlackout;

          pushArrowCable(
            [
              { x: startPos.x, y: startPos.y - 0.09, z: startPos.z },
              { x: edgePos.x, y: edgePos.y - 0.09, z: edgePos.z },
              { x: extDropTop.x, y: extDropTop.y - 0.09, z: extDropTop.z },
              { x: invTop.x, y: invTop.y - 0.09, z: invTop.z },
            ],
            "#dc2626",
            dcActive,
            false,
            2.4,
            44,
          );
          pushArrowCable(
            [
              { x: startPos.x, y: startPos.y + 0.09, z: startPos.z },
              { x: edgePos.x, y: edgePos.y + 0.09, z: edgePos.z },
              { x: extDropTop.x, y: extDropTop.y + 0.09, z: extDropTop.z },
              { x: invTop.x, y: invTop.y + 0.09, z: invTop.z },
            ],
            "#111827",
            dcActive,
            false,
            2.4,
            44,
          );
        }

        // 2. INVERTER <-> BATTERY: ORANGE (#f97316), routed strictly outside house
        if (battery.kwh > 0) {
          const batTop: Vec3 = { x: batCenter.x, y: batCenter.y, z: batCenter.z + batScaleH };
          const batPts = routeExteriorPoints(invBot, batTop, roof);
          const batActive = Math.abs(powerFlow.batteryKw) > 0.05;
          const isDischarging = powerFlow.batteryKw < -0.05;
          pushArrowCable(batPts, "#f97316", batActive, isDischarging, 2.8, 46);
        }

        // 3. INVERTER -> HOME LOAD BOX: GREEN (#16a34a), routed strictly outside house
        const loadPort: Vec3 = { x: loadCenter.x, y: loadCenter.y, z: loadCenter.z + 0.34 };
        const loadPts = routeExteriorPoints(invBot, loadPort, roof);
        pushArrowCable(
          loadPts,
          "#16a34a",
          !powerFlow.houseBlackout && powerFlow.loadKw > 0.05,
          false,
          2.8,
          46,
        );

        // 4. EVN POLE (5.15m cross-arm) -> 2-WAY METER -> INVERTER: SKY BLUE (#0284c7), routed strictly outside house
        const gridActive = !powerFlow.gridOutage && powerFlow.gridKw > 0.05;
        const gridColor = powerFlow.gridOutage ? "#dc2626" : "#0284c7";
        const poleTop: Vec3 = { x: evnBase.x, y: evnBase.y, z: 5.15 };
        const meterTop: Vec3 = { x: meterBase.x, y: meterBase.y, z: meterBox.z + 0.48 };
        const meterMid: Vec3 = { x: meterBase.x, y: meterBase.y, z: meterBox.z + 0.25 };

        const poleToMeterPts = routeExteriorPoints(poleTop, meterTop, roof);
        if (poleToMeterPts.length === 2) {
          // Smooth natural catenary sag from 5.15m EVN pole down to meter
          const midCat: Vec3 = {
            x: (poleTop.x + meterTop.x) / 2,
            y: (poleTop.y + meterTop.y) / 2,
            z: (poleTop.z + meterTop.z) / 2 - 0.55,
          };
          pushArrowCable([poleTop, midCat, meterTop], gridColor, gridActive, false, 2.7, 46);
        } else {
          pushArrowCable(poleToMeterPts, gridColor, gridActive, false, 2.7, 46);
        }

        const meterToInvPts = routeExteriorPoints(meterMid, invMid, roof);
        pushArrowCable(meterToInvPts, gridColor, gridActive, false, 2.7, 46);
      }

      // Render entire 3D scene back-to-front with true occlusion!
      sceneQueue.sort((a, b) => b.depth - a.depth);
      for (const item of sceneQueue) item.draw();
    },
    [
      roof,
      panels,
      obstacles,
      groundTrees,
      equipmentPos,
      panelModel,
      inverter,
      battery,
      analysis,
      selected,
      simHour,
      showWiring,
      powerFlow,
      buildCamera,
    ],
  );

  // Smooth RAF loop with slow, easy-to-read arrow velocity (4800ms)
  useEffect(() => {
    let rafId = 0;
    const render = (now: number) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(320, Math.floor(rect.width));
        const h = Math.max(420, Math.floor(rect.height));
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const animPhase = (now % 4800) / 4800;
          drawScene(ctx, w, h, animPhase);
        }
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [drawScene]);

  const hitTestAll = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const cam = buildCamera(rect.width, rect.height);
      const isSteelFrame = roof.mountStyle === "steel_frame" || roof.roofType === "san";
      const panelLiftZ = roof.roofType === "san" ? 0.14 : isSteelFrame ? 0.72 : 0.14;

      // 1. Visible (non-occluded) Equipment Stations using true 3D z elevation
      const eqTargets: { key: EquipmentKey; world: Vec3; radiusPx: number }[] = [
        { key: "inverter", world: { x: equipmentPos.inverter.x, y: equipmentPos.inverter.y, z: equipmentPos.inverter.z + 0.37 }, radiusPx: 28 },
        { key: "loadBox", world: { x: equipmentPos.loadBox.x, y: equipmentPos.loadBox.y, z: equipmentPos.loadBox.z + 0.3 }, radiusPx: 26 },
        { key: "meter", world: { x: equipmentPos.meter.x, y: equipmentPos.meter.y, z: equipmentPos.meter.z + 0.25 }, radiusPx: 26 },
        { key: "evnPole", world: { x: equipmentPos.evnPole.x, y: equipmentPos.evnPole.y, z: 3.6 }, radiusPx: 34 },
      ];
      if (battery.kwh > 0) {
        eqTargets.push({
          key: "battery",
          world: { x: equipmentPos.battery.x, y: equipmentPos.battery.y, z: equipmentPos.battery.z + 0.6 },
          radiusPx: 28,
        });
      }
      for (const eq of eqTargets) {
        if (eq.key !== "evnPole" && isPointOccludedByHouse(cam.camPos, eq.world, roof)) continue;
        const sp = projectPoint(eq.world, cam);
        if (Math.hypot(sx - sp.x, sy - sp.y) <= eq.radiusPx) {
          const groundHit = raycastToHorizontalPlane(sx, sy, cam, eq.key === "evnPole" ? 0 : Math.max(0.4, equipmentPos[eq.key].z));
          if (groundHit) {
            return {
              kind: "equipment" as const,
              key: eq.key,
              hitX: groundHit.x,
              hitY: groundHit.y,
              itemX: equipmentPos[eq.key].x,
              itemY: equipmentPos[eq.key].y,
            };
          }
        }
      }

      // 2. Ground Trees (outside house)
      for (let i = groundTrees.length - 1; i >= 0; i--) {
        const gt = groundTrees[i];
        const crownWorld = { x: gt.x, y: gt.y, z: gt.heightM * 0.68 };
        const crownPt = projectPoint(crownWorld, cam);
        const basePt = projectPoint({ x: gt.x, y: gt.y, z: 0.6 }, cam);
        const rPx = Math.max(24, (gt.crownM * 0.52 * cam.focal) / Math.max(2, crownPt.z));
        if (Math.hypot(sx - crownPt.x, sy - crownPt.y) <= rPx || Math.hypot(sx - basePt.x, sy - basePt.y) <= 26) {
          const groundHit = raycastToHorizontalPlane(sx, sy, cam, 0);
          if (groundHit) {
            return {
              kind: "ground_tree" as const,
              id: gt.id,
              hitX: groundHit.x,
              hitY: groundHit.y,
              itemX: gt.x,
              itemY: gt.y,
            };
          }
        }
      }

      // 3. Roof Obstacles
      const obsHit = raycastToRoof(sx, sy, cam, roof, 0.35);
      if (obsHit) {
        for (let i = obstacles.length - 1; i >= 0; i--) {
          const obs = obstacles[i];
          if (
            Math.abs(obsHit.rx - obs.x) <= obs.widthM / 2 + 0.25 &&
            Math.abs(obsHit.ry - obs.y) <= obs.depthM / 2 + 0.25
          ) {
            return {
              kind: "obstacle" as const,
              id: obs.id,
              hitX: obsHit.rx,
              hitY: obsHit.ry,
              itemX: obs.x,
              itemY: obs.y,
            };
          }
        }
      }

      // 4. Solar Panels on Roof
      const panelHit = raycastToRoof(sx, sy, cam, roof, panelLiftZ);
      if (panelHit) {
        for (let i = panels.length - 1; i >= 0; i--) {
          const p = panels[i];
          const fp = getPanelFootprint(panelModel, p.orientation);
          if (
            Math.abs(panelHit.rx - p.x) <= fp.w / 2 + 0.14 &&
            Math.abs(panelHit.ry - p.y) <= fp.d / 2 + 0.14
          ) {
            return {
              kind: "panel" as const,
              id: p.id,
              hitX: panelHit.rx,
              hitY: panelHit.ry,
              itemX: p.x,
              itemY: p.y,
            };
          }
        }
      }
      return null;
    },
    [buildCamera, roof, equipmentPos, battery.kwh, groundTrees, obstacles, panels, panelModel],
  );

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const hit = hitTestAll(e.clientX, e.clientY);
    if (hit) {
      if (hit.kind === "equipment") {
        onSelect({ kind: "equipment", key: hit.key });
        dragRef.current = {
          mode: "equipment",
          key: hit.key,
          offsetX: hit.itemX - hit.hitX,
          offsetY: hit.itemY - hit.hitY,
        };
      } else {
        onSelect({ kind: hit.kind, id: hit.id });
        dragRef.current = {
          mode: hit.kind,
          id: hit.id,
          offsetX: hit.itemX - hit.hitX,
          offsetY: hit.itemY - hit.hitY,
        };
      }
      setHoverMode("grabbing");
      return;
    }

    onSelect(null);
    dragRef.current = {
      mode: "orbit",
      startX: e.clientX,
      startY: e.clientY,
      startYaw: yaw,
      startPitch: pitch,
    };
    setHoverMode("grabbing");
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const drag = dragRef.current;
    if (!drag) {
      const hit = hitTestAll(e.clientX, e.clientY);
      setHoverMode(hit ? "grab" : "orbit");
      return;
    }

    if (drag.mode === "orbit") {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      setYaw(drag.startYaw - dx * 0.0085);
      setPitch(Math.max(0.2, Math.min(1.5, drag.startPitch + dy * 0.007)));
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const cam = buildCamera(rect.width, rect.height);
    const hl = roof.lengthM / 2;
    const hw = roof.widthM / 2;

    if (drag.mode === "equipment") {
      const margin = getEquipmentExteriorMargin(drag.key);
      // For wall-mountable equipment (Inverter, Battery, Load Box, Meter): allow direct 3D vertical wall sliding across all floors!
      if (drag.key !== "evnPole" && roof.roofType !== "san") {
        const wallHit = raycastToVerticalWall(sx, sy, cam, roof, margin);
        if (wallHit) {
          const { minZ, maxZ } = getEquipmentHeightRange(drag.key, roof);
          const nextZ = snapValue(Math.max(minZ, Math.min(maxZ, wallHit.z - 0.3)), 0.15);
          const clamped = clampEquipment3D(
            drag.key,
            snapValue(wallHit.x, 0.15),
            snapValue(wallHit.y, 0.15),
            nextZ,
            roof,
          );
          onMoveEquipment(drag.key, clamped.x, clamped.y, clamped.z);
          return;
        }
      }
      const curZ = equipmentPos[drag.key].z;
      const hit = raycastToHorizontalPlane(sx, sy, cam, drag.key === "evnPole" ? 0 : Math.max(0.4, curZ));
      if (!hit) return;
      const rawX = snapValue(Math.max(-hl - 5.5, Math.min(hl + 7.2, hit.x + drag.offsetX)), 0.2);
      const rawY = snapValue(Math.max(-hw - 4.4, Math.min(hw + 4.4, hit.y + drag.offsetY)), 0.2);
      const clamped = clampEquipment3D(drag.key, rawX, rawY, drag.key === "evnPole" ? 0 : Math.min(curZ, 1.35), roof);
      onMoveEquipment(drag.key, clamped.x, clamped.y, clamped.z);
      return;
    }

    if (drag.mode === "ground_tree") {
      const hit = raycastToHorizontalPlane(sx, sy, cam, 0);
      if (!hit) return;
      const treeObj = groundTrees.find((t) => t.id === drag.id);
      const treeMargin = treeObj ? treeObj.crownM * 0.35 + 0.55 : 1.4;
      const rawX = snapValue(Math.max(-hl - 5.8, Math.min(hl + 7.2, hit.x + drag.offsetX)), 0.2);
      const rawY = snapValue(Math.max(-hw - 4.5, Math.min(hw + 4.5, hit.y + drag.offsetY)), 0.2);
      // Strictly LOCK inside of house!
      const clamped = clampOutsideHouse(rawX, rawY, roof, treeMargin);
      onMoveGroundTree(drag.id, clamped.x, clamped.y);
      return;
    }

    const isSteelFrame = roof.mountStyle === "steel_frame" || roof.roofType === "san";
    const lift = drag.mode === "panel" ? (roof.roofType === "san" ? 0.14 : isSteelFrame ? 0.72 : 0.14) : 0.35;
    const hit = raycastToRoof(sx, sy, cam, roof, lift);
    if (!hit) return;

    const nextX = snapValue(Math.max(0.2, Math.min(roof.lengthM - 0.2, hit.rx + drag.offsetX)), 0.15);
    const nextY = snapValue(Math.max(0.2, Math.min(roof.widthM - 0.2, hit.ry + drag.offsetY)), 0.15);

    if (drag.mode === "panel") {
      onMovePanel(drag.id, nextX, nextY);
    } else {
      onMoveObstacle(drag.id, nextX, nextY);
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setHoverMode("orbit");
  }

  function handleWheel(e: React.WheelEvent<HTMLCanvasElement>) {
    e.preventDefault();
    setZoom((z) => Math.max(0.6, Math.min(1.9, Number((z - e.deltaY * 0.0008).toFixed(2)))));
  }

  const shapeShort =
    roof.roofType === "san"
      ? "Khung giàn trên sân"
      : ROOF_SHAPES.find((s) => s.id === roof.roofShape)?.shortLabel ?? "1 mái";

  const hrs = Math.floor(simHour) % 24;
  const mins = Math.floor((simHour - Math.floor(simHour)) * 60);
  const formattedClock = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;

  return (
    <div
      ref={containerRef}
      className="relative h-[500px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-inner sm:h-[580px]"
    >
      <canvas
        ref={canvasRef}
        aria-label="Mô hình 3D mái nhà năng lượng mặt trời tương tác kéo thả"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className={`h-full w-full touch-none select-none ${
          hoverMode === "grabbing" ? "cursor-grabbing" : hoverMode === "grab" ? "cursor-grab" : "cursor-move"
        }`}
      />

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
          <Compass className="h-3.5 w-3.5 text-amber-400" aria-hidden />
          {shapeShort} • {DIRECTION_META[roof.direction].label} • Dốc {roof.slopeDeg}°
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold tabular-nums backdrop-blur ${
            isPlaying24h
              ? "bg-amber-500/95 text-slate-950 shadow"
              : "bg-slate-950/70 text-amber-300"
          }`}
        >
          {isPlaying24h ? "▶ DEMO 24H · " : "☀ "}
          {formattedClock}
        </span>
      </div>

      {/* Top-Right Camera Presets */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-xl bg-slate-950/75 p-1 text-white backdrop-blur">
        <button
          type="button"
          onClick={() => {
            setYaw(0.72);
            setPitch(0.54);
            setZoom(0.94);
          }}
          title="Góc phối cảnh 3D"
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition hover:bg-white/20"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">3D</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setYaw(0);
            setPitch(1.48);
            setZoom(1.0);
          }}
          title="Nhìn thẳng từ trên xuống để xếp pin & đặt cây"
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition hover:bg-white/20"
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">Từ trên</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setYaw(1.32);
            setPitch(0.32);
            setZoom(1.15);
          }}
          title="Nhìn cận cảnh khu Tủ điện, Inverter, Pin & Công tơ"
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition hover:bg-white/20"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">Tủ điện</span>
        </button>
        <span className="mx-0.5 h-4 w-px bg-white/20" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.9, Number((z + 0.15).toFixed(2))))}
          aria-label="Phóng to"
          className="rounded-lg p-1 transition hover:bg-white/20"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
          aria-label="Thu nhỏ"
          className="rounded-lg p-1 transition hover:bg-white/20"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setYaw(0.72);
            setPitch(0.54);
            setZoom(0.94);
          }}
          aria-label="Đặt lại góc nhìn"
          className="rounded-lg p-1 transition hover:bg-white/20"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Bottom Live Power Flow Legend */}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5 rounded-xl bg-slate-950/80 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex items-center gap-0.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-600 ring-1 ring-white/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-900 ring-1 ring-white/60" />
            </span>
            DC Pin→Inv: <strong className="tabular-nums text-red-300">{powerFlow.solarKw.toFixed(1)} kW</strong>
          </span>
          {battery.kwh > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
              Inv↔Pin:{" "}
              <strong className="tabular-nums text-orange-300">
                {powerFlow.batteryKw >= 0
                  ? `Sạc +${powerFlow.batteryKw.toFixed(1)}`
                  : `Xả ${powerFlow.batteryKw.toFixed(1)}`}{" "}
                kW
              </strong>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            Inv→Tải nhà:{" "}
            <strong className="tabular-nums text-green-300">
              {powerFlow.houseBlackout ? "0.0 (Ngắt)" : `${powerFlow.loadKw.toFixed(1)} kW`}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${powerFlow.gridOutage ? "bg-red-500" : "bg-sky-500"}`} />
            EVN→Inv:{" "}
            <strong className={`tabular-nums ${powerFlow.gridOutage ? "text-red-300" : "text-sky-300"}`}>
              {powerFlow.gridOutage ? "Mất điện" : `${powerFlow.gridKw.toFixed(1)} kW`}
            </strong>
          </span>
        </div>

        {(analysis.conflictCount > 0 || analysis.shadedCount > 0) && (
          <div className="flex flex-wrap gap-1.5">
            {analysis.conflictCount > 0 && (
              <span className="rounded-lg bg-red-600/90 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                ⚠ {analysis.conflictCount} tấm chồng chéo / ngoài mái
              </span>
            )}
            {analysis.shadedCount > 0 && (
              <span className="rounded-lg bg-amber-500/95 px-2.5 py-1 text-[11px] font-bold text-slate-950 shadow">
                ☁ {analysis.shadedCount} tấm bị bóng che lúc {formattedClock} (-{analysis.shadingLossPct}%)
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
});
