"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BatteryCharging,
  Building2,
  Cable,
  Calculator,
  CheckCircle2,
  Compass,
  CopyPlus,
  Cpu,
  ExternalLink,
  FileDown,
  Home,
  Layers,
  Leaf,
  MapPin,
  MessageCircle,
  Minus,
  Move,
  Pause,
  Phone,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  TreePine,
  TrendingUp,
  Wand2,
  Zap,
  ZapOff,
} from "lucide-react";
import {
  buildVietnameseUrl,
  resolveBrandDirectoryItem,
} from "@/lib/brand-links";
import { KHOATOM_SUPPORT_ADVISORS } from "@/lib/support-contacts";
import {
  analyzeRoofLayout,
  autoFillRoofPanels,
  BATTERY_CATALOG,
  calculateDesignEconomics,
  clampEquipment3D,
  clampOutsideHouse,
  DIRECTION_META,
  getDefaultEquipmentPositions,
  getEquipmentExteriorMargin,
  getEquipmentHeightRange,
  getFloorElevationZ,
  GROUND_TREE_PRESETS,
  INVERTER_CATALOG,
  OBSTACLE_CATALOG,
  PANEL_CATALOG,
  recommendInverter,
  REGION_ZONES,
  ROOF_SHAPES,
  ROOF_TYPES,
  type EquipmentKey,
  type EquipmentPositions,
  type GridPhase,
  type GroundTreeSize,
  type HouseDirection,
  type MountStyle,
  type ObstacleType,
  type PanelOrientation,
  type PlacedGroundTree,
  type PlacedObstacle,
  type PlacedPanel,
  type RegionZone,
  type RoofCondition,
  type RoofConfig,
  type RoofShape,
  type RoofType,
} from "@/lib/solar-roof-catalog";
import {
  SolarRoof3DCanvas,
  type PowerFlowState,
  type SelectedItem,
  type SolarRoof3DCanvasHandle,
} from "@/components/SolarRoof3DCanvas";
import { formatVnd } from "@/lib/utils";
import type { ElectricityType } from "@/lib/calculator";

type ControlTab = "roof" | "equipment" | "obstacles";

const INITIAL_ROOF: RoofConfig = {
  roofType: "tole",
  roofShape: "mono_1",
  lengthM: 10,
  widthM: 6,
  slopeDeg: 12,
  floors: 2,
  mountStyle: "flush",
  direction: "S",
  region: "south_central",
  gridPhase: 1,
  roofCondition: "good",
};

const INITIAL_OBSTACLES: PlacedObstacle[] = [
  {
    id: "obs-tank-init",
    type: "water_tank",
    x: 1.35,
    y: 1.35,
    widthM: 1.35,
    depthM: 1.35,
    heightM: 1.85,
    label: "Bồn nước",
  },
];

const INITIAL_GROUND_TREES: PlacedGroundTree[] = [
  {
    id: "gtree-init-1",
    x: -6.8,
    y: 1.8,
    size: "large",
    heightM: GROUND_TREE_PRESETS.large.heightM,
    crownM: GROUND_TREE_PRESETS.large.crownM,
    label: "Cây lớn",
  },
];

const EQUIPMENT_LABELS: Record<EquipmentKey, string> = {
  inverter: "Biến tần Inverter",
  battery: "Pin lưu trữ Lithium",
  loadBox: "Tủ điện nhà",
  meter: "Công tơ 2 chiều EVN",
  evnPole: "Trụ điện EVN",
};

const DIRECTIONS_ORDER: HouseDirection[] = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

const ELEC_TYPE_OPTIONS: { id: ElectricityType; label: string }[] = [
  { id: "residential", label: "Sinh hoạt (5 bậc QĐ 2892)" },
  { id: "business", label: "Kinh doanh hạ áp" },
  { id: "industrial", label: "Sản xuất / Lưu trú" },
  { id: "ev_charging", label: "Trạm sạc xe điện" },
];

export function SolarRoofBuilder({ hotline = "0856 264 686" }: { hotline?: string }) {
  const canvasRef = useRef<SolarRoof3DCanvasHandle | null>(null);

  const [activeTab, setActiveTab] = useState<ControlTab>("roof");
  const [roof, setRoof] = useState<RoofConfig>(INITIAL_ROOF);
  const [panelModelId, setPanelModelId] = useState<string>(PANEL_CATALOG[0].id);
  const [panelOrientation, setPanelOrientation] = useState<PanelOrientation>("portrait");
  const [batteryId, setBatteryId] = useState<string>("gigabox-10");
  const [autoInverter, setAutoInverter] = useState<boolean>(true);
  const [manualInverterId, setManualInverterId] = useState<string>("deye-8-hybrid");
  const [includeTwoWayMeter, setIncludeTwoWayMeter] = useState<boolean>(true);

  const [obstacles, setObstacles] = useState<PlacedObstacle[]>(INITIAL_OBSTACLES);
  const [groundTrees, setGroundTrees] = useState<PlacedGroundTree[]>(INITIAL_GROUND_TREES);
  const [equipmentPos, setEquipmentPos] = useState<EquipmentPositions>(() =>
    getDefaultEquipmentPositions(INITIAL_ROOF),
  );
  const [panels, setPanels] = useState<PlacedPanel[]>(() =>
    autoFillRoofPanels(INITIAL_ROOF, INITIAL_OBSTACLES, PANEL_CATALOG[0], "portrait", 12),
  );
  const [selected, setSelected] = useState<SelectedItem>(null);

  // Simulation & 24h Demo Video controls
  const [simHour, setSimHour] = useState<number>(12);
  const [isPlaying24h, setIsPlaying24h] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<0.5 | 1 | 2>(1);
  const [gridOutage, setGridOutage] = useState<boolean>(false);
  const [showWiring, setShowWiring] = useState<boolean>(true);

  // Economic input controls
  const [monthlyBillStr, setMonthlyBillStr] = useState<string>("3500000");
  const [electricityType, setElectricityType] = useState<ElectricityType>("residential");
  const [daytimeRatioPct, setDaytimeRatioPct] = useState<number>(45);

  // Lead submit state
  const [showLeadBox, setShowLeadBox] = useState<boolean>(false);
  const [leadName, setLeadName] = useState<string>("");
  const [leadPhone, setLeadPhone] = useState<string>("");
  const [leadAddress, setLeadAddress] = useState<string>("");
  const [leadSending, setLeadSending] = useState<boolean>(false);
  const [leadSent, setLeadSent] = useState<boolean>(false);
  const [leadError, setLeadError] = useState<string>("");

  const panelModel = useMemo(
    () => PANEL_CATALOG.find((p) => p.id === panelModelId) ?? PANEL_CATALOG[0],
    [panelModelId],
  );
  const batteryModel = useMemo(
    () => BATTERY_CATALOG.find((b) => b.id === batteryId) ?? BATTERY_CATALOG[0],
    [batteryId],
  );

  const analysis = useMemo(
    () => analyzeRoofLayout(roof, panels, obstacles, panelModel, simHour, groundTrees),
    [roof, panels, obstacles, panelModel, simHour, groundTrees],
  );

  const inverterModel = useMemo(() => {
    if (autoInverter) {
      return recommendInverter(analysis.totalKwp, batteryModel.kwh, roof.gridPhase);
    }
    return (
      INVERTER_CATALOG.find((i) => i.id === manualInverterId) ??
      recommendInverter(analysis.totalKwp, batteryModel.kwh, roof.gridPhase)
    );
  }, [autoInverter, manualInverterId, analysis.totalKwp, batteryModel.kwh, roof.gridPhase]);

  const economics = useMemo(
    () =>
      calculateDesignEconomics({
        roof,
        panelCount: panels.length,
        panelModel,
        inverter: inverterModel,
        battery: batteryModel,
        shadingLossPct: analysis.dailyAvgShadingLossPct,
        includeTwoWayMeter,
        monthlyBillVnd: Number(monthlyBillStr) || 0,
        electricityType,
        daytimeRatioPct,
      }),
    [
      roof,
      panels.length,
      panelModel,
      inverterModel,
      batteryModel,
      analysis.dailyAvgShadingLossPct,
      includeTwoWayMeter,
      monthlyBillStr,
      electricityType,
      daytimeRatioPct,
    ],
  );

  // True 24-hour step-by-step energy balance timeline (15-min steps, 2-day steady-state warm-up)
  // Guarantees realistic Lithium BMS behavior:
  // - Discharges in evening/night down to 20% reserve floor
  // - Once at 20%, locks strictly at 20% and switches seamlessly to EVN Grid until next morning's sunlight charges it back up!
  const timeline24h = useMemo(() => {
    const isHybrid = batteryModel.kwh > 0 && inverterModel.type === "hybrid";
    const stepsPerDay = 96; // 15-minute intervals (0.25h)
    const dt = 0.25;
    const minReservePct = 20;
    const emergencyFloorPct = 10;
    const dirFactor = DIRECTION_META[roof.direction].yieldFactor;
    const shadeFactor = 1 - analysis.shadingLossPct / 100;
    const bill = Number(monthlyBillStr) || 3_500_000;
    const baseLoadKw = Math.max(0.75, (bill / 3_000_000) * 1.25);
    const dayBias = Math.max(0.65, Math.min(1.35, daytimeRatioPct / 45));
    const nightBias = Math.max(0.7, Math.min(1.4, (100 - daytimeRatioPct) / 55));

    const calcInstantLoad = (h: number): number => {
      if (h < 5.5) return baseLoadKw * 0.55 * nightBias;
      if (h < 9) return baseLoadKw * 0.9 * dayBias;
      if (h < 16.5) return baseLoadKw * 1.08 * dayBias;
      if (h < 22.5) return baseLoadKw * 1.65 * nightBias;
      return baseLoadKw * 0.85 * nightBias;
    };

    const calcInstantSolar = (h: number): number => {
      if (h <= 6 || h >= 18 || analysis.totalKwp <= 0) return 0;
      const bell = Math.sin(((h - 6) / 12) * Math.PI);
      return Math.max(0, analysis.totalKwp * Math.pow(bell, 1.15) * 0.88 * dirFactor * shadeFactor);
    };

    let soc = isHybrid ? 40 : 0;
    const result: PowerFlowState[] = [];

    // Run 2 cycles (day 0 = warm-up to reach true diurnal equilibrium, day 1 = recorded 24h timeline)
    for (let day = 0; day < 2; day++) {
      for (let s = 0; s < stepsPerDay; s++) {
        const h = s * dt;
        const solarRaw = calcInstantSolar(h);
        const loadKw = Number(calcInstantLoad(h).toFixed(2));

        if (gridOutage && !isHybrid) {
          if (day === 1) {
            result.push({
              solarKw: 0,
              loadKw: 0,
              batteryKw: 0,
              gridKw: 0,
              batterySocPct: 0,
              gridOutage: true,
              houseBlackout: true,
            });
          }
          continue;
        }

        let solarKw = Number(solarRaw.toFixed(2));
        let batteryKw = 0;
        let gridKw = 0;
        let houseBlackout = false;

        if (isHybrid) {
          const maxChargeKw = Math.min(inverterModel.powerKw, batteryModel.kwh * 0.5);
          const maxDischargeKw = Math.min(inverterModel.powerKw, batteryModel.kwh * 0.55);

          if (solarRaw >= loadKw) {
            // Daytime surplus -> charge battery smoothly up to 100%
            const surplus = solarRaw - loadKw;
            if (soc < 100) {
              const roomKwh = ((100 - soc) / 100) * batteryModel.kwh;
              const chargeKw = Math.min(surplus, maxChargeKw, roomKwh / (dt * 0.95));
              soc = Math.min(100, soc + ((chargeKw * dt * 0.95) / batteryModel.kwh) * 100);
              batteryKw = Number(chargeKw.toFixed(2));
            } else {
              batteryKw = 0;
            }
            gridKw = 0;
          } else {
            // Deficit -> discharge battery down to reserve floor, then hold steady & switch to EVN Grid
            const deficit = loadKw - solarRaw;
            const floorPct = gridOutage ? emergencyFloorPct : minReservePct;
            const availKwh = Math.max(0, ((soc - floorPct) / 100) * batteryModel.kwh);

            if (availKwh > 0.002) {
              const dischargeKw = Math.min(deficit, maxDischargeKw, availKwh / dt);
              soc = Math.max(floorPct, soc - ((dischargeKw * dt) / batteryModel.kwh) * 100);
              batteryKw = Number((-dischargeKw).toFixed(2));
              const remain = Math.max(0, deficit - dischargeKw);
              if (gridOutage) {
                gridKw = 0;
                if (remain > 0.15) houseBlackout = true;
              } else {
                gridKw = Number(remain.toFixed(2));
              }
            } else {
              // At reserve floor (20% on-grid): hold fixed at 20% and use EVN Grid until next day's sun!
              soc = floorPct;
              batteryKw = 0;
              if (gridOutage) {
                gridKw = 0;
                solarKw = 0;
                houseBlackout = true;
              } else {
                gridKw = Number(deficit.toFixed(2));
              }
            }
          }
        } else {
          // On-grid without battery
          gridKw = Number(Math.max(0, loadKw - solarRaw).toFixed(2));
        }

        if (day === 1) {
          result.push({
            solarKw: houseBlackout ? 0 : solarKw,
            loadKw: houseBlackout ? 0 : loadKw,
            batteryKw,
            gridKw,
            batterySocPct: isHybrid ? Math.round(soc) : 0,
            gridOutage,
            houseBlackout,
          });
        }
      }
    }

    return result;
  }, [
    batteryModel.kwh,
    inverterModel.type,
    inverterModel.powerKw,
    roof.direction,
    analysis.totalKwp,
    analysis.shadingLossPct,
    monthlyBillStr,
    daytimeRatioPct,
    gridOutage,
  ]);

  const powerFlow: PowerFlowState = useMemo(() => {
    const idx = Math.max(0, Math.min(95, Math.floor((((simHour % 24) + 24) % 24) * 4)));
    return (
      timeline24h[idx] ?? {
        solarKw: 0,
        loadKw: 0,
        batteryKw: 0,
        gridKw: 0,
        batterySocPct: 0,
        gridOutage,
        houseBlackout: false,
      }
    );
  }, [timeline24h, simHour, gridOutage]);

  // Auto-keep all exterior equipment & ground trees strictly outside house walls & within floor height when house dimensions change
  useEffect(() => {
    setEquipmentPos((prev) => ({
      battery: clampEquipment3D("battery", prev.battery.x, prev.battery.y, prev.battery.z, roof),
      inverter: clampEquipment3D("inverter", prev.inverter.x, prev.inverter.y, prev.inverter.z, roof),
      loadBox: clampEquipment3D("loadBox", prev.loadBox.x, prev.loadBox.y, prev.loadBox.z, roof),
      meter: clampEquipment3D("meter", prev.meter.x, prev.meter.y, prev.meter.z, roof),
      evnPole: clampEquipment3D("evnPole", prev.evnPole.x, prev.evnPole.y, 0, roof),
    }));
    setGroundTrees((prev) =>
      prev.map((t) => {
        const clamped = clampOutsideHouse(t.x, t.y, roof, t.crownM * 0.35 + 0.55);
        return clamped.x === t.x && clamped.y === t.y ? t : { ...t, x: clamped.x, y: clamped.y };
      }),
    );
  }, [roof]);

  // Smooth 24h Timelapse Demo Video loop
  useEffect(() => {
    if (!isPlaying24h) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dtSec = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      // At 1x speed: 24 hours completes in ~18 seconds (1.33 hours/sec)
      setSimHour((prev) => {
        const next = prev + dtSec * 1.35 * playSpeed;
        return next >= 24 ? next - 24 : next;
      });
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying24h, playSpeed]);

  // Keyboard shortcuts: R to rotate selected panel, Delete to remove selected item
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!selected) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        if (selected.kind === "panel") {
          setPanels((prev) => prev.filter((p) => p.id !== selected.id));
          setSelected(null);
        } else if (selected.kind === "obstacle") {
          setObstacles((prev) => prev.filter((o) => o.id !== selected.id));
          setSelected(null);
        } else if (selected.kind === "ground_tree") {
          setGroundTrees((prev) => prev.filter((t) => t.id !== selected.id));
          setSelected(null);
        }
      } else if ((e.key === "r" || e.key === "R") && selected.kind === "panel") {
        e.preventDefault();
        setPanels((prev) =>
          prev.map((p) =>
            p.id === selected.id
              ? { ...p, orientation: p.orientation === "portrait" ? "landscape" : "portrait" }
              : p,
          ),
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  function handleRoofTypeChange(nextType: RoofType) {
    const meta = ROOF_TYPES.find((r) => r.id === nextType) ?? ROOF_TYPES[0];
    setRoof((prev) => ({
      ...prev,
      roofType: nextType,
      roofShape: nextType === "san" ? "mono_1" : prev.roofShape,
      slopeDeg: meta.defaultSlope,
      mountStyle: meta.forceSteelFrame ? "steel_frame" : prev.mountStyle,
    }));
  }

  function handleRoofShapeChange(nextShape: RoofShape) {
    const meta = ROOF_SHAPES.find((s) => s.id === nextShape) ?? ROOF_SHAPES[0];
    setRoof((prev) => ({
      ...prev,
      roofShape: nextShape,
      roofType: prev.roofType === "san" && nextShape !== "mono_1" ? "ngoi" : prev.roofType,
      slopeDeg: meta.defaultSlope,
    }));
  }

  function handleAutoFill(orient: PanelOrientation = panelOrientation) {
    setPanelOrientation(orient);
    const nextPanels = autoFillRoofPanels(roof, obstacles, panelModel, orient, 40);
    setPanels(nextPanels);
    setSelected(null);
  }

  function handleAddPanel(orient: PanelOrientation = panelOrientation) {
    const base =
      selected?.kind === "panel"
        ? panels.find((p) => p.id === selected.id)
        : panels[panels.length - 1];
    const targetX = base ? base.x + 1.25 : roof.lengthM / 2;
    const targetY = base ? base.y : roof.widthM / 2;
    const clampedX =
      targetX > roof.lengthM - 0.8
        ? Number(Math.max(0.8, Math.min(roof.lengthM - 0.8, roof.lengthM * 0.3 + Math.random() * 2)).toFixed(2))
        : Number(targetX.toFixed(2));
    const clampedY = Number(Math.max(0.8, Math.min(roof.widthM - 0.8, targetY)).toFixed(2));

    const newPanel: PlacedPanel = {
      id: `pv-${Date.now().toString(36)}-${Math.floor(Math.random() * 999)}`,
      x: clampedX,
      y: clampedY,
      orientation: orient,
    };
    setPanels((prev) => [...prev, newPanel]);
    setSelected({ kind: "panel", id: newPanel.id });
  }

  function handleRemoveOnePanel() {
    if (selected?.kind === "panel") {
      setPanels((prev) => prev.filter((p) => p.id !== selected.id));
      setSelected(null);
      return;
    }
    if (selected?.kind === "obstacle") {
      setObstacles((prev) => prev.filter((o) => o.id !== selected.id));
      setSelected(null);
      return;
    }
    if (selected?.kind === "ground_tree") {
      setGroundTrees((prev) => prev.filter((t) => t.id !== selected.id));
      setSelected(null);
      return;
    }
    if (panels.length > 0) {
      setPanels((prev) => prev.slice(0, -1));
    }
  }

  function handleAddGroundTree(size: GroundTreeSize) {
    const preset = GROUND_TREE_PRESETS[size];
    const hl = roof.lengthM / 2;
    const hw = roof.widthM / 2;
    const spots: [number, number][] = [
      [-hl - 2.0, 1.5],
      [-hl - 1.8, -1.8],
      [-1.5, hw + 2.2],
      [1.2, -hw - 2.2],
    ];
    const [sx, sy] = spots[groundTrees.length % spots.length];
    const newTree: PlacedGroundTree = {
      id: `gtree-${size}-${Date.now().toString(36)}`,
      x: Number((sx + (Math.random() - 0.5) * 0.8).toFixed(2)),
      y: Number((sy + (Math.random() - 0.5) * 0.8).toFixed(2)),
      size,
      heightM: preset.heightM,
      crownM: preset.crownM,
      label: size === "large" ? "Cây lớn" : size === "medium" ? "Cây vừa" : "Cây nhỏ",
    };
    setGroundTrees((prev) => [...prev, newTree]);
    setSelected({ kind: "ground_tree", id: newTree.id });
  }

  function handleResizeGroundTree(id: string, size: GroundTreeSize) {
    const preset = GROUND_TREE_PRESETS[size];
    setGroundTrees((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              size,
              heightM: preset.heightM,
              crownM: preset.crownM,
              label: size === "large" ? "Cây lớn" : size === "medium" ? "Cây vừa" : "Cây nhỏ",
            }
          : t,
      ),
    );
  }

  function handleResetEquipmentPositions() {
    setEquipmentPos(getDefaultEquipmentPositions(roof));
    if (selected?.kind === "equipment") setSelected(null);
  }

  function handleSnapEquipmentWall(key: EquipmentKey, wall: "right" | "front" | "left" | "back") {
    const m = getEquipmentExteriorMargin(key);
    const hl = roof.lengthM / 2;
    const hw = roof.widthM / 2;
    const cur = equipmentPos[key];
    const offset = key === "battery" ? -1.4 : key === "loadBox" ? 1.4 : key === "meter" ? 2.2 : 0;
    let nx = cur.x;
    let ny = cur.y;
    if (wall === "right") {
      nx = hl + m;
      ny = Math.max(-hw + 0.5, Math.min(hw - 0.5, offset));
    } else if (wall === "left") {
      nx = -(hl + m);
      ny = Math.max(-hw + 0.5, Math.min(hw - 0.5, offset));
    } else if (wall === "front") {
      nx = Math.max(-hl + 0.6, Math.min(hl - 0.6, offset));
      ny = hw + m;
    } else {
      nx = Math.max(-hl + 0.6, Math.min(hl - 0.6, offset));
      ny = -(hw + m);
    }
    const clamped = clampEquipment3D(key, nx, ny, cur.z, roof);
    setEquipmentPos((prev) => ({ ...prev, [key]: clamped }));
  }

  function handleSetEquipmentElevation(key: EquipmentKey, nextZ: number) {
    setEquipmentPos((prev) => {
      const cur = prev[key];
      return { ...prev, [key]: clampEquipment3D(key, cur.x, cur.y, nextZ, roof) };
    });
  }

  function handleRotatePanel() {
    if (selected?.kind === "panel") {
      setPanels((prev) =>
        prev.map((p) =>
          p.id === selected.id
            ? { ...p, orientation: p.orientation === "portrait" ? "landscape" : "portrait" }
            : p,
        ),
      );
      return;
    }
    const nextOrient: PanelOrientation = panelOrientation === "portrait" ? "landscape" : "portrait";
    setPanelOrientation(nextOrient);
    setPanels((prev) => prev.map((p) => ({ ...p, orientation: nextOrient })));
  }

  function handleAddObstacle(type: ObstacleType) {
    const cat = OBSTACLE_CATALOG.find((o) => o.type === type);
    if (!cat) return;
    const newObs: PlacedObstacle = {
      id: `obs-${type}-${Date.now().toString(36)}`,
      type,
      x: Number(Math.max(1, Math.min(roof.lengthM - 1, roof.lengthM * 0.25 + Math.random() * 1.6)).toFixed(2)),
      y: Number(Math.max(1, Math.min(roof.widthM - 1, roof.widthM * 0.28 + Math.random() * 1.2)).toFixed(2)),
      widthM: cat.widthM,
      depthM: cat.depthM,
      heightM: cat.heightM,
      label: cat.shortLabel,
    };
    setObstacles((prev) => [...prev, newObs]);
    setSelected({ kind: "obstacle", id: newObs.id });
  }

  function handleExportPdf() {
    const snapshotUrl = canvasRef.current?.captureSnapshot() ?? "";
    const win = window.open("", "_blank", "width=920,height=960");
    if (!win) return;
    const today = new Date().toLocaleDateString("vi-VN");
    const roofMeta = ROOF_TYPES.find((r) => r.id === roof.roofType) ?? ROOF_TYPES[0];
    const shapeMeta = ROOF_SHAPES.find((s) => s.id === roof.roofShape) ?? ROOF_SHAPES[0];
    const regionMeta = REGION_ZONES.find((z) => z.id === roof.region) ?? REGION_ZONES[0];
    const scopeListHtml = economics.lineItems
      .map((item) => `<li><strong>${item.label}:</strong> ${item.spec}</li>`)
      .join("");
    const scenarioRowsHtml = economics.daytimeScenarios
      .map(
        (sc) => `
      <tr>
        <td><strong>${sc.label}</strong></td>
        <td style="text-align:center;">${sc.autonomyPct}%</td>
        <td style="text-align:right;font-weight:700;color:#16a34a;">${formatVnd(sc.monthlySavingsVnd)}/tháng</td>
        <td style="text-align:center;font-weight:800;color:#003da5;">${sc.paybackYears ? `${sc.paybackYears} năm` : "—"}</td>
        <td style="text-align:right;font-weight:700;color:#047857;">${formatVnd(sc.profit25YearsVnd)}</td>
      </tr>`,
      )
      .join("");

    win.document.write(`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Thiết Kế 3D &amp; Báo Giá Tổng Thể — KHOATOM</title>
<style>
  body { font-family: "Segoe UI", Arial, sans-serif; color: #0f172a; margin: 24px; line-height: 1.45; }
  .hdr { display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #003da5; padding-bottom:12px; margin-bottom:14px; }
  .brand { display:flex; align-items:center; gap:12px; }
  .brand img { width:54px; height:54px; object-fit:contain; }
  .brand h1 { margin:0; font-size:17px; color:#003da5; }
  .brand p { margin:2px 0 0; font-size:11.5px; color:#475569; }
  .title { text-align:center; margin:12px 0; }
  .title h2 { margin:0; font-size:18px; color:#e31e24; text-transform:uppercase; }
  .snap { width:100%; max-height:290px; object-fit:cover; border-radius:10px; border:1px solid #cbd5e1; margin:10px 0 14px; }
  .kpi { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:14px; }
  .kcard { background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:10px; text-align:center; }
  .kcard span { font-size:11px; color:#475569; display:block; }
  .kcard strong { font-size:15px; color:#003da5; }
  .overall { background:#eff6ff; border:2px solid #003da5; border-radius:10px; padding:12px 16px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; gap:12px; }
  table { width:100%; border-collapse:collapse; font-size:12px; margin-top:8px; }
  th, td { border:1px solid #cbd5e1; padding:7px 8px; }
  th { background:#003da5; color:#fff; }
  .meta { font-size:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px 12px; margin-bottom:12px; }
  * { -webkit-print-color-adjust:exact !important; print-color-adjust:exact !important; }
  @media print { .no-print { display:none; } body { margin:14px; } }
</style>
</head>
<body>
  <div class="no-print" style="text-align:right;margin-bottom:10px;">
    <button onclick="window.print()" style="background:#003da5;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-weight:700;cursor:pointer;">In / Lưu file PDF</button>
  </div>
  <div class="hdr">
    <div class="brand">
      <img src="${window.location.origin}/logo.jpg" alt="KHOATOM" />
      <div>
        <h1>CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA KHOATOM</h1>
        <p>MST: 4500670190 • Tư vấn kỹ thuật: 0856 264 686 (Khoa) • 0876 679 511 (Trung) • 0333 328 060 (Vương)</p>
      </div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div><strong>Ngày lập:</strong> ${today}</div>
      <div><strong>Mã thiết kế:</strong> KT-3D-${Date.now().toString().slice(-5)}</div>
    </div>
  </div>
  <div class="title">
    <h2>PHƯƠNG ÁN THIẾT KẾ 3D &amp; HIỆU QUẢ ĐẦU TƯ ĐIỆN MẶT TRỜI</h2>
    <div style="font-size:12px;color:#64748b;">(Solar Roof Builder 3D • ${regionMeta.shortLabel} • EVN QĐ 2892/QĐ-BCT)</div>
  </div>
  ${snapshotUrl ? `<img class="snap" src="${snapshotUrl}" alt="Bản vẽ 3D mái nhà năng lượng" />` : ""}
  <div class="meta">
    <strong>Hiện trạng &amp; Ảnh hưởng cây/vật cản:</strong> ${roofMeta.label} • ${shapeMeta.label} • ${roof.lengthM}m × ${roof.widthM}m (${analysis.roofAreaM2} m²) • Dốc ${roof.slopeDeg}° • Nhà ${roof.floors} tầng • ${roof.gridPhase} pha • ${DIRECTION_META[roof.direction].label} • ${obstacles.length} vật cản mái &amp; ${groundTrees.length} cây xanh (Suy giảm bóng che TB: ${analysis.dailyAvgShadingLossPct}% • Hiệu suất tổng: ${economics.shadingFactorPct}%).
  </div>
  <div class="overall">
    <div>
      <div style="font-size:11px;font-weight:700;color:#003da5;text-transform:uppercase;">Mức báo giá tổng thể trọn gói (Dự kiến)</div>
      <div style="font-size:12px;color:#334155;">Đã bao gồm thiết bị chính hãng, công lắp đặt, khung giàn, gia cố mái &amp; vật tư phụ hoàn thiện</div>
    </div>
    <div style="text-align:right;">
      <div style="font-size:19px;font-weight:900;color:#e31e24;">~${formatVnd(economics.totalInvestmentVnd)}</div>
      <div style="font-size:11px;color:#475569;">(Khoảng ${formatVnd(economics.estimatedRangeLowVnd)} – ${formatVnd(economics.estimatedRangeHighVnd)})</div>
    </div>
  </div>
  <div class="kpi">
    <div class="kcard"><span>Tổng công suất</span><strong>${economics.totalKwp.toFixed(2)} kWp (${panels.length} tấm)</strong></div>
    <div class="kcard"><span>Sản lượng tạo ra / ngày</span><strong style="color:#003da5;">~${economics.dailyKwh} kWh/ngày</strong></div>
    <div class="kcard"><span>Sản lượng / năm</span><strong style="color:#16a34a;">~${economics.yearlyKwh.toLocaleString("vi-VN")} kWh</strong></div>
    <div class="kcard"><span>Giảm phát thải CO₂</span><strong style="color:#0d9488;">${economics.co2TonsPerYear} tấn/năm</strong></div>
  </div>
  <div class="meta">
    <strong>Phạm vi cấu hình trọn gói (Liên hệ trực tiếp để nhận báo giá bóc tách chi tiết):</strong>
    <ul style="margin:6px 0 0 18px;padding:0;font-size:11.5px;">${scopeListHtml}</ul>
  </div>
  <h3 style="margin:12px 0 4px;font-size:13px;color:#003da5;text-transform:uppercase;">Ước tính Thời gian Thu hồi vốn theo 3 mức sử dụng điện ban ngày</h3>
  <table>
    <thead>
      <tr>
        <th>Kịch bản sử dụng điện ban ngày</th>
        <th>Tỷ lệ tự chủ</th>
        <th style="text-align:right;">Tiết kiệm / tháng</th>
        <th>Thu hồi vốn</th>
        <th style="text-align:right;">Lãi ròng 25 năm</th>
      </tr>
    </thead>
    <tbody>${scenarioRowsHtml}</tbody>
  </table>
  <p style="margin-top:12px;font-size:11.5px;color:#475569;">
    * KHOATOM <strong>bảo hành/bảo trì lắp đặt 02 năm</strong>, <strong>hỗ trợ bảo hành thiết bị theo chính sách Nhà sản xuất</strong> và nhận <strong>kiểm tra, khắc phục sửa chữa theo yêu cầu</strong>. Để được tư vấn chi tiết từng thiết bị và báo giá chính xác theo hiện trạng mái, vui lòng liên hệ trực tiếp kỹ sư KHOATOM.
  </p>
</body>
</html>`);
    win.document.close();
  }

  async function handleSubmitLead(e: React.FormEvent) {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) {
      setLeadError("Vui lòng nhập họ tên và số điện thoại.");
      return;
    }
    setLeadSending(true);
    setLeadError("");
    const roofMeta = ROOF_TYPES.find((r) => r.id === roof.roofType) ?? ROOF_TYPES[0];
    const shapeMeta = ROOF_SHAPES.find((s) => s.id === roof.roofShape) ?? ROOF_SHAPES[0];
    const regionMeta = REGION_ZONES.find((z) => z.id === roof.region) ?? REGION_ZONES[0];
    const summaryMsg = [
      `[Thiết kế 3D] ${roofMeta.shortLabel} (${shapeMeta.shortLabel}) ${roof.lengthM}x${roof.widthM}m, dốc ${roof.slopeDeg}°, ${roof.floors} tầng, điện ${roof.gridPhase} pha, ${regionMeta.shortLabel}, ${roof.mountStyle === "steel_frame" ? "Khung sắt" : "Ốp mái"}, ${DIRECTION_META[roof.direction].label}.`,
      `Cấu hình: ${panels.length}× ${panelModel.model} (${economics.totalKwp} kWp), ${inverterModel.model}, Pin: ${batteryModel.model}.`,
      `Vật cản: ${obstacles.length} (${obstacles.map((o) => o.label).join(", ") || "Không"}).`,
      `Dự toán: ${formatVnd(economics.totalInvestmentVnd)} | Tiết kiệm ~${formatVnd(economics.monthlySavingsVnd)}/tháng.`,
    ].join(" ");

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: leadName.trim(),
          phone: leadPhone.trim(),
          address: leadAddress.trim() || undefined,
          capacity: `${economics.totalKwp} kWp + Pin ${batteryModel.kwh} kWh (${roof.gridPhase}P)`,
          message: summaryMsg,
        }),
      });
      if (!res.ok) {
        const d = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(d.error || "Không gửi được yêu cầu.");
      }
      setLeadSent(true);
    } catch (err) {
      setLeadError(err instanceof Error ? err.message : "Đã có lỗi xảy ra, vui lòng gọi Hotline.");
    } finally {
      setLeadSending(false);
    }
  }

  const maxCum = useMemo(
    () => Math.max(economics.totalInvestmentVnd, ...economics.projection10Years.map((r) => r.cumulative), 1),
    [economics],
  );

  const selectedPanelObj =
    selected?.kind === "panel" ? panels.find((p) => p.id === selected.id) : null;

  return (
    <div className="space-y-8">
      {/* 4 Live KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Sun className="h-4 w-4 text-amber-500" aria-hidden />
            Hệ pin đang xếp trên mái
          </p>
          <p className="mt-1 text-2xl font-black text-khoatom-blue tabular-nums">
            {economics.totalKwp.toFixed(2)} kWp
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {panels.length} tấm {panelModel.watt}Wp • Phủ {analysis.coveragePct}% mái
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Zap className="h-4 w-4 text-emerald-600" aria-hidden />
            Sản lượng tạo ra dự kiến
          </p>
          <p className="mt-1 text-2xl font-black text-emerald-700 tabular-nums">
            ~{economics.dailyKwh} kWh/ngày
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            ~{economics.monthlyKwh.toLocaleString("vi-VN")} kWh/tháng • Nắng {economics.effectiveSunHours}h/ngày
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Calculator className="h-4 w-4 text-khoatom-blue" aria-hidden />
            Mức đầu tư tổng thể (trọn gói)
          </p>
          <p className="mt-1 text-2xl font-black text-slate-900 tabular-nums">
            ~{formatVnd(economics.totalInvestmentVnd)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Thiết bị, khung giàn, gia cố &amp; lắp đặt ({batteryModel.kwh > 0 ? `Hybrid ${batteryModel.kwh} kWh` : `Hòa lưới ${roof.gridPhase}P`})
          </p>
        </div>
        <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <TrendingUp className="h-4 w-4 text-amber-600" aria-hidden />
            Hoàn vốn &amp; Lãi ròng 25 năm
          </p>
          <p className="mt-1 text-2xl font-black text-amber-600 tabular-nums">
            {economics.paybackYears ? `${economics.paybackYears} năm` : "—"}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Lãi 25 năm: <strong className="text-emerald-700">{formatVnd(economics.profit25YearsVnd)}</strong>
          </p>
        </div>
      </div>

      {/* Main 3D Builder Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Structured Configuration Panel */}
        <aside className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-4">
          <div
            role="tablist"
            aria-label="Cấu hình mái nhà và thiết bị"
            className="grid grid-cols-3 border-b border-slate-200 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "roof"}
              onClick={() => setActiveTab("roof")}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-bold transition ${
                activeTab === "roof"
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Home className="h-3.5 w-3.5" aria-hidden />
              1. Mái &amp; Nhà
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "equipment"}
              onClick={() => setActiveTab("equipment")}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-bold transition ${
                activeTab === "equipment"
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden />
              2. Pin &amp; Lưu trữ
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "obstacles"}
              onClick={() => setActiveTab("obstacles")}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-bold transition ${
                activeTab === "obstacles"
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <TreePine className="h-3.5 w-3.5" aria-hidden />
              3. Cây &amp; Vật cản ({obstacles.length + groundTrees.length})
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
            {activeTab === "roof" && (
              <>
                {/* 1. Material / Location */}
                <div>
                  <label className="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    Chất liệu mái / Vị trí lắp đặt
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {ROOF_TYPES.map((rt) => {
                      const active = roof.roofType === rt.id;
                      return (
                        <button
                          key={rt.id}
                          type="button"
                          onClick={() => handleRoofTypeChange(rt.id)}
                          className={`rounded-xl border p-2 text-left transition ${
                            active
                              ? "border-khoatom-blue bg-blue-50/80 ring-2 ring-khoatom-blue/20"
                              : "border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          <p className={`text-xs font-extrabold ${active ? "text-khoatom-blue" : "text-slate-800"}`}>
                            {rt.shortLabel}
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-snug text-slate-500 line-clamp-2">
                            {rt.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Architectural Roof Shape (1 mái, 2 mái, Mái Thái, Mái Nhật) */}
                <div>
                  <label className="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    Kiểu dáng mái nhà (Hiển thị 3D)
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {ROOF_SHAPES.map((sh) => {
                      const active = roof.roofType !== "san" && roof.roofShape === sh.id;
                      return (
                        <button
                          key={sh.id}
                          type="button"
                          onClick={() => handleRoofShapeChange(sh.id)}
                          className={`rounded-xl border px-2.5 py-2 text-left transition ${
                            active
                              ? "border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/20"
                              : "border-slate-200 hover:border-emerald-300"
                          }`}
                        >
                          <p className={`text-xs font-extrabold ${active ? "text-emerald-800" : "text-slate-800"}`}>
                            {sh.shortLabel}
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-snug text-slate-500 line-clamp-2">
                            {sh.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Dimensions & Slope */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-700">Kích thước mái (Dài × Rộng)</span>
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-black text-khoatom-blue tabular-nums">
                      {analysis.roofAreaM2} m²
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-2.5">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-600">
                        <label htmlFor="roof-length">Chiều dài mái (m)</label>
                        <span className="font-bold text-slate-900 tabular-nums">{roof.lengthM.toFixed(1)} m</span>
                      </div>
                      <input
                        id="roof-length"
                        type="range"
                        min={5}
                        max={22}
                        step={0.5}
                        value={roof.lengthM}
                        onChange={(e) => setRoof((prev) => ({ ...prev, lengthM: Number(e.target.value) }))}
                        className="mt-1 w-full accent-khoatom-blue"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-600">
                        <label htmlFor="roof-width">Chiều rộng mái (m)</label>
                        <span className="font-bold text-slate-900 tabular-nums">{roof.widthM.toFixed(1)} m</span>
                      </div>
                      <input
                        id="roof-width"
                        type="range"
                        min={4}
                        max={14}
                        step={0.5}
                        value={roof.widthM}
                        onChange={(e) => setRoof((prev) => ({ ...prev, widthM: Number(e.target.value) }))}
                        className="mt-1 w-full accent-khoatom-blue"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-600">
                        <label htmlFor="roof-slope">Độ dốc mái (°)</label>
                        <span className="font-bold text-slate-900 tabular-nums">
                          {roof.slopeDeg}° (Hiệu suất {Math.round(economics.slopeFactor * 100)}%)
                        </span>
                      </div>
                      <input
                        id="roof-slope"
                        type="range"
                        min={0}
                        max={42}
                        step={1}
                        value={roof.slopeDeg}
                        onChange={(e) => setRoof((prev) => ({ ...prev, slopeDeg: Number(e.target.value) }))}
                        className="mt-1 w-full accent-khoatom-blue"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Floors & Mounting Style */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-1 text-xs font-extrabold text-slate-700">
                      <Building2 className="h-3.5 w-3.5 text-khoatom-blue" aria-hidden />
                      Số tầng nhà
                    </label>
                    <div className="mt-1.5 flex gap-1">
                      {[1, 2, 3, 4, 5].map((fl) => (
                        <button
                          key={fl}
                          type="button"
                          disabled={roof.roofType === "san"}
                          onClick={() => setRoof((prev) => ({ ...prev, floors: fl }))}
                          className={`flex-1 rounded-lg border py-1.5 text-xs font-bold transition ${
                            roof.roofType === "san"
                              ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                              : roof.floors === fl
                                ? "border-khoatom-blue bg-khoatom-blue text-white"
                                : "border-slate-200 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {fl}T
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="flex items-center gap-1 text-xs font-extrabold text-slate-700">
                      <Layers className="h-3.5 w-3.5 text-khoatom-blue" aria-hidden />
                      Kiểu khung lắp
                    </label>
                    <div className="mt-1.5 grid grid-cols-2 gap-1">
                      {(
                        [
                          { id: "flush" as MountStyle, label: "Ốp mái" },
                          { id: "steel_frame" as MountStyle, label: "Khung sắt" },
                        ] as const
                      ).map((ms) => {
                        const disabled = roof.roofType === "san" && ms.id === "flush";
                        const active =
                          roof.roofType === "san" ? ms.id === "steel_frame" : roof.mountStyle === ms.id;
                        return (
                          <button
                            key={ms.id}
                            type="button"
                            disabled={disabled}
                            onClick={() => setRoof((prev) => ({ ...prev, mountStyle: ms.id }))}
                            className={`rounded-lg border px-1.5 py-1.5 text-[11px] font-bold transition ${
                              disabled
                                ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                                : active
                                  ? "border-khoatom-blue bg-khoatom-blue text-white"
                                  : "border-slate-200 text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            {ms.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 5. Real-World Site Criteria: Region, Grid Phase & Roof Structure Condition */}
                <div className="space-y-3 rounded-xl border border-blue-100 bg-blue-50/40 p-3">
                  <div>
                    <label htmlFor="roof-region" className="flex items-center gap-1 text-xs font-extrabold text-slate-700">
                      <MapPin className="h-3.5 w-3.5 text-khoatom-red" aria-hidden />
                      Khu vực lắp đặt (Cường độ nắng)
                    </label>
                    <select
                      id="roof-region"
                      value={roof.region}
                      onChange={(e) => setRoof((prev) => ({ ...prev, region: e.target.value as RegionZone }))}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      {REGION_ZONES.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <span className="flex items-center gap-1 text-xs font-extrabold text-slate-700">
                        <Zap className="h-3.5 w-3.5 text-sky-600" aria-hidden />
                        Nguồn điện hiện hữu
                      </span>
                      <div className="mt-1 grid grid-cols-2 gap-1">
                        {([1, 3] as GridPhase[]).map((ph) => (
                          <button
                            key={ph}
                            type="button"
                            onClick={() => setRoof((prev) => ({ ...prev, gridPhase: ph }))}
                            className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                              roof.gridPhase === ph
                                ? "border-sky-600 bg-sky-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            {ph} Pha
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="flex items-center gap-1 text-xs font-extrabold text-slate-700">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
                        Kết cấu xà gồ mái
                      </span>
                      <div className="mt-1 grid grid-cols-2 gap-1">
                        {(
                          [
                            { id: "good" as RoofCondition, label: "Chắc chắn" },
                            { id: "reinforce" as RoofCondition, label: "Cần gia cố" },
                          ] as const
                        ).map((rc) => (
                          <button
                            key={rc.id}
                            type="button"
                            onClick={() => setRoof((prev) => ({ ...prev, roofCondition: rc.id }))}
                            className={`rounded-lg border px-1 py-1.5 text-[10.5px] font-bold transition ${
                              roof.roofCondition === rc.id
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            {rc.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6. House Direction Compass */}
                <div>
                  <label className="flex items-center justify-between text-xs font-extrabold text-slate-700">
                    <span className="inline-flex items-center gap-1">
                      <Compass className="h-3.5 w-3.5 text-khoatom-blue" aria-hidden />
                      Hướng mái đón nắng
                    </span>
                    <span className="font-bold text-emerald-700">
                      Hiệu suất {Math.round(DIRECTION_META[roof.direction].yieldFactor * 100)}%
                    </span>
                  </label>
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {DIRECTIONS_ORDER.map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => setRoof((prev) => ({ ...prev, direction: dir }))}
                        className={`rounded-lg border py-1.5 text-xs font-bold transition ${
                          roof.direction === dir
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
                        }`}
                      >
                        {dir === "S"
                          ? "Nam ★"
                          : dir === "SE"
                            ? "Đ.Nam"
                            : dir === "SW"
                              ? "T.Nam"
                              : dir === "E"
                                ? "Đông"
                                : dir === "W"
                                  ? "Tây"
                                  : dir === "NE"
                                    ? "Đ.Bắc"
                                    : dir === "NW"
                                      ? "T.Bắc"
                                      : "Bắc"}
                      </button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{DIRECTION_META[roof.direction].tip}</p>
                </div>
              </>
            )}

            {activeTab === "equipment" && (
              <>
                <div>
                  <label className="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    Tấm pin mặt trời (Hãng &amp; Công suất)
                  </label>
                  <div className="mt-2 space-y-2">
                    {PANEL_CATALOG.map((p) => {
                      const active = p.id === panelModelId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPanelModelId(p.id)}
                          className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-left transition ${
                            active
                              ? "border-khoatom-blue bg-blue-50/80 ring-2 ring-khoatom-blue/20"
                              : "border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-extrabold text-slate-900">{p.model}</span>
                              {p.badge && (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                  {p.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              Kích thước {p.heightM}×{p.widthM}m • Hiệu suất {p.efficiencyPct}%
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-khoatom-blue tabular-nums">
                            {p.watt}Wp
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {(() => {
                    const bInfo = resolveBrandDirectoryItem(panelModel.brand);
                    if (!bInfo) return null;
                    return (
                      <a
                        href={buildVietnameseUrl(bInfo.officialUrl, bInfo.isNativeVi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-khoatom-blue hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden />
                        Trang chủ {bInfo.name} ({bInfo.isNativeVi ? "Tiếng Việt" : "Tự dịch Tiếng Việt"})
                      </a>
                    );
                  })()}
                </div>

                <div>
                  <label className="flex items-center gap-1 text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    <BatteryCharging className="h-4 w-4 text-orange-600" aria-hidden />
                    Pin lưu trữ Lithium (Hãng &amp; Kích thước tủ)
                  </label>
                  <div className="mt-2 space-y-2">
                    {BATTERY_CATALOG.map((b) => {
                      const active = b.id === batteryId;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBatteryId(b.id)}
                          className={`w-full rounded-xl border p-2.5 text-left transition ${
                            active
                              ? "border-orange-500 bg-orange-50/80 ring-2 ring-orange-500/20"
                              : "border-slate-200 hover:border-orange-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-slate-900">{b.model}</span>
                            <span className="shrink-0 rounded-full bg-orange-100/80 px-2 py-0.5 text-[10px] font-extrabold text-orange-800 tabular-nums">
                              {b.kwh > 0 ? `${b.kwh} kWh` : "On-Grid"}
                            </span>
                          </div>
                          {b.kwh > 0 && (
                            <p className="mt-0.5 text-[11px] font-semibold text-slate-600">
                              Kích thước: {b.widthMm}×{b.heightMm}×{b.depthMm} mm ({b.modules} tủ) • {b.voltage}V {b.ah}Ah
                            </p>
                          )}
                          <p className="mt-0.5 text-[11px] text-slate-500">{b.backupHoursNote}</p>
                        </button>
                      );
                    })}
                  </div>
                  {(() => {
                    const bInfo = resolveBrandDirectoryItem(batteryModel.brand);
                    if (!bInfo || batteryModel.kwh <= 0) return null;
                    return (
                      <a
                        href={buildVietnameseUrl(bInfo.officialUrl, bInfo.isNativeVi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-orange-700 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden />
                        Trang chủ {bInfo.name} ({bInfo.isNativeVi ? "Tiếng Việt" : "Tự dịch Tiếng Việt"})
                      </a>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="inv-select" className="text-xs font-extrabold text-slate-700">
                      Biến tần (Inverter)
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-khoatom-blue">
                      <input
                        type="checkbox"
                        checked={autoInverter}
                        onChange={(e) => setAutoInverter(e.target.checked)}
                        className="accent-khoatom-blue"
                      />
                      Tự gợi ý ({roof.gridPhase} pha)
                    </label>
                  </div>
                  <select
                    id="inv-select"
                    disabled={autoInverter}
                    value={inverterModel.id}
                    onChange={(e) => setManualInverterId(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 disabled:bg-slate-100"
                  >
                    {INVERTER_CATALOG.map((inv) => (
                      <option key={inv.id} value={inv.id}>
                        {inv.model} ({inv.powerKw}kW · {inv.phase} pha)
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-500">{inverterModel.note}</p>
                  {(() => {
                    const bInfo = resolveBrandDirectoryItem(inverterModel.brand);
                    if (!bInfo) return null;
                    return (
                      <a
                        href={buildVietnameseUrl(bInfo.officialUrl, bInfo.isNativeVi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-khoatom-blue hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden />
                        Trang chủ {bInfo.name} ({bInfo.isNativeVi ? "Tiếng Việt" : "Tự dịch Tiếng Việt"})
                      </a>
                    );
                  })()}
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={includeTwoWayMeter}
                    onChange={(e) => setIncludeTwoWayMeter(e.target.checked)}
                    className="mt-0.5 accent-khoatom-blue"
                  />
                  <span className="text-xs leading-snug text-slate-700">
                    <strong>Gồm thủ tục lắp đặt &amp; kiểm định đồng hồ 2 chiều EVN ({roof.gridPhase} pha)</strong>
                  </span>
                </label>
              </>
            )}

            {activeTab === "obstacles" && (
              <>
                {/* A. Ground Trees Near House (Small / Medium / Large) */}
                <div>
                  <p className="text-xs font-extrabold tracking-wide text-emerald-800 uppercase">
                    Cây cối gần nhà (Kéo thả trên sân 3D)
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Thêm cây to/vừa/nhỏ quanh nhà để kiểm tra bóng đổ thực tế lên mái khi chạy <strong>Demo 24h</strong>.
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    {(["small", "medium", "large"] as GroundTreeSize[]).map((sz) => {
                      const pr = GROUND_TREE_PRESETS[sz];
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => handleAddGroundTree(sz)}
                          className="flex flex-col items-center rounded-xl border border-emerald-200 bg-emerald-50/70 p-2 text-center transition hover:border-emerald-500 hover:bg-emerald-100"
                        >
                          <TreePine className="h-4 w-4 text-emerald-700" aria-hidden />
                          <span className="mt-1 text-[11px] font-extrabold text-emerald-900">
                            + {pr.shortLabel}
                          </span>
                          <span className="text-[10px] text-emerald-700">Tán {pr.crownM}m</span>
                        </button>
                      );
                    })}
                  </div>

                  {groundTrees.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {groundTrees.map((gt) => {
                        const isSel = selected?.kind === "ground_tree" && selected.id === gt.id;
                        return (
                          <li
                            key={gt.id}
                            className={`rounded-lg border px-2.5 py-2 text-xs ${
                              isSel ? "border-sky-500 bg-sky-50" : "border-slate-200 bg-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => setSelected({ kind: "ground_tree", id: gt.id })}
                                className="flex-1 text-left font-bold text-slate-800"
                              >
                                {gt.label} ({gt.heightM}m)
                              </button>
                              <div className="flex items-center gap-1">
                                {(["small", "medium", "large"] as GroundTreeSize[]).map((sz) => (
                                  <button
                                    key={sz}
                                    type="button"
                                    onClick={() => handleResizeGroundTree(gt.id, sz)}
                                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                      gt.size === sz
                                        ? "bg-emerald-600 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-emerald-100"
                                    }`}
                                  >
                                    {sz === "small" ? "Nhỏ" : sz === "medium" ? "Vừa" : "Lớn"}
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setGroundTrees((prev) => prev.filter((t) => t.id !== gt.id));
                                    if (isSel) setSelected(null);
                                  }}
                                  aria-label={`Xóa ${gt.label}`}
                                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* B. Roof Obstacles */}
                <div className="border-t border-slate-200 pt-3">
                  <p className="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    Vật cản trên mái nhà ({obstacles.length})
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {OBSTACLE_CATALOG.filter((o) => o.type !== "tree").map((obs) => (
                      <button
                        key={obs.type}
                        type="button"
                        onClick={() => handleAddObstacle(obs.type)}
                        className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-2 text-left transition hover:border-khoatom-blue hover:bg-blue-50/60"
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="text-xs font-extrabold text-slate-900">{obs.shortLabel}</span>
                          <Plus className="h-3.5 w-3.5 text-khoatom-blue" aria-hidden />
                        </div>
                        <span className="mt-0.5 text-[10px] font-semibold text-slate-500">
                          {obs.widthM}×{obs.depthM}m • Cao {obs.heightM}m
                        </span>
                      </button>
                    ))}
                  </div>

                  {obstacles.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {obstacles.map((obs) => {
                        const isSel = selected?.kind === "obstacle" && selected.id === obs.id;
                        return (
                          <li
                            key={obs.id}
                            className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                              isSel ? "border-sky-500 bg-sky-50" : "border-slate-200 bg-white"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSelected({ kind: "obstacle", id: obs.id })}
                              className="flex-1 text-left font-bold text-slate-800"
                            >
                              {obs.label}{" "}
                              <span className="font-normal text-slate-500">
                                ({obs.x.toFixed(1)}m, {obs.y.toFixed(1)}m)
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setObstacles((prev) => prev.filter((o) => o.id !== obs.id));
                                if (isSel) setSelected(null);
                              }}
                              aria-label={`Xóa ${obs.label}`}
                              className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* C. Movable Equipment Guide & Reset */}
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-xs">
                  <p className="flex items-center gap-1.5 font-extrabold text-khoatom-blue">
                    <Move className="h-3.5 w-3.5" aria-hidden />
                    Di dời Thiết bị điện trực tiếp trên 3D
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    Kéo trực tiếp <strong>Trụ điện EVN, Công tơ 2 chiều, Inverter, Pin lưu trữ</strong> và <strong>Tủ điện nhà</strong> đến vị trí đúng thực tế nhà bạn — dây điện &amp; mũi tên sẽ tự nối theo!
                  </p>
                  <button
                    type="button"
                    onClick={handleResetEquipmentPositions}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-khoatom-blue hover:bg-blue-100"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden />
                    Đặt lại vị trí thiết bị chuẩn
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>

        {/* RIGHT: Dedicated Panel Editing Toolbar + 3D Interactive Stage + Power Flow Controls */}
        <div className="space-y-4 lg:col-span-8">
          {/* Dedicated Panel Add / Delete / Rotate / Auto-Fill Toolbar */}
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAddPanel("portrait")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-khoatom-blue px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden />
                  Thêm pin dọc
                </button>
                <button
                  type="button"
                  onClick={() => handleAddPanel("landscape")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-khoatom-blue transition hover:bg-blue-100"
                >
                  <CopyPlus className="h-3.5 w-3.5" aria-hidden />
                  Thêm pin ngang
                </button>
                <button
                  type="button"
                  onClick={handleRotatePanel}
                  title="Phím tắt R: Xoay 90° tấm đang chọn hoặc xoay toàn bộ dàn pin"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden />
                  {selectedPanelObj
                    ? `Xoay ${selectedPanelObj.orientation === "portrait" ? "ngang" : "dọc"} tấm chọn`
                    : panelOrientation === "portrait"
                      ? "Xoay ngang toàn bộ"
                      : "Xoay dọc toàn bộ"}
                </button>
                <button
                  type="button"
                  onClick={handleRemoveOnePanel}
                  disabled={!selected && panels.length === 0}
                  title="Phím tắt Delete: Xóa mục đang chọn hoặc bớt 1 tấm pin"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-45"
                >
                  {selected ? <Trash2 className="h-3.5 w-3.5" aria-hidden /> : <Minus className="h-3.5 w-3.5" aria-hidden />}
                  {selected?.kind === "panel"
                    ? "Xóa tấm chọn"
                    : selected?.kind === "obstacle"
                      ? "Xóa vật cản"
                      : selected?.kind === "ground_tree"
                        ? "Xóa cây chọn"
                        : "Xóa bớt 1 tấm"}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAutoFill("portrait")}
                  className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <Wand2 className="h-3.5 w-3.5" aria-hidden />
                  Xếp kín dọc
                </button>
                <button
                  type="button"
                  onClick={() => handleAutoFill("landscape")}
                  className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <Wand2 className="h-3.5 w-3.5" aria-hidden />
                  Xếp kín ngang
                </button>
                <button
                  type="button"
                  onClick={handleResetEquipmentPositions}
                  title="Đặt lại vị trí Trụ điện, Công tơ, Inverter, Pin & Tủ điện"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-slate-600 transition hover:bg-slate-100"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden />
                  Vị trí tủ điện
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
              <span>
                Đang xếp: <strong className="text-slate-800">{panels.length} tấm pin</strong> ({economics.totalKwp.toFixed(2)} kWp)
                {selectedPanelObj && (
                  <span className="ml-2 rounded-md bg-sky-50 px-2 py-0.5 font-bold text-sky-700">
                    Đang chọn 1 tấm ({selectedPanelObj.orientation === "portrait" ? "Đặt dọc" : "Đặt ngang"}) • R xoay / Delete xóa
                  </span>
                )}
                {selected?.kind === "equipment" && (
                  <span className="ml-2 rounded-md bg-blue-50 px-2 py-0.5 font-bold text-khoatom-blue">
                    Đang chọn: {EQUIPMENT_LABELS[selected.key]} (Cao {equipmentPos[selected.key].z.toFixed(1)}m) — Kéo trực tiếp lên/xuống trên tường 3D
                  </span>
                )}
                {selected?.kind === "ground_tree" && (
                  <span className="ml-2 rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                    Đang chọn cây gần nhà — Kéo để di chuyển hoặc Delete để xóa
                  </span>
                )}
              </span>
              <span className="hidden sm:inline">Kéo trực tiếp Pin, Cây, Trụ EVN, Công tơ, Inverter &amp; Pin lưu trữ lên cao nhiều tầng</span>
            </div>

            {/* Flexible 3D Multi-Floor Equipment Positioner (appears when any equipment is selected) */}
            {selected?.kind === "equipment" && selected.key !== "evnPole" && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2.5 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-extrabold text-khoatom-blue">
                    {EQUIPMENT_LABELS[selected.key]}:
                  </span>
                  {roof.roofType !== "san" &&
                    Array.from({ length: roof.floors }, (_, i) => i + 1).map((fl) => {
                      const targetZ = getFloorElevationZ(fl, selected.key, roof);
                      const isCurFloor = Math.floor(equipmentPos[selected.key].z / 2.95) + 1 === fl;
                      return (
                        <button
                          key={fl}
                          type="button"
                          onClick={() => handleSetEquipmentElevation(selected.key, targetZ)}
                          className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                            isCurFloor
                              ? "bg-khoatom-blue text-white shadow-xs"
                              : "border border-blue-200 bg-white text-slate-700 hover:bg-blue-100"
                          }`}
                        >
                          Tầng {fl}
                        </button>
                      );
                    })}
                  <div className="ml-1 inline-flex items-center gap-1.5">
                    <label htmlFor="eq-height-z" className="text-[11px] font-bold text-slate-600">
                      Cao:
                    </label>
                    <input
                      id="eq-height-z"
                      type="range"
                      min={getEquipmentHeightRange(selected.key, roof).minZ}
                      max={getEquipmentHeightRange(selected.key, roof).maxZ}
                      step={0.15}
                      value={equipmentPos[selected.key].z}
                      onChange={(e) => handleSetEquipmentElevation(selected.key, Number(e.target.value))}
                      className="w-24 accent-khoatom-blue"
                    />
                    <span className="font-extrabold text-khoatom-blue tabular-nums">
                      {equipmentPos[selected.key].z.toFixed(1)}m
                    </span>
                  </div>
                </div>

                {roof.roofType !== "san" && (
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="text-[11px] font-semibold text-slate-500">Chuyển mặt tường:</span>
                    {(
                      [
                        { id: "right", label: "Phải" },
                        { id: "front", label: "Trước" },
                        { id: "left", label: "Trái" },
                        { id: "back", label: "Sau" },
                      ] as const
                    ).map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => handleSnapEquipmentWall(selected.key, w.id)}
                        className="rounded-lg border border-blue-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-blue-100 hover:text-khoatom-blue"
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3D Interactive Canvas */}
          <SolarRoof3DCanvas
            ref={canvasRef}
            roof={roof}
            panels={panels}
            obstacles={obstacles}
            groundTrees={groundTrees}
            equipmentPos={equipmentPos}
            panelModel={panelModel}
            inverter={inverterModel}
            battery={batteryModel}
            analysis={analysis}
            selected={selected}
            simHour={simHour}
            isPlaying24h={isPlaying24h}
            showWiring={showWiring}
            powerFlow={powerFlow}
            onSelect={setSelected}
            onMovePanel={(id, x, y) =>
              setPanels((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)))
            }
            onMoveObstacle={(id, x, y) =>
              setObstacles((prev) => prev.map((o) => (o.id === id ? { ...o, x, y } : o)))
            }
            onMoveGroundTree={(id, x, y) =>
              setGroundTrees((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)))
            }
            onMoveEquipment={(key, x, y, z) =>
              setEquipmentPos((prev) => ({ ...prev, [key]: { x, y, z } }))
            }
          />

          {/* 24h Demo Video Player + Sun Trajectory Slider + Outage Simulation Bar */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying24h((p) => !p)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold shadow-xs transition ${
                    isPlaying24h
                      ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                      : "bg-khoatom-blue text-white hover:bg-khoatom-navy"
                  }`}
                >
                  {isPlaying24h ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden />
                      Tạm dừng Demo 24h
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden />
                      Chạy Demo Mặt trời &amp; Bóng che 24h
                    </>
                  )}
                </button>
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
                  {([0.5, 1, 2] as const).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setPlaySpeed(sp)}
                      className={`rounded-lg px-2 py-1 transition ${
                        playSpeed === sp
                          ? "bg-white text-khoatom-blue shadow-xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {sp}×
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowWiring((w) => !w)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    showWiring
                      ? "border-blue-300 bg-blue-50 text-khoatom-blue"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <Cable className="h-3.5 w-3.5" aria-hidden />
                  {showWiring ? "Hiện dây & mũi tên" : "Bật dây điện 3D"}
                </button>
                <button
                  type="button"
                  onClick={() => setGridOutage((o) => !o)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    gridOutage
                      ? "border-red-600 bg-red-600 text-white shadow-xs"
                      : "border-slate-200 bg-white text-slate-700 hover:border-red-300"
                  }`}
                >
                  <ZapOff className="h-3.5 w-3.5" aria-hidden />
                  {gridOutage ? "Đang Mất điện EVN" : "Thử mất điện EVN"}
                </button>
              </div>
            </div>

            {/* Continuous 24h Timeline Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <label htmlFor="sim-hour" className="inline-flex items-center gap-1.5">
                  <Sun className="h-4 w-4 text-amber-500" aria-hidden />
                  Thanh thời gian 24h (Kéo để tua hướng nắng &amp; bóng đổ):
                </label>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-extrabold text-amber-700 tabular-nums">
                  {String(Math.floor(simHour) % 24).padStart(2, "0")}:
                  {String(Math.floor((simHour - Math.floor(simHour)) * 60)).padStart(2, "0")}{" "}
                  {simHour >= 18.4 || simHour < 5.8
                    ? "(Ban đêm)"
                    : simHour >= 11 && simHour <= 14
                      ? "(Nắng đỉnh)"
                      : simHour < 11
                        ? "(Buổi sáng)"
                        : "(Buổi chiều)"}
                </span>
              </div>
              <input
                id="sim-hour"
                type="range"
                min={0}
                max={23.75}
                step={0.25}
                value={simHour}
                onChange={(e) => {
                  setIsPlaying24h(false);
                  setSimHour(Number(e.target.value));
                }}
                className="mt-2 w-full accent-amber-500"
              />
              <div className="mt-1 flex justify-between text-[10px] font-semibold text-slate-400">
                <span>00:00 Đêm</span>
                <span>06:00 Bình minh</span>
                <span>12:00 Trưa</span>
                <span>18:00 Hoàng hôn</span>
                <span>23:45 Khuya</span>
              </div>
            </div>

            {/* Clean Color Key matching exact requested colors */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-4 rounded bg-red-600" />
                <span className="inline-block h-1 w-4 rounded bg-neutral-900" />
                DC Pin → Inverter (Đỏ + / Đen −)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded bg-green-600" />
                Inverter → Tủ điện nhà (Xanh lá)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded bg-orange-500" />
                Inverter ↔ Pin lưu trữ (Cam)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded bg-sky-600" />
                Trụ EVN → Đồng hồ → Inverter (Xanh lam)
              </span>
            </div>

            {!powerFlow.gridOutage &&
              batteryModel.kwh > 0 &&
              powerFlow.batterySocPct <= 20 &&
              powerFlow.gridKw > 0.05 && (
                <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900">
                  <BatteryCharging className="h-4 w-4 shrink-0 text-sky-600" aria-hidden />
                  <span>
                    Pin lưu trữ đã chạm ngưỡng bảo vệ <strong>20% (DOD 80%)</strong> — hệ thống giữ cố định 20% dự phòng và tự động lấy điện lưới EVN cấp cho nhà cho đến khi có nắng ngày hôm sau sẽ tự sạc lại.
                  </span>
                </div>
              )}

            {powerFlow.houseBlackout && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden />
                <span>
                  Hệ <strong>Hòa lưới (không pin lưu trữ)</strong> tự ngắt an toàn Anti-Islanding khi EVN mất điện. Hãy chọn <strong>Pin lưu trữ Lithium</strong> ở Tab 2 để nhà vẫn sáng đèn tức thì &lt;10ms!
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Overall Package Budget + Direct Consultation + 3-Scenario Economics */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Overall Package Estimate (NO itemized prices) & 30%/50%/70% Payback Scenarios */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-khoatom-blue">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Tính tổng thể theo mái 3D &amp; Bóng che thực tế
              </span>
              <h2 className="mt-1 text-lg font-black text-slate-900">
                Dự Toán Tổng Thể Trọn Gói &amp; Hiệu Quả Đầu Tư
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={panels.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-khoatom-blue px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy disabled:opacity-50"
            >
              <FileDown className="h-4 w-4" aria-hidden />
              Xuất PDF phương án 3D
            </button>
          </div>

          {/* Mức báo giá tổng thể trọn gói (không bóc tách đơn giá thiết bị) */}
          <div className="mt-4 rounded-2xl border-2 border-khoatom-blue/25 bg-gradient-to-br from-blue-50/90 via-white to-emerald-50/50 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-extrabold tracking-wide text-khoatom-blue uppercase">
                  Mức báo giá tổng thể trọn gói dự kiến
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Tính theo{" "}
                  <strong>
                    {panels.length} tấm pin {panelModel.brand} ({economics.totalKwp.toFixed(2)} kWp)
                  </strong>
                  , Inverter <strong>{inverterModel.brand} {inverterModel.powerKw}kW</strong>
                  {batteryModel.kwh > 0 ? `, Pin lưu trữ ${batteryModel.kwh} kWh` : ""}, khung giàn
                  {roof.roofCondition === "reinforce" ? " & gia cố mái" : ""}, tủ điện AC/DC, nhân công lắp đặt
                  {roof.floors >= 3 ? ` (nhà ${roof.floors} tầng)` : ""}
                  {includeTwoWayMeter ? " & đồng hồ 2 chiều" : ""}.
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-blue-200 bg-white px-4 py-3 text-left shadow-xs sm:text-right">
                <p className="text-[11px] font-bold text-slate-500">Tổng đầu tư ước tính</p>
                <p className="text-xl font-black text-khoatom-red tabular-nums sm:text-2xl">
                  ~{formatVnd(economics.totalInvestmentVnd)}
                </p>
                <p className="text-[10.5px] font-semibold text-slate-500 tabular-nums">
                  Khoảng {formatVnd(economics.estimatedRangeLowVnd)} – {formatVnd(economics.estimatedRangeHighVnd)}
                </p>
              </div>
            </div>

            {/* Tác động cây cối / vật cản & thông số hiệu suất tạo điện */}
            <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-blue-100 pt-3 sm:grid-cols-4">
              <div className="rounded-xl bg-white/90 px-3 py-2 ring-1 ring-slate-200/80">
                <p className="text-[10.5px] font-semibold text-slate-500">Tạo ra / ngày</p>
                <p className="text-sm font-black text-khoatom-blue tabular-nums">~{economics.dailyKwh} kWh</p>
              </div>
              <div className="rounded-xl bg-white/90 px-3 py-2 ring-1 ring-slate-200/80">
                <p className="text-[10.5px] font-semibold text-slate-500">Tạo ra / tháng</p>
                <p className="text-sm font-black text-emerald-700 tabular-nums">
                  ~{economics.monthlyKwh.toLocaleString("vi-VN")} kWh
                </p>
              </div>
              <div className="rounded-xl bg-white/90 px-3 py-2 ring-1 ring-slate-200/80">
                <p className="text-[10.5px] font-semibold text-slate-500">Cây &amp; Vật cản</p>
                <p className="text-sm font-black text-amber-700 tabular-nums">
                  -{analysis.dailyAvgShadingLossPct}% bóng che
                </p>
              </div>
              <div className="rounded-xl bg-white/90 px-3 py-2 ring-1 ring-slate-200/80">
                <p className="text-[10.5px] font-semibold text-slate-500">Hiệu suất hướng/dốc</p>
                <p className="text-sm font-black text-slate-800 tabular-nums">
                  {Math.round(economics.directionFactor * economics.slopeFactor * 100)}% · {economics.effectiveSunHours}h nắng
                </p>
              </div>
            </div>

            {analysis.dailyAvgShadingLossPct > 0 && (
              <p className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-amber-50/90 px-3 py-2 text-[11px] font-semibold text-amber-900">
                <TreePine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden />
                <span>
                  Có {groundTrees.length} cây xanh &amp; {obstacles.length} vật cản quanh mái làm suy giảm trung bình{" "}
                  <strong>{analysis.dailyAvgShadingLossPct}%</strong> sản lượng ban ngày. Hãy kéo dời tấm pin tránh vùng
                  bóng đổ hoặc tỉa tán cây để tăng thêm kWh/ngày!
                </span>
              </p>
            )}
          </div>

          {/* Bảng thời gian thu hồi vốn với 3 mức sử dụng điện ban ngày: 30%, 50%, 70% */}
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900">
                  <TrendingUp className="h-4 w-4 text-emerald-600" aria-hidden />
                  Ước tính Thời gian Thu hồi vốn theo 3 mức dùng điện ban ngày (30% · 50% · 70%)
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Đối chiếu theo biểu giá điện EVN QĐ 2892 và hóa đơn{" "}
                  <strong>{formatVnd(Number(monthlyBillStr) || 0)}/tháng</strong> (trượt giá điện 4%/năm):
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {economics.daytimeScenarios.map((sc) => {
                const isSelected = Math.abs(daytimeRatioPct - sc.ratioPct) <= 10;
                return (
                  <button
                    key={sc.ratioPct}
                    type="button"
                    onClick={() => setDaytimeRatioPct(sc.ratioPct)}
                    className={`flex flex-col rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-khoatom-blue bg-blue-50/70 ring-2 ring-khoatom-blue/20"
                        : "border-slate-200 bg-slate-50/50 hover:border-blue-300 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-black ${
                          isSelected ? "bg-khoatom-blue text-white" : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        Ban ngày {sc.ratioPct}%
                      </span>
                      <span className="text-[10.5px] font-bold text-emerald-700">Tự chủ {sc.autonomyPct}%</span>
                    </div>
                    <p className="mt-2 text-[11px] font-bold text-slate-700">{sc.label}</p>
                    <p className="mt-1.5 text-xl font-black text-khoatom-blue tabular-nums">
                      {sc.paybackYears ? `${sc.paybackYears} năm` : "—"}
                    </p>
                    <p className="text-[10.5px] text-slate-500">Thời gian hoàn vốn</p>
                    <div className="mt-2.5 space-y-1 border-t border-slate-200/80 pt-2 text-[11px]">
                      <p className="flex justify-between font-semibold text-slate-700">
                        <span>Tiết kiệm/tháng:</span>
                        <span className="font-extrabold text-emerald-700 tabular-nums">
                          {formatVnd(sc.monthlySavingsVnd)}
                        </span>
                      </p>
                      <p className="flex justify-between font-semibold text-slate-700">
                        <span>Lãi ròng 25 năm:</span>
                        <span className="font-extrabold text-slate-900 tabular-nums">
                          {formatVnd(sc.profit25YearsVnd)}
                        </span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kêu gọi liên hệ tư vấn trực tiếp thay cho bảng bóc tách đơn giá */}
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="text-xs text-slate-700">
                <p className="font-extrabold text-emerald-900">
                  Cần bóc tách chi tiết từng thiết bị &amp; báo giá chuẩn theo hiện trạng mái nhà?
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Liên hệ trực tiếp kỹ sư KHOATOM để nhận bảng cấu hình chi tiết miễn phí — kèm{" "}
                  <strong>bảo hành/bảo trì lắp đặt 02 năm</strong> &amp; <strong>hỗ trợ BH thiết bị theo NSX</strong>.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-1.5">
                {KHOATOM_SUPPORT_ADVISORS.map((adv) => (
                  <a
                    key={adv.id}
                    href={adv.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0068FF] px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-700"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden />
                    Zalo {adv.shortName}
                  </a>
                ))}
                <a
                  href={`tel:${hotline.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-khoatom-green px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-green-700"
                >
                  <Phone className="h-3 w-3" aria-hidden />
                  {hotline}
                </a>
              </div>
            </div>
          </div>

          {economics.projection10Years.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase">
                  Dòng tiền tích lũy &amp; Mốc hoàn vốn 10 năm đầu (tăng giá điện 4%/năm)
                </h3>
                <span className="text-xs font-bold text-emerald-700">
                  Lãi ròng 25 năm: {formatVnd(economics.profit25YearsVnd)}
                </span>
              </div>
              <div className="khoatom-keep-grid mt-3 grid h-32 grid-cols-10 items-end gap-1 sm:gap-1.5">
                {economics.projection10Years.map((row) => {
                  const pct = Math.max(8, Math.round((row.cumulative / maxCum) * 100));
                  const paidBack = row.net >= 0;
                  return (
                    <div key={row.year} className="flex h-full flex-col items-center justify-end gap-1">
                      <div
                        title={`Năm ${row.year}: Tích lũy ${formatVnd(row.cumulative)} (${row.net >= 0 ? "Lãi +" : "Còn "}${formatVnd(Math.abs(row.net))})`}
                        style={{ height: `${pct}%` }}
                        className={`w-full rounded-t-md transition-all ${
                          paidBack ? "bg-emerald-500" : "bg-blue-400"
                        }`}
                      />
                      <span className="text-[10px] font-bold text-slate-500">N{row.year}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-blue-400" /> Giai đoạn thu hồi vốn
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" /> Đã hoàn vốn &amp; Sinh lời ròng
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Quick Estimator Inputs + Economic Summary + Send Design */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-base font-black text-slate-900">
              <Calculator className="h-5 w-5 text-khoatom-blue" aria-hidden />
              Ước tính nhanh Hiệu quả Kinh tế (EVN QĐ 2892)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Nhập hóa đơn tiền điện hàng tháng để đối chiếu mức tiết kiệm thực tế với hệ {economics.totalKwp.toFixed(2)} kWp vừa xếp.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="builder-bill" className="text-xs font-bold text-slate-700">
                  Hóa đơn tiền điện hiện tại (VNĐ / tháng)
                </label>
                <input
                  id="builder-bill"
                  type="number"
                  min={500000}
                  step={100000}
                  value={monthlyBillStr}
                  onChange={(e) => setMonthlyBillStr(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900 focus:border-khoatom-blue focus:outline-none"
                />
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {[2_000_000, 3_500_000, 5_000_000, 8_000_000].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMonthlyBillStr(String(v))}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-600 hover:border-blue-300 hover:text-khoatom-blue"
                    >
                      {(v / 1_000_000).toFixed(1).replace(".0", "")} triệu
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="builder-elec-type" className="text-xs font-bold text-slate-700">
                    Nhóm biểu giá EVN
                  </label>
                  <select
                    id="builder-elec-type"
                    value={electricityType}
                    onChange={(e) => setElectricityType(e.target.value as ElectricityType)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 focus:border-khoatom-blue focus:outline-none"
                  >
                    {ELEC_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <label htmlFor="builder-day-pct">Dùng ban ngày</label>
                    <span className="text-khoatom-blue tabular-nums">{daytimeRatioPct}%</span>
                  </div>
                  <input
                    id="builder-day-pct"
                    type="range"
                    min={20}
                    max={80}
                    step={5}
                    value={daytimeRatioPct}
                    onChange={(e) => setDaytimeRatioPct(Number(e.target.value))}
                    className="mt-3 w-full accent-khoatom-blue"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-emerald-50/80 p-3">
                <p className="text-[11px] font-semibold text-emerald-800">Tạo ra / ngày (TB)</p>
                <p className="mt-0.5 text-base font-black text-emerald-700 tabular-nums">
                  ~{economics.dailyKwh} kWh/ngày
                </p>
              </div>
              <div className="rounded-xl bg-blue-50/80 p-3">
                <p className="text-[11px] font-semibold text-blue-900">Tiết kiệm / năm</p>
                <p className="mt-0.5 text-base font-black text-khoatom-blue tabular-nums">
                  {formatVnd(economics.yearlySavingsVnd)}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50/80 p-3">
                <p className="text-[11px] font-semibold text-amber-900">Sản lượng / năm</p>
                <p className="mt-0.5 text-base font-black text-amber-700 tabular-nums">
                  {economics.yearlyKwh.toLocaleString("vi-VN")} kWh
                </p>
              </div>
              <div className="rounded-xl bg-teal-50/80 p-3">
                <p className="flex items-center gap-1 text-[11px] font-semibold text-teal-900">
                  <Leaf className="h-3.5 w-3.5 text-teal-600" aria-hidden />
                  Giảm CO₂ / năm
                </p>
                <p className="mt-0.5 text-base font-black text-teal-700 tabular-nums">
                  {economics.co2TonsPerYear} tấn ({economics.treesEquivalent} cây)
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4">
              {!showLeadBox ? (
                <button
                  type="button"
                  onClick={() => setShowLeadBox(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-khoatom-green px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-green-700"
                >
                  <Send className="h-4 w-4" aria-hidden />
                  Gửi bản thiết kế 3D này cho Kỹ sư KHOATOM
                </button>
              ) : leadSent ? (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
                  <div>
                    <p className="font-extrabold">Đã gửi bản thiết kế thành công!</p>
                    <p className="mt-0.5 font-normal">
                      Kỹ sư KHOATOM sẽ liên hệ khảo sát &amp; gửi báo giá chi tiết qua Zalo/SĐT của bạn trong 15 phút.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmitLead}
                  className="space-y-2.5 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5"
                >
                  <p className="text-xs font-extrabold text-slate-800">
                    Nhận khảo sát miễn phí &amp; báo giá chính xác cho cấu hình {economics.totalKwp.toFixed(2)} kWp
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Họ và tên của bạn *"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-khoatom-blue focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Số điện thoại / Zalo *"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-khoatom-blue focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Địa chỉ công trình (Xã/Phường, Tỉnh)"
                    value={leadAddress}
                    onChange={(e) => setLeadAddress(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-khoatom-blue focus:outline-none"
                  />
                  {leadError && <p className="text-xs font-bold text-red-600">{leadError}</p>}
                  <button
                    type="submit"
                    disabled={leadSending}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-khoatom-green px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-green-700 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden />
                    {leadSending ? "Đang gửi thiết kế..." : "Xác nhận gửi kỹ sư KHOATOM"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
