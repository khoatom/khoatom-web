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
  DIRECTION_META,
  getPanelFootprint,
  getRoofSurfaceDeltaZ,
  getSunShadowVector,
  ROOF_SHAPES,
  type BatteryPackModel,
  type InverterModel,
  type LayoutAnalysis,
  type PlacedObstacle,
  type PlacedPanel,
  type RoofConfig,
  type SolarPanelModel,
} from "@/lib/solar-roof-catalog";

export type SelectedItem =
  | { kind: "panel"; id: string }
  | { kind: "obstacle"; id: string }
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

  // For 2-slope (gable_2 / thai) and 4-slope (nhat), intersect horizontal mid-roof plane then refine once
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
      1,
    );
  }
}

export const SolarRoof3DCanvas = forwardRef<
  SolarRoof3DCanvasHandle,
  {
    roof: RoofConfig;
    panels: PlacedPanel[];
    obstacles: PlacedObstacle[];
    panelModel: SolarPanelModel;
    inverter: InverterModel;
    battery: BatteryPackModel;
    analysis: LayoutAnalysis;
    selected: SelectedItem;
    simHour: number;
    showWiring: boolean;
    powerFlow: PowerFlowState;
    onSelect: (sel: SelectedItem) => void;
    onMovePanel: (id: string, x: number, y: number) => void;
    onMoveObstacle: (id: string, x: number, y: number) => void;
  }
>(function SolarRoof3DCanvas(
  {
    roof,
    panels,
    obstacles,
    panelModel,
    inverter,
    battery,
    analysis,
    selected,
    simHour,
    showWiring,
    powerFlow,
    onSelect,
    onMovePanel,
    onMoveObstacle,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [yaw, setYaw] = useState<number>(0.72);
  const [pitch, setPitch] = useState<number>(0.54);
  const [zoom, setZoom] = useState<number>(0.96);
  const [hoverMode, setHoverMode] = useState<"orbit" | "grab" | "grabbing">("orbit");

  const dragRef = useRef<
    | { mode: "orbit"; startX: number; startY: number; startYaw: number; startPitch: number }
    | { mode: "panel"; id: string; offsetX: number; offsetY: number }
    | { mode: "obstacle"; id: string; offsetX: number; offsetY: number }
    | null
  >(null);

  const buildCamera = useCallback(
    (width: number, height: number): CameraBasis => {
      const eaveZ = getEaveZ(roof);
      const peakRise = getRoofSurfaceDeltaZ(roof, roof.lengthM / 2, roof.widthM / 2);
      const target: Vec3 = {
        x: 1.4, // Shift slightly right so spacious equipment yard & EVN pole stay well centered
        y: 0.25,
        z: eaveZ * 0.55 + peakRise * 0.35,
      };
      const maxDim = Math.max(roof.lengthM + 4.5, roof.widthM + 3.5, eaveZ + peakRise) + 5.5;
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
          setZoom(0.96);
        } else if (preset === "top") {
          setYaw(0.0);
          setPitch(1.48);
          setZoom(1.04);
        } else {
          // Close-up wide view of Battery, Inverter, Load Box, 2-Way Meter & EVN Pole
          setYaw(1.32);
          setPitch(0.32);
          setZoom(1.16);
        }
      },
    }),
    [],
  );

  const drawScene = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, animPhase: number) => {
      const cam = buildCamera(width, height);
      const isNight = simHour < 6 || simHour >= 18.5;
      const isGolden = (simHour >= 6 && simHour <= 8) || (simHour >= 16 && simHour < 18.5);
      const eaveZ = getEaveZ(roof);
      const isSteelFrame = roof.mountStyle === "steel_frame" || roof.roofType === "san";
      const panelLiftZ = roof.roofType === "san" ? 0.14 : isSteelFrame ? 0.72 : 0.14;
      const shadowVec = getSunShadowVector(simHour, roof.direction);

      // 1. Sky Background
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      if (isNight) {
        sky.addColorStop(0, "#071329");
        sky.addColorStop(0.6, "#0f2242");
        sky.addColorStop(1, "#1e293b");
      } else if (isGolden) {
        sky.addColorStop(0, "#1d4ed8");
        sky.addColorStop(0.55, "#60a5fa");
        sky.addColorStop(1, "#fed7aa");
      } else {
        sky.addColorStop(0, "#0ea5e9");
        sky.addColorStop(0.55, "#bae6fd");
        sky.addColorStop(1, "#eef6ff");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      if (isNight) {
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        for (let i = 0; i < 24; i++) {
          const sx = ((i * 97) % Math.max(100, Math.floor(width))) + 10;
          const sy = ((i * 53) % Math.max(80, Math.floor(height * 0.42))) + 10;
          ctx.beginPath();
          ctx.arc(sx, sy, (i % 2) + 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const sunT = Math.max(0, Math.min(1, (simHour - 6) / 12));
        const sunAzDeg = 90 + sunT * 180;
        const relRad = ((sunAzDeg - DIRECTION_META[roof.direction].azimuthDeg) * Math.PI) / 180;
        const elevRad = (shadowVec.sunElevDeg * Math.PI) / 180;
        const sunDist = Math.max(roof.lengthM, roof.widthM) * 1.45 + 13;
        const sunWorld: Vec3 = {
          x: Math.sin(relRad) * Math.cos(elevRad) * sunDist,
          y: -Math.cos(relRad) * Math.cos(elevRad) * sunDist,
          z: eaveZ + Math.sin(elevRad) * sunDist * 0.85,
        };
        const sunProj = projectPoint(sunWorld, cam);
        if (sunProj.z > 1) {
          const glow = ctx.createRadialGradient(sunProj.x, sunProj.y, 4, sunProj.x, sunProj.y, 46);
          glow.addColorStop(0, "rgba(254, 240, 138, 0.98)");
          glow.addColorStop(0.35, "rgba(251, 191, 36, 0.55)");
          glow.addColorStop(1, "rgba(251, 191, 36, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(sunProj.x, sunProj.y, 46, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(sunProj.x, sunProj.y, 12, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Expanded Ground Yard + Equipment Courtyard Pad
      const hl = roof.lengthM / 2;
      const hw = roof.widthM / 2;
      const yardLeft = -hl - 3.8;
      const yardRight = hl + 7.2;
      const yardBack = -Math.max(hw + 3.2, 5.2);
      const yardFront = Math.max(hw + 3.6, 5.4);

      drawPolygon(
        ctx,
        [
          { x: yardLeft, y: yardBack, z: 0 },
          { x: yardRight, y: yardBack, z: 0 },
          { x: yardRight, y: yardFront, z: 0 },
          { x: yardLeft, y: yardFront, z: 0 },
        ].map((p) => projectPoint(p, cam)),
        isNight ? "#1e293b" : "#dce8d5",
        isNight ? "rgba(148,163,184,0.25)" : "rgba(100,116,139,0.28)",
        1.2,
      );

      // Paved concrete pad under house & right-side electrical zone
      drawPolygon(
        ctx,
        [
          { x: -hl - 1.0, y: -Math.max(hw + 1.1, 3.6), z: 0.02 },
          { x: hl + 4.0, y: -Math.max(hw + 1.1, 3.6), z: 0.02 },
          { x: hl + 4.0, y: Math.max(hw + 1.4, 3.9), z: 0.02 },
          { x: -hl - 1.0, y: Math.max(hw + 1.4, 3.9), z: 0.02 },
        ].map((p) => projectPoint(p, cam)),
        isNight ? "#334155" : "#e2e8f0",
        "rgba(100,116,139,0.32)",
        1,
      );

      // 3. Compass Ring Labels pushed cleanly outside the house/electrical corridor
      const compassRx = hl + 6.4;
      const compassRy = Math.max(hw + 4.2, 6.2);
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
          { x: 1.0 + Math.sin(rel) * compassRx, y: -Math.cos(rel) * compassRy, z: 0.05 },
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

      // 4. House Structure OR Open Steel Pergola (roofType === "san")
      const effectiveShape = roof.roofType === "san" ? "mono_1" : roof.roofShape;
      const backZ = eaveZ + getRoofSurfaceDeltaZ(roof, 0, 0);
      const ridgeZ = eaveZ + getRoofSurfaceDeltaZ(roof, roof.lengthM / 2, roof.widthM / 2);

      // Wide electrical corridor Y positions (generously separated by 2.8m–3.2m!)
      const eqSpreadY = Math.max(hw * 0.85, 2.7);

      if (roof.roofType === "san") {
        // 6 galvanized steel columns supporting canopy
        const colCoords: [number, number][] = [
          [-hl + 0.25, -hw + 0.25],
          [0, -hw + 0.25],
          [hl - 0.25, -hw + 0.25],
          [-hl + 0.25, hw - 0.25],
          [0, hw - 0.25],
          [hl - 0.25, hw - 0.25],
        ];
        for (const [cx, cy] of colCoords) {
          const topZ = eaveZ + getRoofSurfaceDeltaZ(roof, cx + hl, cy + hw);
          drawBox3D(ctx, cam, {
            center: { x: cx, y: cy, z: 0 },
            sizeX: 0.16,
            sizeY: 0.16,
            sizeZ: topZ,
            topColor: "#94a3b8",
            frontColor: "#64748b",
            sideColor: "#475569",
          });
        }
        // Wide technical wall on right side so Battery, Inverter & Load Box sit cleanly spaced apart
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
        // Build house walls matching roof shape (mono_1 / gable_2 / thai / nhat)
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

      // 5. Roof Surfaces (all 4 shapes rendered with true 3D faces!)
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

        // Back slope & Front slope depth-sorted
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

        for (const s of slopes) {
          drawPolygon(ctx, s.proj, s.fill, "#0f172a", 1.8);
        }

        // Bold Ridge Cap for Thai & Gable roofs
        const rA = projectPoint({ x: rL0 - hl, y: 0, z: ridgeZ + 0.04 }, cam);
        const rB = projectPoint({ x: rL1 - hl, y: 0, z: ridgeZ + 0.04 }, cam);
        ctx.strokeStyle = effectiveShape === "thai" ? "#fef3c7" : "#e2e8f0";
        ctx.lineWidth = effectiveShape === "thai" ? 3.2 : 2.2;
        ctx.beginPath();
        ctx.moveTo(rA.x, rA.y);
        ctx.lineTo(rB.x, rB.y);
        ctx.stroke();
      } else {
        // Japanese Hip Roof (Mái Nhật — 4 sloped faces meeting at central ridge)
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
          { pts: [pBL, pBR, pR1, pR0], fill: altRoofColor }, // Back
          { pts: [pFL, pFR, pR1, pR0], fill: baseRoofColor }, // Front
          { pts: [pBL, pFL, pR0], fill: altRoofColor }, // Left triangle
          { pts: [pBR, pFR, pR1], fill: baseRoofColor }, // Right triangle
        ]
          .map((f) => {
            const proj = f.pts.map((p) => projectPoint(p, cam));
            const avgZ = proj.reduce((sum, p) => sum + p.z, 0) / proj.length;
            return { ...f, proj, avgZ };
          })
          .sort((a, b) => b.avgZ - a.avgZ);

        for (const f of hipFaces) {
          drawPolygon(ctx, f.proj, f.fill, "#0f172a", 1.7);
        }
        // Highlight hip ridge lines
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

      // Roof ribs / tile grid lines mapped cleanly onto roof surface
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

      // Concrete parapet border if flat concrete roof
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

      // Roof dimension pills neatly outside roof edges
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

      // 6. Real-Time Sun Shadows cast by Obstacles
      if (shadowVec.isDay) {
        for (const obs of obstacles) {
          if (obs.heightM < 0.45) continue;
          const sx = obs.x + shadowVec.dx * obs.heightM * 0.65;
          const sy = obs.y + shadowVec.dy * obs.heightM * 0.65;
          const hwO = obs.widthM / 2;
          const hdO = obs.depthM / 2;
          const clampX = (v: number) => Math.max(0, Math.min(roof.lengthM, v));
          const clampY = (v: number) => Math.max(0, Math.min(roof.widthM, v));
          const shadowQuad = [
            roofLocalToWorld(roof, clampX(obs.x - hwO), clampY(obs.y - hdO), 0.02),
            roofLocalToWorld(roof, clampX(obs.x + hwO), clampY(obs.y + hdO), 0.02),
            roofLocalToWorld(roof, clampX(sx + hwO), clampY(sy + hdO), 0.02),
            roofLocalToWorld(roof, clampX(sx - hwO), clampY(sy - hdO), 0.02),
          ].map((p) => projectPoint(p, cam));
          drawPolygon(ctx, shadowQuad, "rgba(15, 23, 42, 0.28)");
        }
      }

      // 7. Depth-Sorted Solar Panels & Obstacles on Roof
      type RoofDrawable = { depth: number; draw: () => void };
      const roofDrawables: RoofDrawable[] = [];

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

            // Cell grid lines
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

            if (!isNight && !hasConflict && !isShaded) {
              drawPolygon(
                ctx,
                [
                  pCorners[0],
                  { x: (pCorners[0].x + pCorners[1].x) * 0.52, y: (pCorners[0].y + pCorners[1].y) * 0.52 },
                  { x: (pCorners[3].x + pCorners[2].x) * 0.28, y: (pCorners[3].y + pCorners[2].y) * 0.28 },
                  pCorners[3],
                ],
                "rgba(255,255,255,0.09)",
              );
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
            if (obs.type === "tree") {
              drawBox3D(ctx, cam, {
                center: baseWorld,
                sizeX: 0.34,
                sizeY: 0.34,
                sizeZ: obs.heightM * 0.52,
                topColor: "#78350f",
                frontColor: "#92400e",
                sideColor: "#78350f",
              });
              const crownCenter = projectPoint(
                { x: baseWorld.x, y: baseWorld.y, z: baseWorld.z + obs.heightM * 0.72 },
                cam,
              );
              const radiusPx = Math.max(16, (obs.widthM * 0.55 * cam.focal) / Math.max(2, crownCenter.z));
              const grad = ctx.createRadialGradient(
                crownCenter.x - radiusPx * 0.25,
                crownCenter.y - radiusPx * 0.25,
                radiusPx * 0.15,
                crownCenter.x,
                crownCenter.y,
                radiusPx,
              );
              grad.addColorStop(0, "#4ade80");
              grad.addColorStop(0.65, "#16a34a");
              grad.addColorStop(1, "#14532d");
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(crownCenter.x, crownCenter.y, radiusPx, 0, Math.PI * 2);
              ctx.fill();
              if (isSel) {
                ctx.strokeStyle = "#38bdf8";
                ctx.lineWidth = 2.5;
                ctx.stroke();
              }
            } else if (obs.type === "water_tank") {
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
      for (const item of roofDrawables) item.draw();

      // =========================================================================
      // 8. WIDE-SPACED ELECTRICAL STATIONS (Zero label overlap!)
      //    - Battery (Back-Right)    <-- ~2.7m -->
      //    - Inverter (Center-Right) <-- ~2.8m -->
      //    - Home Load Box (Front-Right)
      //    - 2-Way EVN Meter Pillar (Mid-Yard Right, +2.6m out)
      //    - EVN Utility Pole (Far-Yard Right, +5.2m out)
      // =========================================================================
      const wallX = hl + 0.25;
      const batScaleH = battery.kwh > 0 ? Math.max(0.65, Math.min(1.65, battery.heightMm / 1000)) : 0;
      const batScaleW = battery.kwh > 0 ? Math.max(0.5, Math.min(0.7, battery.widthMm / 1000)) : 0;

      const batCenter: Vec3 = { x: wallX, y: -eqSpreadY, z: 0.2 };
      const invCenter: Vec3 = { x: wallX, y: -0.1, z: 1.45 };
      const loadCenter: Vec3 = { x: wallX, y: eqSpreadY, z: 1.15 };
      const meterPillarBase: Vec3 = { x: hl + 2.75, y: eqSpreadY * 0.48, z: 0 };
      const meterBoxCenter: Vec3 = { x: meterPillarBase.x, y: meterPillarBase.y, z: 1.25 };
      const evnPoleBase: Vec3 = { x: hl + 5.25, y: eqSpreadY * 0.92, z: 0 };

      const drawBadge = (worldPos: Vec3, bg: string, text: string, textColor = "#ffffff") => {
        const pt = projectPoint(worldPos, cam);
        ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const w = ctx.measureText(text).width + 14;
        ctx.fillStyle = bg;
        drawRoundRectPath(ctx, pt.x - w / 2, pt.y - 10, w, 20, 6);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = textColor;
        ctx.fillText(text, pt.x, pt.y + 0.5);
      };

      // A. Inverter
      drawBox3D(ctx, cam, {
        center: invCenter,
        sizeX: 0.3,
        sizeY: 0.58,
        sizeZ: 0.72,
        topColor: "#f8fafc",
        frontColor: "#e2e8f0",
        sideColor: "#ffffff",
        strokeColor: "#003da5",
      });
      drawBadge(
        { x: wallX + 0.25, y: invCenter.y, z: invCenter.z + 1.0 },
        "#003da5",
        `Inverter ${inverter.powerKw}kW`,
      );

      // B. Lithium Battery Cabinet (Orange Accent matching Inverter <-> Battery wire!)
      if (battery.kwh > 0) {
        drawBox3D(ctx, cam, {
          center: batCenter,
          sizeX: 0.34,
          sizeY: batScaleW,
          sizeZ: batScaleH,
          topColor: "#fb923c",
          frontColor: "#f97316",
          sideColor: "#c2410c",
          strokeColor: "#9a3412",
        });
        drawBadge(
          { x: wallX + 0.25, y: batCenter.y, z: batCenter.z + batScaleH + 0.38 },
          "#ea580c",
          `Pin ${battery.kwh}kWh · ${powerFlow.batterySocPct}%`,
        );
      }

      // C. Home Load Distribution Panel (Green Accent matching Inverter -> Load wire!)
      drawBox3D(ctx, cam, {
        center: loadCenter,
        sizeX: 0.26,
        sizeY: 0.48,
        sizeZ: 0.58,
        topColor: powerFlow.houseBlackout ? "#94a3b8" : "#4ade80",
        frontColor: powerFlow.houseBlackout ? "#64748b" : "#16a34a",
        sideColor: powerFlow.houseBlackout ? "#475569" : "#15803d",
        strokeColor: "#14532d",
      });
      drawBadge(
        { x: wallX + 0.25, y: loadCenter.y, z: loadCenter.z + 0.85 },
        powerFlow.houseBlackout ? "#dc2626" : "#16a34a",
        powerFlow.houseBlackout ? "Tủ nhà: MẤT ĐIỆN" : `Tủ điện nhà (${powerFlow.loadKw.toFixed(1)}kW)`,
      );

      // D. Dedicated 2-Way EVN Meter Pillar (Between EVN Pole & Inverter)
      drawBox3D(ctx, cam, {
        center: meterPillarBase,
        sizeX: 0.16,
        sizeY: 0.16,
        sizeZ: 1.35,
        topColor: "#94a3b8",
        frontColor: "#64748b",
        sideColor: "#475569",
      });
      drawBox3D(ctx, cam, {
        center: meterBoxCenter,
        sizeX: 0.28,
        sizeY: 0.38,
        sizeZ: 0.48,
        topColor: "#e0f2fe",
        frontColor: "#bae6fd",
        sideColor: "#7dd3fc",
        strokeColor: "#0284c7",
      });
      drawBadge(
        { x: meterPillarBase.x, y: meterPillarBase.y, z: meterBoxCenter.z + 0.78 },
        "#0369a1",
        `Đồng hồ 2 chiều (${roof.gridPhase}P)`,
      );

      // E. EVN Utility Pole
      drawBox3D(ctx, cam, {
        center: evnPoleBase,
        sizeX: 0.22,
        sizeY: 0.22,
        sizeZ: 3.7,
        topColor: "#94a3b8",
        frontColor: "#64748b",
        sideColor: "#475569",
      });
      drawBox3D(ctx, cam, {
        center: { x: evnPoleBase.x, y: evnPoleBase.y, z: 3.38 },
        sizeX: 0.14,
        sizeY: 1.25,
        sizeZ: 0.12,
        topColor: "#cbd5e1",
        frontColor: "#475569",
        sideColor: "#334155",
      });
      drawBadge(
        { x: evnPoleBase.x, y: evnPoleBase.y, z: 3.98 },
        powerFlow.gridOutage ? "#dc2626" : "#0284c7",
        powerFlow.gridOutage
          ? "Trụ EVN: MẤT ĐIỆN"
          : powerFlow.gridKw > 0.05
            ? `Trụ EVN (+${powerFlow.gridKw.toFixed(1)}kW)`
            : "Trụ điện EVN (0kW)",
      );

      // =========================================================================
      // 9. AUTO-ROUTED COLORED WIRES + SAME-COLOR DIRECTIONAL ARROWS (NO DOTS!)
      //    - DC Solar -> Inverter: 2 parallel cables RED (#dc2626) & BLACK (#111827)
      //    - Inverter -> Home Load: GREEN (#16a34a)
      //    - Inverter <-> Battery: ORANGE (#f97316)
      //    - EVN Pole -> 2-Way Meter -> Inverter: SKY BLUE (#0284c7)
      // =========================================================================
      const drawArrowCable = (
        points3D: Vec3[],
        color: string,
        active: boolean,
        reverse: boolean,
        widthPx = 2.6,
        arrowSpacing = 38,
      ) => {
        if (points3D.length < 2) return;
        const pts = points3D.map((p) => projectPoint(p, cam));
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = active ? color : "rgba(148,163,184,0.5)";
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
          if (totalLen > 18) {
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

                  // Crisp directional arrow head in the EXACT same color as the wire!
                  ctx.save();
                  ctx.translate(px, py);
                  ctx.rotate(angle);
                  ctx.fillStyle = color;
                  ctx.beginPath();
                  ctx.moveTo(6.5, 0);
                  ctx.lineTo(-4.5, -4.6);
                  ctx.lineTo(-2.2, 0);
                  ctx.lineTo(-4.5, 4.6);
                  ctx.closePath();
                  ctx.fill();
                  ctx.restore();
                  break;
                }
                acc += segLens[s];
              }
            }
          }
        }
        ctx.restore();
      };

      if (showWiring) {
        const invTop: Vec3 = { x: wallX + 0.16, y: invCenter.y, z: invCenter.z + 0.65 };
        const invMid: Vec3 = { x: wallX + 0.16, y: invCenter.y, z: invCenter.z + 0.32 };
        const invBot: Vec3 = { x: wallX + 0.16, y: invCenter.y, z: invCenter.z + 0.08 };

        // 1. SOLAR DC -> INVERTER: 2 parallel cables RED (+) & BLACK (-) from clean array busbar!
        if (panels.length > 0) {
          const avgX = panels.reduce((s, p) => s + p.x, 0) / panels.length;
          const maxX = Math.min(roof.lengthM - 0.15, Math.max(...panels.map((p) => p.x)) + 0.25);
          const avgY = panels.reduce((s, p) => s + p.y, 0) / panels.length;

          const startPos = roofLocalToWorld(roof, avgX, avgY, panelLiftZ + 0.05);
          const edgePos = roofLocalToWorld(roof, maxX, avgY, 0.12);
          const dropTopPos: Vec3 = { x: wallX + 0.18, y: invCenter.y, z: edgePos.z };
          const dcActive = powerFlow.solarKw > 0.05 && !powerFlow.houseBlackout;

          // RED DC (+) wire
          drawArrowCable(
            [
              { x: startPos.x, y: startPos.y - 0.09, z: startPos.z },
              { x: edgePos.x, y: edgePos.y - 0.09, z: edgePos.z },
              { x: dropTopPos.x, y: dropTopPos.y - 0.09, z: dropTopPos.z },
              { x: invTop.x, y: invTop.y - 0.09, z: invTop.z },
            ],
            "#dc2626",
            dcActive,
            false,
            2.4,
            34,
          );

          // BLACK DC (-) wire
          drawArrowCable(
            [
              { x: startPos.x, y: startPos.y + 0.09, z: startPos.z },
              { x: edgePos.x, y: edgePos.y + 0.09, z: edgePos.z },
              { x: dropTopPos.x, y: dropTopPos.y + 0.09, z: dropTopPos.z },
              { x: invTop.x, y: invTop.y + 0.09, z: invTop.z },
            ],
            "#111827",
            dcActive,
            false,
            2.4,
            34,
          );
        }

        // 2. INVERTER <-> BATTERY: ORANGE (#f97316) — flows to Battery when charging, reverses when discharging!
        if (battery.kwh > 0) {
          const batTop: Vec3 = { x: wallX + 0.16, y: batCenter.y, z: batCenter.z + batScaleH };
          const batPath: Vec3[] = [
            { x: invBot.x, y: invBot.y - 0.22, z: invBot.z },
            { x: wallX + 0.26, y: (invCenter.y + batCenter.y) / 2, z: invBot.z },
            { x: wallX + 0.26, y: batCenter.y, z: Math.max(invBot.z, batTop.z + 0.15) },
            batTop,
          ];
          const batActive = Math.abs(powerFlow.batteryKw) > 0.05;
          const isDischarging = powerFlow.batteryKw < -0.05;
          drawArrowCable(batPath, "#f97316", batActive, isDischarging, 2.8, 36);
        }

        // 3. INVERTER -> HOME LOAD BOX: GREEN (#16a34a)
        const loadPath: Vec3[] = [
          { x: invBot.x, y: invBot.y + 0.22, z: invBot.z },
          { x: wallX + 0.26, y: (invCenter.y + loadCenter.y) / 2, z: loadCenter.z + 0.3 },
          { x: wallX + 0.16, y: loadCenter.y, z: loadCenter.z + 0.3 },
        ];
        drawArrowCable(
          loadPath,
          "#16a34a",
          !powerFlow.houseBlackout && powerFlow.loadKw > 0.05,
          false,
          2.8,
          36,
        );

        // 4. EVN UTILITY POLE -> 2-WAY METER -> INVERTER: SKY BLUE (#0284c7)
        const gridActive = !powerFlow.gridOutage && powerFlow.gridKw > 0.05;
        const gridColor = powerFlow.gridOutage ? "#dc2626" : "#0284c7";
        const poleToMeter: Vec3[] = [
          { x: evnPoleBase.x, y: evnPoleBase.y, z: 3.25 },
          { x: (evnPoleBase.x + meterPillarBase.x) / 2, y: (evnPoleBase.y + meterPillarBase.y) / 2, z: 2.3 },
          { x: meterPillarBase.x, y: meterPillarBase.y, z: meterBoxCenter.z + 0.45 },
        ];
        const meterToInv: Vec3[] = [
          { x: meterPillarBase.x - 0.14, y: meterPillarBase.y, z: meterBoxCenter.z + 0.25 },
          { x: (meterPillarBase.x + wallX) / 2, y: (meterPillarBase.y + invCenter.y) / 2, z: 1.72 },
          { x: wallX + 0.24, y: invCenter.y + 0.25, z: invMid.z },
          invMid,
        ];
        drawArrowCable(poleToMeter, gridColor, gridActive, false, 2.7, 38);
        drawArrowCable(meterToInv, gridColor, gridActive, false, 2.7, 38);
      }
    },
    [
      roof,
      panels,
      obstacles,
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
          const animPhase = (now % 1500) / 1500;
          drawScene(ctx, w, h, animPhase);
        }
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [drawScene]);

  const hitTestRoof = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const cam = buildCamera(rect.width, rect.height);
      const isSteelFrame = roof.mountStyle === "steel_frame" || roof.roofType === "san";
      const panelLiftZ = roof.roofType === "san" ? 0.14 : isSteelFrame ? 0.72 : 0.14;

      const obsHit = raycastToRoof(sx, sy, cam, roof, 0.35);
      if (obsHit) {
        for (let i = obstacles.length - 1; i >= 0; i--) {
          const obs = obstacles[i];
          if (
            Math.abs(obsHit.rx - obs.x) <= obs.widthM / 2 + 0.25 &&
            Math.abs(obsHit.ry - obs.y) <= obs.depthM / 2 + 0.25
          ) {
            return { kind: "obstacle" as const, id: obs.id, rx: obsHit.rx, ry: obsHit.ry, itemX: obs.x, itemY: obs.y };
          }
        }
      }

      const panelHit = raycastToRoof(sx, sy, cam, roof, panelLiftZ);
      if (panelHit) {
        for (let i = panels.length - 1; i >= 0; i--) {
          const p = panels[i];
          const fp = getPanelFootprint(panelModel, p.orientation);
          if (
            Math.abs(panelHit.rx - p.x) <= fp.w / 2 + 0.14 &&
            Math.abs(panelHit.ry - p.y) <= fp.d / 2 + 0.14
          ) {
            return { kind: "panel" as const, id: p.id, rx: panelHit.rx, ry: panelHit.ry, itemX: p.x, itemY: p.y };
          }
        }
      }
      return null;
    },
    [buildCamera, roof, obstacles, panels, panelModel],
  );

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const hit = hitTestRoof(e.clientX, e.clientY);
    if (hit) {
      onSelect({ kind: hit.kind, id: hit.id });
      dragRef.current = {
        mode: hit.kind,
        id: hit.id,
        offsetX: hit.itemX - hit.rx,
        offsetY: hit.itemY - hit.ry,
      };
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
      const hit = hitTestRoof(e.clientX, e.clientY);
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
    const cam = buildCamera(rect.width, rect.height);
    const isSteelFrame = roof.mountStyle === "steel_frame" || roof.roofType === "san";
    const lift = drag.mode === "panel" ? (roof.roofType === "san" ? 0.14 : isSteelFrame ? 0.72 : 0.14) : 0.35;
    const hit = raycastToRoof(e.clientX - rect.left, e.clientY - rect.top, cam, roof, lift);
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

  return (
    <div
      ref={containerRef}
      className="relative h-[490px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-inner sm:h-[570px]"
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
      </div>

      {/* Top-Right Camera Presets */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-xl bg-slate-950/75 p-1 text-white backdrop-blur">
        <button
          type="button"
          onClick={() => {
            setYaw(0.72);
            setPitch(0.54);
            setZoom(0.96);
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
            setZoom(1.04);
          }}
          title="Nhìn thẳng từ trên xuống để xếp pin"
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
            setZoom(1.16);
          }}
          title="Nhìn rộng khu Tủ điện, Inverter, Pin & Đồng hồ"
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
            setZoom(0.96);
          }}
          aria-label="Đặt lại góc nhìn"
          className="rounded-lg p-1 transition hover:bg-white/20"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Bottom Live Power Flow Color Legend matching exact requested wire colors */}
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
                ☁ {analysis.shadedCount} tấm bị bóng che (-{analysis.shadingLossPct}%)
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
});
