"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BatteryCharging,
  Building2,
  Cable,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  FileDown,
  Home,
  Layers,
  Leaf,
  Plus,
  RotateCw,
  Send,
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
  analyzeRoofLayout,
  autoFillRoofPanels,
  BATTERY_CATALOG,
  calculateDesignEconomics,
  DIRECTION_META,
  INVERTER_CATALOG,
  OBSTACLE_CATALOG,
  PANEL_CATALOG,
  recommendInverter,
  ROOF_TYPES,
  type HouseDirection,
  type MountStyle,
  type ObstacleType,
  type PanelOrientation,
  type PlacedObstacle,
  type PlacedPanel,
  type RoofConfig,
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
  lengthM: 10,
  widthM: 6,
  slopeDeg: 12,
  floors: 2,
  mountStyle: "flush",
  direction: "S",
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
  const [panels, setPanels] = useState<PlacedPanel[]>(() =>
    autoFillRoofPanels(INITIAL_ROOF, INITIAL_OBSTACLES, PANEL_CATALOG[0], "portrait", 12),
  );
  const [selected, setSelected] = useState<SelectedItem>(null);

  // Simulation controls
  const [simHour, setSimHour] = useState<number>(12);
  const [gridOutage, setGridOutage] = useState<boolean>(false);
  const [showWiring, setShowWiring] = useState<boolean>(true);

  // Economic input controls
  const [monthlyBillStr, setMonthlyBillStr] = useState<string>("3500000");
  const [electricityType, setElectricityType] = useState<ElectricityType>("residential");
  const [daytimeRatioPct, setDaytimeRatioPct] = useState<number>(45);

  // Lead submit modal / inline box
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
    () => analyzeRoofLayout(roof, panels, obstacles, panelModel, simHour),
    [roof, panels, obstacles, panelModel, simHour],
  );

  const inverterModel = useMemo(() => {
    if (autoInverter) {
      return recommendInverter(analysis.totalKwp, batteryModel.kwh);
    }
    return INVERTER_CATALOG.find((i) => i.id === manualInverterId) ?? recommendInverter(analysis.totalKwp, batteryModel.kwh);
  }, [autoInverter, manualInverterId, analysis.totalKwp, batteryModel.kwh]);

  const economics = useMemo(
    () =>
      calculateDesignEconomics({
        roof,
        panelCount: panels.length,
        panelModel,
        inverter: inverterModel,
        battery: batteryModel,
        shadingLossPct: analysis.shadingLossPct,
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
      analysis.shadingLossPct,
      includeTwoWayMeter,
      monthlyBillStr,
      electricityType,
      daytimeRatioPct,
    ],
  );

  // Real-time instantaneous Power Flow for 3D animated cables
  const powerFlow: PowerFlowState = useMemo(() => {
    const isHybrid = batteryModel.kwh > 0 && inverterModel.type === "hybrid";
    const isSun = simHour >= 6.5 && simHour <= 17.5;
    const sunBell = isSun ? Math.sin(((simHour - 6) / 12) * Math.PI) : 0;
    const rawSolarKw =
      analysis.totalKwp *
      sunBell *
      0.86 *
      DIRECTION_META[roof.direction].yieldFactor *
      (1 - analysis.shadingLossPct / 100);
    const solarKw = Number(Math.max(0, rawSolarKw).toFixed(2));

    // Realistic household load curve (higher in evening 18h-22h and midday AC)
    const baseLoadKw = Math.max(0.8, ((Number(monthlyBillStr) || 3_000_000) / 3_000_000) * 1.45);
    const timeMult =
      simHour >= 18 && simHour <= 22 ? 1.55 : simHour >= 11 && simHour <= 15 ? 1.15 : simHour >= 6 && simHour < 11 ? 0.85 : 0.55;
    const loadKw = Number((baseLoadKw * timeMult).toFixed(2));

    // On-grid suffers Anti-Islanding shutdown when EVN grid fails
    if (gridOutage && !isHybrid) {
      return {
        solarKw: 0,
        loadKw: 0,
        batteryKw: 0,
        gridKw: 0,
        batterySocPct: 0,
        gridOutage: true,
        houseBlackout: true,
      };
    }

    let batteryKw = 0;
    let gridKw = 0;
    const batterySocPct =
      batteryModel.kwh <= 0
        ? 0
        : simHour >= 12 && simHour <= 16
          ? 94
          : simHour > 16 && simHour <= 20
            ? 72
            : simHour > 20 || simHour < 6
              ? 46
              : 65;

    if (isHybrid) {
      const net = solarKw - loadKw;
      if (net >= 0) {
        batteryKw = Number(Math.min(net, batteryModel.kwh * 0.45).toFixed(2));
        gridKw = 0;
      } else {
        const deficit = -net;
        const maxDischarge = Math.min(inverterModel.powerKw, batteryModel.kwh * 0.5);
        const discharge = Math.min(deficit, maxDischarge);
        batteryKw = Number((-discharge).toFixed(2));
        gridKw = gridOutage ? 0 : Number(Math.max(0, deficit - discharge).toFixed(2));
      }
    } else {
      gridKw = Number(Math.max(0, loadKw - solarKw).toFixed(2));
    }

    return {
      solarKw: gridOutage && !isHybrid ? 0 : solarKw,
      loadKw,
      batteryKw,
      gridKw,
      batterySocPct,
      gridOutage,
      houseBlackout: false,
    };
  }, [
    simHour,
    gridOutage,
    analysis.totalKwp,
    analysis.shadingLossPct,
    roof.direction,
    batteryModel.kwh,
    inverterModel.type,
    inverterModel.powerKw,
    monthlyBillStr,
  ]);

  function handleRoofTypeChange(nextType: RoofType) {
    const meta = ROOF_TYPES.find((r) => r.id === nextType) ?? ROOF_TYPES[0];
    setRoof((prev) => ({
      ...prev,
      roofType: nextType,
      slopeDeg: meta.defaultSlope,
      mountStyle: meta.forceSteelFrame ? "steel_frame" : prev.mountStyle,
    }));
  }

  function handleAutoFill() {
    const nextPanels = autoFillRoofPanels(roof, obstacles, panelModel, panelOrientation, 40);
    setPanels(nextPanels);
    setSelected(null);
  }

  function handleAddPanel() {
    const centerX = Number((roof.lengthM / 2 + (Math.random() - 0.5) * 1.4).toFixed(2));
    const centerY = Number((roof.widthM / 2 + (Math.random() - 0.5) * 1.2).toFixed(2));
    const newPanel: PlacedPanel = {
      id: `pv-${Date.now().toString(36)}-${Math.floor(Math.random() * 999)}`,
      x: Math.max(0.8, Math.min(roof.lengthM - 0.8, centerX)),
      y: Math.max(0.8, Math.min(roof.widthM - 0.8, centerY)),
      orientation: panelOrientation,
    };
    setPanels((prev) => [...prev, newPanel]);
    setSelected({ kind: "panel", id: newPanel.id });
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

  function handleRotateSelected() {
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

  function handleDeleteSelected() {
    if (!selected) return;
    if (selected.kind === "panel") {
      setPanels((prev) => prev.filter((p) => p.id !== selected.id));
    } else {
      setObstacles((prev) => prev.filter((o) => o.id !== selected.id));
    }
    setSelected(null);
  }

  function handleExportPdf() {
    const snapshotUrl = canvasRef.current?.captureSnapshot() ?? "";
    const win = window.open("", "_blank", "width=920,height=960");
    if (!win) return;
    const today = new Date().toLocaleDateString("vi-VN");
    const roofMeta = ROOF_TYPES.find((r) => r.id === roof.roofType) ?? ROOF_TYPES[0];
    const lineRows = economics.lineItems
      .map(
        (item, idx) => `
      <tr>
        <td style="text-align:center;">${idx + 1}</td>
        <td><strong>${item.label}</strong><div style="font-size:11px;color:#475569;">${item.spec}</div></td>
        <td style="text-align:right;font-weight:700;">${formatVnd(item.amountVnd)}</td>
      </tr>`,
      )
      .join("");

    win.document.write(`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Thiết Kế 3D &amp; Báo Giá Điện Mặt Trời — KHOATOM</title>
<style>
  body { font-family: "Segoe UI", Arial, sans-serif; color: #0f172a; margin: 24px; line-height: 1.45; }
  .hdr { display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #003da5; padding-bottom:12px; margin-bottom:14px; }
  .brand { display:flex; align-items:center; gap:12px; }
  .brand img { width:54px; height:54px; object-fit:contain; }
  .brand h1 { margin:0; font-size:17px; color:#003da5; }
  .brand p { margin:2px 0 0; font-size:11.5px; color:#475569; }
  .title { text-align:center; margin:12px 0; }
  .title h2 { margin:0; font-size:19px; color:#e31e24; text-transform:uppercase; }
  .snap { width:100%; max-height:300px; object-fit:cover; border-radius:10px; border:1px solid #cbd5e1; margin:10px 0 14px; }
  .kpi { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:14px; }
  .kcard { background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:10px; text-align:center; }
  .kcard span { font-size:11px; color:#475569; display:block; }
  .kcard strong { font-size:15px; color:#003da5; }
  table { width:100%; border-collapse:collapse; font-size:12px; margin-top:8px; }
  th, td { border:1px solid #cbd5e1; padding:7px 8px; }
  th { background:#003da5; color:#fff; }
  .tot td { background:#eff6ff; font-weight:800; font-size:13px; color:#003da5; }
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
        <p>MST: 4500670190 • Hotline: ${hotline} • Website: www.khoatom.io.vn</p>
      </div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div><strong>Ngày lập:</strong> ${today}</div>
      <div><strong>Mã thiết kế:</strong> KT-3D-${Date.now().toString().slice(-5)}</div>
    </div>
  </div>
  <div class="title">
    <h2>HỒ SƠ THIẾT KẾ 3D &amp; BÁO GIÁ SƠ BỘ HỆ THỐNG ĐIỆN MẶT TRỜI</h2>
    <div style="font-size:12px;color:#64748b;">(Thiết kế tương tác Solar Roof Builder • Biểu giá EVN QĐ 2892/QĐ-BCT)</div>
  </div>
  ${snapshotUrl ? `<img class="snap" src="${snapshotUrl}" alt="Bản vẽ 3D mái nhà năng lượng" />` : ""}
  <div class="meta">
    <strong>Thông số mái nhà:</strong> ${roofMeta.label} • Kích thước ${roof.lengthM}m × ${roof.widthM}m (${analysis.roofAreaM2} m²) • Độ dốc ${roof.slopeDeg}° • Nhà ${roof.floors} tầng • ${roof.mountStyle === "steel_frame" || roof.roofType === "san" ? "Khung sắt nâng cao" : "Ốp sát mái"} • ${DIRECTION_META[roof.direction].label} • ${obstacles.length} chướng ngại vật (Tổn hao bóng che ước tính: ${analysis.shadingLossPct}%).
  </div>
  <div class="kpi">
    <div class="kcard"><span>Tổng công suất</span><strong>${economics.totalKwp.toFixed(2)} kWp (${panels.length} tấm)</strong></div>
    <div class="kcard"><span>Sản lượng / tháng</span><strong>~${economics.monthlyKwh.toLocaleString("vi-VN")} kWh</strong></div>
    <div class="kcard"><span>Tiết kiệm / tháng</span><strong style="color:#16a34a;">${formatVnd(economics.monthlySavingsVnd)}</strong></div>
    <div class="kcard"><span>Hoàn vốn dự kiến</span><strong style="color:#d97706;">${economics.paybackYears ? `${economics.paybackYears} năm` : "—"}</strong></div>
  </div>
  <table>
    <thead>
      <tr>
        <th style="width:42px;">STT</th>
        <th>Hạng mục thiết bị &amp; Thi công trọn gói</th>
        <th style="width:155px;text-align:right;">Thành tiền (VNĐ)</th>
      </tr>
    </thead>
    <tbody>
      ${lineRows}
      <tr class="tot">
        <td colspan="2" style="text-align:right;">TỔNG ĐẦU TƯ TRỌN GÓI DỰ KIẾN</td>
        <td style="text-align:right;">${formatVnd(economics.totalInvestmentVnd)}</td>
      </tr>
    </tbody>
  </table>
  <p style="margin-top:12px;font-size:11.5px;color:#475569;">
    * Lợi nhuận ròng 25 năm ước tính: <strong>${formatVnd(economics.profit25YearsVnd)}</strong> • Giảm phát thải <strong>${economics.co2TonsPerYear} tấn CO₂/năm</strong> (tương đương ${economics.treesEquivalent} cây xanh). Báo giá chính xác sẽ được kỹ sư KHOATOM khảo sát đo thực tế miễn phí tại công trình.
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
    const summaryMsg = [
      `[Tự tay thiết kế 3D] ${roofMeta.shortLabel} ${roof.lengthM}x${roof.widthM}m, dốc ${roof.slopeDeg}°, ${roof.floors} tầng, ${roof.mountStyle === "steel_frame" ? "Khung sắt" : "Ốp mái"}, ${DIRECTION_META[roof.direction].label}.`,
      `Cấu hình: ${panels.length}× ${panelModel.model} (${economics.totalKwp} kWp), ${inverterModel.model}, Pin: ${batteryModel.model}.`,
      `Chướng ngại vật: ${obstacles.length} (${obstacles.map((o) => o.label).join(", ") || "Không"}).`,
      `Tổng dự toán: ${formatVnd(economics.totalInvestmentVnd)} | Tiết kiệm ~${formatVnd(economics.monthlySavingsVnd)}/tháng.`,
    ].join(" ");

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: leadName.trim(),
          phone: leadPhone.trim(),
          address: leadAddress.trim() || undefined,
          capacity: `${economics.totalKwp} kWp + Pin ${batteryModel.kwh} kWh`,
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
            Sản lượng &amp; Tiết kiệm / tháng
          </p>
          <p className="mt-1 text-2xl font-black text-emerald-700 tabular-nums">
            {formatVnd(economics.monthlySavingsVnd)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            ~{economics.monthlyKwh.toLocaleString("vi-VN")} kWh/tháng • Tự chủ {economics.autonomyPct}%
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Calculator className="h-4 w-4 text-khoatom-blue" aria-hidden />
            Tổng đầu tư trọn gói dự kiến
          </p>
          <p className="mt-1 text-2xl font-black text-slate-900 tabular-nums">
            {formatVnd(economics.totalInvestmentVnd)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {batteryModel.kwh > 0 ? `Hybrid + Pin ${batteryModel.kwh} kWh` : "Hòa lưới bám tải"}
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

      {/* Main 3D Builder Grid: Left Config Panel + Right 3D Interactive Stage */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Structured Configuration Panel (3 clean tabs) */}
        <aside className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-4">
          <div role="tablist" aria-label="Cấu hình mái nhà và thiết bị" className="grid grid-cols-3 border-b border-slate-200 p-1.5">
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
              3. Vật cản ({obstacles.length})
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
            {activeTab === "roof" && (
              <>
                {/* Roof Type */}
                <div>
                  <label className="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    Loại mái / Vị trí lắp đặt
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {ROOF_TYPES.map((rt) => {
                      const active = roof.roofType === rt.id;
                      return (
                        <button
                          key={rt.id}
                          type="button"
                          onClick={() => handleRoofTypeChange(rt.id)}
                          className={`rounded-xl border p-2.5 text-left transition ${
                            active
                              ? "border-khoatom-blue bg-blue-50/80 ring-2 ring-khoatom-blue/20"
                              : "border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          <p className={`text-xs font-extrabold ${active ? "text-khoatom-blue" : "text-slate-800"}`}>
                            {rt.shortLabel}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-500 line-clamp-2">
                            {rt.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dimensions Length x Width */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-700">Kích thước mái (Dài × Rộng)</span>
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-black text-khoatom-blue tabular-nums">
                      {analysis.roofAreaM2} m²
                    </span>
                  </div>
                  <div className="mt-3 space-y-3">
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
                          {roof.slopeDeg}° (Hệ số {Math.round(economics.slopeFactor * 100)}%)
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

                {/* Floors & Mounting Style */}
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

                {/* House Direction Compass */}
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
                  <p className="mt-1.5 text-[11px] text-slate-500">{DIRECTION_META[roof.direction].tip}</p>
                </div>
              </>
            )}

            {activeTab === "equipment" && (
              <>
                {/* Panel Brand & Wattage */}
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
                          <span className="shrink-0 text-xs font-extrabold text-khoatom-blue tabular-nums">
                            {formatVnd(p.unitPriceVnd)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Battery Storage Pack (brand + dimensions mm) */}
                <div>
                  <label className="flex items-center gap-1 text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    <BatteryCharging className="h-4 w-4 text-emerald-600" aria-hidden />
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
                              ? "border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/20"
                              : "border-slate-200 hover:border-emerald-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-slate-900">{b.model}</span>
                            <span className="shrink-0 text-xs font-extrabold text-emerald-700 tabular-nums">
                              {b.unitPriceVnd > 0 ? formatVnd(b.unitPriceVnd) : "0 đ"}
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
                </div>

                {/* Inverter Selector */}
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
                      Tự gợi ý tối ưu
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
                        {inv.model} — {formatVnd(inv.unitPriceVnd)}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-500">{inverterModel.note}</p>
                </div>

                {/* Two-way meter toggle */}
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={includeTwoWayMeter}
                    onChange={(e) => setIncludeTwoWayMeter(e.target.checked)}
                    className="mt-0.5 accent-khoatom-blue"
                  />
                  <span className="text-xs leading-snug text-slate-700">
                    <strong>Gồm lắp đặt &amp; kiểm định đồng hồ 2 chiều EVN</strong> (+5.000.000 đ)
                  </span>
                </label>
              </>
            )}

            {activeTab === "obstacles" && (
              <>
                <div>
                  <p className="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                    Thêm chướng ngại vật lên mái 3D
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Bấm để đặt lên mái, sau đó <strong>kéo thả trực tiếp trên mô hình 3D</strong> để đặt đúng vị trí thực tế nhà bạn. Hệ thống tự tính bóng đổ!
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {OBSTACLE_CATALOG.map((obs) => (
                      <button
                        key={obs.type}
                        type="button"
                        onClick={() => handleAddObstacle(obs.type)}
                        className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-2.5 text-left transition hover:border-khoatom-blue hover:bg-blue-50/60"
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
                </div>

                {/* Placed Obstacles List */}
                <div className="border-t border-slate-200 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-700">
                      Đang có trên mái ({obstacles.length})
                    </span>
                    {obstacles.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setObstacles([]);
                          setSelected(null);
                        }}
                        className="text-[11px] font-bold text-red-600 hover:underline"
                      >
                        Xóa tất cả
                      </button>
                    )}
                  </div>
                  {obstacles.length === 0 ? (
                    <p className="mt-2 rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500">
                      Chưa có chướng ngại vật nào. Mái thoáng 100%!
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5">
                      {obstacles.map((obs) => {
                        const isSel = selected?.kind === "obstacle" && selected.id === obs.id;
                        return (
                          <li
                            key={obs.id}
                            className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs ${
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
              </>
            )}
          </div>
        </aside>

        {/* RIGHT: 3D Roof Viewport + Quick Toolbar + Animated Power Flow Simulator */}
        <div className="space-y-4 lg:col-span-8">
          {/* Action Toolbar above 3D Canvas */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAutoFill}
                className="inline-flex items-center gap-1.5 rounded-xl bg-khoatom-blue px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy"
              >
                <Wand2 className="h-3.5 w-3.5" aria-hidden />
                Tự xếp kín tránh vật cản
              </button>
              <button
                type="button"
                onClick={handleAddPanel}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-khoatom-blue transition hover:bg-blue-100"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden />
                Thêm 1 tấm pin
              </button>
              <button
                type="button"
                onClick={handleRotateSelected}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden />
                {selected?.kind === "panel" ? "Xoay tấm chọn" : panelOrientation === "portrait" ? "Đổi ngang" : "Đổi dọc"}
              </button>
              {selected && (
                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden />
                  Xóa mục chọn
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPanels([]);
                  setSelected(null);
                }}
                className="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-red-600"
              >
                Dọn sạch pin
              </button>
            </div>
          </div>

          {/* 3D Interactive Canvas */}
          <SolarRoof3DCanvas
            ref={canvasRef}
            roof={roof}
            panels={panels}
            obstacles={obstacles}
            panelModel={panelModel}
            inverter={inverterModel}
            battery={batteryModel}
            analysis={analysis}
            selected={selected}
            simHour={simHour}
            showWiring={showWiring}
            powerFlow={powerFlow}
            onSelect={setSelected}
            onMovePanel={(id, x, y) =>
              setPanels((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)))
            }
            onMoveObstacle={(id, x, y) =>
              setObstacles((prev) => prev.map((o) => (o.id === id ? { ...o, x, y } : o)))
            }
          />

          {/* Interactive Sun Time + Animated Wiring + Blackout Simulation Bar */}
          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-6">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <label htmlFor="sim-hour" className="inline-flex items-center gap-1.5">
                  <Sun className="h-4 w-4 text-amber-500" aria-hidden />
                  Giờ nắng &amp; Hướng dòng điện:
                </label>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-extrabold text-amber-700 tabular-nums">
                  {String(Math.floor(simHour)).padStart(2, "0")}:00{" "}
                  {simHour >= 18 || simHour < 6 ? "(Ban đêm)" : simHour >= 11 && simHour <= 14 ? "(Nắng đỉnh)" : "(Ban ngày)"}
                </span>
              </div>
              <input
                id="sim-hour"
                type="range"
                min={6}
                max={22}
                step={1}
                value={simHour}
                onChange={(e) => setSimHour(Number(e.target.value))}
                className="mt-2 w-full accent-amber-500"
              />
              <div className="mt-1 flex justify-between text-[10px] font-semibold text-slate-400">
                <span>06:00 Sáng</span>
                <span>12:00 Trưa</span>
                <span>16:00 Chiều</span>
                <span>20:00 Tối</span>
                <span>22:00 Đêm</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 sm:col-span-6">
              <button
                type="button"
                onClick={() => setShowWiring((w) => !w)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  showWiring
                    ? "border-amber-300 bg-amber-50 text-amber-800"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                <Cable className="h-3.5 w-3.5" aria-hidden />
                {showWiring ? "Đang hiện dây & dòng điện" : "Hiện dây điện 3D"}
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
                {gridOutage ? "Đang giả lập Mất điện EVN" : "Thử mất điện EVN"}
              </button>
            </div>

            {powerFlow.houseBlackout && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 sm:col-span-12">
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden />
                <span>
                  Hệ <strong>Hòa lưới (không pin lưu trữ)</strong> tự ngắt an toàn Anti-Islanding khi EVN mất điện. Hãy chọn <strong>Pin lưu trữ Lithium</strong> ở Tab 2 để nhà vẫn sáng đèn tức thì &lt;10ms!
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Real-Time Quick Estimator + Itemized Quote + Economic Analysis */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Itemized Turnkey Quotation Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-khoatom-blue">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Tự động cập nhật theo bản vẽ 3D
              </span>
              <h2 className="mt-1 text-lg font-black text-slate-900">
                Bảng Báo Giá Sơ Bộ &amp; Bóc Tách Thiết Bị
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={panels.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-khoatom-blue px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-khoatom-navy disabled:opacity-50"
            >
              <FileDown className="h-4 w-4" aria-hidden />
              Xuất PDF kèm ảnh 3D
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold text-slate-600 uppercase">
                  <th className="px-3 py-2.5">Hạng mục thiết bị &amp; Thi công</th>
                  <th className="px-3 py-2.5 text-right">Thành tiền (VNĐ)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {economics.lineItems.map((item) => (
                  <tr key={item.label} className="hover:bg-slate-50/70">
                    <td className="px-3 py-2.5">
                      <p className="font-bold text-slate-900">{item.label}</p>
                      <p className="text-[11px] text-slate-500">{item.spec}</p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                      {formatVnd(item.amountVnd)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-khoatom-blue bg-blue-50/80">
                  <td className="px-3 py-3 text-sm font-black text-khoatom-blue">
                    TỔNG ĐẦU TƯ TRỌN GÓI DỰ KIẾN
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right text-base font-black text-khoatom-red tabular-nums">
                    {formatVnd(economics.totalInvestmentVnd)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* 10-Year Cashflow Visual Bar */}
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
              <div className="mt-3 grid grid-cols-10 items-end gap-1.5 h-32">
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

        {/* Right: Quick Estimator Inputs + Economic Summary + Send Design to KHOATOM */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-base font-black text-slate-900">
              <Calculator className="h-5 w-5 text-khoatom-blue" aria-hidden />
              Ước tính nhanh Hiệu quả Kinh tế (EVN QĐ 2892)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Nhập hóa đơn tiền điện hàng tháng của gia đình/cơ sở để đối chiếu mức tiết kiệm thực tế với hệ {economics.totalKwp.toFixed(2)} kWp vừa xếp.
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

            {/* Economic Metrics Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-emerald-50/80 p-3">
                <p className="text-[11px] font-semibold text-emerald-800">Tiết kiệm / năm</p>
                <p className="mt-0.5 text-base font-black text-emerald-700 tabular-nums">
                  {formatVnd(economics.yearlySavingsVnd)}
                </p>
              </div>
              <div className="rounded-xl bg-blue-50/80 p-3">
                <p className="text-[11px] font-semibold text-blue-900">Sản lượng / năm</p>
                <p className="mt-0.5 text-base font-black text-khoatom-blue tabular-nums">
                  {economics.yearlyKwh.toLocaleString("vi-VN")} kWh
                </p>
              </div>
              <div className="rounded-xl bg-amber-50/80 p-3">
                <p className="text-[11px] font-semibold text-amber-900">Giờ nắng hiệu dụng</p>
                <p className="mt-0.5 text-base font-black text-amber-700 tabular-nums">
                  {economics.effectiveSunHours} giờ/ngày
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

            {/* Send Design CTA */}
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
                <form onSubmit={handleSubmitLead} className="space-y-2.5 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5">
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
