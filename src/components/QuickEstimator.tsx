"use client";

import { useMemo, useState } from "react";
import {
  BatteryCharging,
  Calculator,
  CheckCircle2,
  FileDown,
  Leaf,
  Send,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { formatVnd } from "@/lib/utils";
import {
  BATTERY_OPTIONS,
  estimateSolar,
  type CalculatorParams,
  type ElectricityType,
  type InvestmentGoal,
  type PhaseType,
} from "@/lib/calculator";
import { renderSimulationSvgHtml } from "@/lib/solar-simulation";

const inputClass =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-khoatom-blue focus:outline-none";

const ELEC_LABELS: Record<ElectricityType, string> = {
  residential: "Điện sinh hoạt (5 bậc mới – QĐ 2892)",
  business: "Điện kinh doanh (Hạ áp – QĐ 2892)",
  industrial: "Điện sản xuất / Lưu trú du lịch (3 pha)",
  ev_charging: "Trạm sạc xe điện (Mục 3.2 – QĐ 2892)",
};

export function QuickEstimator({ params }: { params: CalculatorParams }) {
  const [monthlyBill, setMonthlyBill] = useState("2500000");
  const [daytimeRatio, setDaytimeRatio] = useState("40");
  const [electricityType, setElectricityType] = useState<ElectricityType>("residential");
  const [phase, setPhase] = useState<PhaseType>("single");
  const [batteryKwh, setBatteryKwh] = useState<number>(0);
  const [goal, setGoal] = useState<InvestmentGoal>("fast_payback");
  const [escalationPct, setEscalationPct] = useState("4");
  const [showResult, setShowResult] = useState(false);

  // Quick lead submission inside Estimator
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadAddress, setLeadAddress] = useState("");
  const [leadSending, setLeadSending] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [leadErr, setLeadErr] = useState("");

  const effectiveBatteryKwh = goal === "with_battery" ? batteryKwh : 0;

  const result = useMemo(() => {
    if (!showResult) return null;
    const bill = Number(monthlyBill) || 0;
    const ratio = Math.min(100, Math.max(0, Number(daytimeRatio) || 0)) / 100;
    const escRate = Math.min(10, Math.max(0, Number(escalationPct) || 0)) / 100;
    const effectivePhase: PhaseType =
      electricityType === "industrial" || electricityType === "ev_charging" ? "three" : phase;

    return estimateSolar(
      {
        monthlyBill: bill,
        daytimeRatio: ratio,
        electricityType,
        phase: effectivePhase,
        batteryKwh: effectiveBatteryKwh,
        annualEscalationRate: escRate,
      },
      params,
    );
  }, [showResult, monthlyBill, daytimeRatio, electricityType, phase, effectiveBatteryKwh, escalationPct, params]);

  function handleGoalChange(nextGoal: InvestmentGoal) {
    setGoal(nextGoal);
    if (nextGoal === "with_battery") {
      setBatteryKwh((prev) => (prev > 0 ? prev : result?.recommendedBatteryKwh || 10));
    } else {
      setBatteryKwh(0);
    }
  }

  function handleSelectBatteryFromTable(kwh: number) {
    setBatteryKwh(kwh);
    setGoal(kwh > 0 ? "with_battery" : "fast_payback");
    setShowResult(true);
  }

  function handleEstimate() {
    setShowResult(true);
    setLeadSent(false);
    setLeadErr("");
  }

  function handlePrintPdfProposal() {
    if (!result || result.error) return;
    const win = window.open("", "_blank", "width=860,height=920");
    if (!win) return;
    const today = new Date().toLocaleDateString("vi-VN");
    const chosenBattery = result.selectedBatteryKwh;
    const dailyLoadKwh = result.monthlyKwh != null ? Number((result.monthlyKwh / 30).toFixed(1)) : 20;
    const chartSvgHtml = renderSimulationSvgHtml({
      mode: chosenBattery > 0 ? "hybrid" : "ongrid",
      pvKwp: result.suggestedKwp ?? 5,
      batteryKwh: chosenBattery,
      daytimePct: Math.min(80, Math.max(20, Number(daytimeRatio) || 40)),
      dailyLoadKwh,
      blackoutWindow: "none",
    });
    const projRows = result.yearlyProjection
      .map(
        (r) => `
      <tr>
        <td style="text-align:center;">Năm ${r.year}</td>
        <td style="text-align:right;">${formatVnd(r.annualSavings)}</td>
        <td style="text-align:right;">${formatVnd(r.cumulativeSavings)}</td>
        <td style="text-align:right;font-weight:700;color:${r.netProfit >= 0 ? "#139b48" : "#c81e22"};">${r.netProfit >= 0 ? "+" : ""}${formatVnd(r.netProfit)}</td>
      </tr>`,
      )
      .join("");

    win.document.write(`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Báo Giá Sơ Bộ Điện Mặt Trời — KHOATOM</title>
<style>
  body { font-family: "Segoe UI", Arial, sans-serif; color: #152238; margin: 28px; line-height: 1.5; }
  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #1e2b7a; padding-bottom: 14px; margin-bottom: 18px; }
  .brand { display: flex; align-items: center; gap: 12px; }
  .brand img { width: 58px; height: 58px; object-fit: contain; }
  .brand h1 { margin: 0; font-size: 18px; color: #1e2b7a; }
  .brand p { margin: 2px 0 0; font-size: 12px; color: #555; }
  .title { text-align: center; margin: 16px 0; }
  .title h2 { margin: 0; color: #e31e24; font-size: 20px; text-transform: uppercase; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 16px 0; }
  .box { border: 1px solid #d9e2f0; border-radius: 8px; padding: 12px 14px; background: #f8fafd; }
  .box h3 { margin: 0 0 8px; font-size: 13px; color: #1e2b7a; text-transform: uppercase; }
  .row { display: flex; justify-content: space-between; font-size: 13px; padding: 4px 0; border-bottom: 1px dashed #e2e8f0; }
  .row:last-child { border-bottom: none; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
  th, td { border: 1px solid #d9e2f0; padding: 6px 8px; }
  th { background: #1e2b7a; color: #fff; }
  .note { margin-top: 16px; font-size: 12px; color: #475569; background: #fff9eb; border-left: 4px solid #f59e0b; padding: 10px 12px; }
  .ft { margin-top: 24px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px; }
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  @media print { .no-print { display: none; } body { margin: 16px; } }
</style>
</head>
<body>
  <div class="no-print" style="text-align:right;margin-bottom:12px;">
    <button onclick="window.print()" style="background:#1e2b7a;color:#fff;border:none;padding:9px 18px;border-radius:6px;font-weight:700;cursor:pointer;">In / Lưu file PDF</button>
  </div>
  <div class="hdr">
    <div class="brand">
      <img src="${window.location.origin}/logo.jpg" alt="KHOATOM" />
      <div>
        <h1>CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA KHOATOM</h1>
        <p>MST: 4500670190 • Hotline: 0856 264 686 • Website: www.khoatom.io.vn</p>
      </div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div><strong>Ngày lập:</strong> ${today}</div>
      <div><strong>Mã tham khảo:</strong> KT-EST-${Date.now().toString().slice(-5)}</div>
    </div>
  </div>

  <div class="title">
    <h2>BẢNG ƯỚC TÍNH CẤU HÌNH &amp; HIỆU QUẢ ĐẦU TƯ ĐIỆN MẶT TRỜI</h2>
    <div style="font-size:12px;color:#64748b;">(Biểu giá EVN QĐ 2892/QĐ-BCT từ 01/11/2026 • Bức xạ Nam Trung Bộ • Tăng giá điện ${escalationPct}%/năm)</div>
  </div>

  <div class="grid">
    <div class="box">
      <h3>Thông số đầu vào</h3>
      <div class="row"><span>Nhóm giá điện:</span><strong>${ELEC_LABELS[electricityType]}</strong></div>
      <div class="row"><span>Hóa đơn điện/tháng:</span><strong>${formatVnd(Number(monthlyBill) || 0)}</strong></div>
      <div class="row"><span>Tỷ lệ dùng ban ngày (6h–18h):</span><strong>${daytimeRatio}%</strong></div>
      <div class="row"><span>Điện lưới:</span><strong>${electricityType === "industrial" || electricityType === "ev_charging" || phase === "three" ? "3 pha" : "1 pha"}</strong></div>
      <div class="row"><span>Pin lưu trữ chọn:</span><strong>${chosenBattery > 0 ? chosenBattery + " kWh Lithium" : "Hòa lưới bám tải"}</strong></div>
    </div>
    <div class="box">
      <h3>Cấu hình tối ưu &amp; hiệu quả kinh tế</h3>
      <div class="row"><span>Công suất vừa đủ / Diện tích mái:</span><strong style="color:#1e2b7a;">${result.suggestedKwp ?? "—"} kWp (~${result.areaM2 ?? "—"} m²)</strong></div>
      <div class="row"><span>Sản lượng nắng trung bình:</span><strong>~${result.dailySolarKwh ?? "—"} kWh/ngày</strong></div>
      <div class="row"><span>Tổng đầu tư trọn gói dự kiến:</span><strong style="color:#e31e24;">${result.investmentCost != null ? formatVnd(result.investmentCost) : "—"}</strong></div>
      <div class="row"><span>Tiết kiệm tháng năm đầu:</span><strong style="color:#139b48;">${result.monthlySavings != null ? formatVnd(result.monthlySavings) : "—"} (~${result.dailySavingsVnd != null ? formatVnd(result.dailySavingsVnd) : "—"}/ngày)</strong></div>
      <div class="row"><span>Thời gian hoàn vốn dự kiến:</span><strong>${result.paybackYearsEscalated ?? result.paybackYears ?? "—"} năm</strong></div>
      <div class="row"><span>Lợi nhuận ròng 25 năm:</span><strong style="color:#139b48;">+${result.lifetime25NetProfit != null ? formatVnd(result.lifetime25NetProfit) : "—"}</strong></div>
    </div>
  </div>

  ${chartSvgHtml}

  <h3 style="color:#1e2b7a;font-size:14px;margin-top:16px;margin-bottom:4px;">Dự phóng dòng tiền tiết kiệm 10 năm đầu (VNĐ)</h3>
  <table>
    <thead><tr><th>Năm</th><th>Tiết kiệm trong năm</th><th>Tiết kiệm lũy kế</th><th>Lãi / Lỗ ròng sau đầu tư</th></tr></thead>
    <tbody>${projRows}</tbody>
  </table>

  <div class="note">
    <strong>Ghi chú &amp; Hậu mãi:</strong> Mức đầu tư trên là ước tính trọn gói tham khảo, có thể điều chỉnh theo hãng thiết bị và điều kiện mái thực tế. KHOATOM <strong>khảo sát mái miễn phí</strong>, <strong>bảo hành/bảo trì lắp đặt 02 năm</strong>, <strong>hỗ trợ bảo hành thiết bị theo chính sách Nhà sản xuất</strong> và nhận <strong>kiểm tra, khắc phục sửa chữa theo yêu cầu</strong>.
  </div>

  <div class="ft">
    CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA KHOATOM — Tân Sơn 1, Bảo An, Khánh Hòa • Hotline: 0856 264 686 • Email: khoatom.phr.01@gmail.com
  </div>
</body>
</html>`);
    win.document.close();
  }

  async function submitEstimatorLead(e: React.FormEvent) {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) {
      setLeadErr("Vui lòng nhập họ tên và số điện thoại.");
      return;
    }
    setLeadSending(true);
    setLeadErr("");
    try {
      const battText = result && result.selectedBatteryKwh > 0 ? `Pin ${result.selectedBatteryKwh} kWh` : "Hòa lưới bám tải";
      const summary = result
        ? `${result.suggestedKwp ?? "?"} kWp + ${battText} | ${ELEC_LABELS[electricityType]} | Hóa đơn ${formatVnd(Number(monthlyBill) || 0)} | Đầu tư dự kiến ~${result.investmentCost != null ? formatVnd(result.investmentCost) : "—"}`
        : `${ELEC_LABELS[electricityType]}`;
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: leadName.trim(),
          phone: leadPhone.trim(),
          address: leadAddress.trim() || null,
          capacity: result?.suggestedKwp ? `${result.suggestedKwp} kWp / ${battText}` : ELEC_LABELS[electricityType],
          message: `Từ Công cụ ước tính nhanh v2.6: ${summary}`,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setLeadErr(d.error || "Gửi yêu cầu thất bại.");
      } else {
        setLeadSent(true);
        setLeadName("");
        setLeadPhone("");
        setLeadAddress("");
      }
    } catch {
      setLeadErr("Lỗi kết nối. Vui lòng gọi trực tiếp Hotline.");
    }
    setLeadSending(false);
  }

  const isOversizedBattery =
    result && !result.error && result.selectedBatteryKwh > result.recommendedBatteryKwh;

  return (
    <div id="uoc-tinh-nhanh" className="scroll-mt-24 rounded-2xl border-2 border-khoatom-green/45 bg-white/95 p-5 shadow-xl backdrop-blur-md">
      <h3 className="mb-1 flex items-center gap-2 font-bold text-khoatom-dark">
        <Calculator className="h-5 w-5 text-khoatom-green" />
        Công cụ ước tính nhanh v2.6
      </h3>
      <p className="mb-4 text-xs leading-relaxed text-gray-600">
        Chuẩn hóa theo <strong>EVN QĐ 2892/QĐ-BCT (01/11/2026)</strong> &amp; mặt bằng thiết bị 2026 của đối tác{" "}
        <a
          href="https://vietnamsolar.vn/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-khoatom-blue underline"
        >
          Vietnam Solar
        </a>
        {" • "}
        <a
          href="https://cocosolar.vn/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-khoatom-blue underline"
        >
          CoCo Solar
        </a>
      </p>

      <div className="space-y-3">
        <label className="block text-xs font-semibold text-gray-700">
          Hóa đơn điện trung bình/tháng (VNĐ) *
          <input
            type="number"
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(e.target.value)}
            className={inputClass}
            placeholder="VD: 2500000"
            min={0}
          />
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block text-xs font-semibold text-gray-700">
            Dùng ban ngày 6h–18h (%)
            <input
              type="number"
              value={daytimeRatio}
              onChange={(e) => setDaytimeRatio(e.target.value)}
              className={inputClass}
              placeholder="VD: 40"
              min={0}
              max={100}
            />
          </label>
          <label className="block text-xs font-semibold text-gray-700">
            Tăng giá EVN (%/năm)
            <select
              value={escalationPct}
              onChange={(e) => setEscalationPct(e.target.value)}
              className={inputClass}
            >
              <option value="0">0% (Cố định)</option>
              <option value="3">3%/năm</option>
              <option value="4">4%/năm (Chuẩn)</option>
              <option value="5">5%/năm</option>
            </select>
          </label>
        </div>

        <label className="block text-xs font-semibold text-gray-700">
          Nhóm giá điện đang trả
          <select
            value={electricityType}
            onChange={(e) => {
              const next = e.target.value as ElectricityType;
              setElectricityType(next);
              if (next === "industrial" || next === "ev_charging") {
                setPhase("three");
                if (Number(monthlyBill) < 5_000_000) setMonthlyBill("30000000");
                setDaytimeRatio("70");
              }
            }}
            className={inputClass}
          >
            <option value="residential">Điện sinh hoạt (5 bậc mới – QĐ 2892)</option>
            <option value="business">Điện kinh doanh (Hạ áp – QĐ 2892)</option>
            <option value="industrial">Điện sản xuất / Lưu trú du lịch (3 pha)</option>
            <option value="ev_charging">Trạm sạc xe điện (Mục 3.2 – QĐ 2892)</option>
          </select>
        </label>

        <label className="block text-xs font-semibold text-gray-700">
          Điện lưới sử dụng
          <select
            value={electricityType === "industrial" || electricityType === "ev_charging" ? "three" : phase}
            disabled={electricityType === "industrial" || electricityType === "ev_charging"}
            onChange={(e) => setPhase(e.target.value as PhaseType)}
            className={inputClass}
          >
            <option value="single">1 pha</option>
            <option value="three">3 pha</option>
          </select>
        </label>

        <fieldset className="space-y-1.5">
          <legend className="text-xs font-semibold text-gray-700">Mục tiêu đầu tư</legend>
          <div className="flex flex-wrap gap-4">
            {(
              [
                ["fast_payback", "Hòa lưới (Hoàn vốn nhanh)"],
                ["with_battery", "Hybrid (Có pin lưu trữ)"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="goal"
                  value={value}
                  checked={goal === value}
                  onChange={() => handleGoalChange(value)}
                  className="text-khoatom-green"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {goal === "with_battery" && (
          <label className="block text-xs font-semibold text-gray-700">
            Dung lượng pin lưu trữ Lithium (kWh)
            <select
              value={batteryKwh}
              onChange={(e) => {
                const nextKwh = Number(e.target.value);
                setBatteryKwh(nextKwh);
                if (nextKwh === 0) setGoal("fast_payback");
                if (showResult) setShowResult(true);
              }}
              className={inputClass}
            >
              {BATTERY_OPTIONS.map((kwh) => (
                <option key={kwh} value={kwh}>
                  {kwh === 0 ? "Không dùng pin (Hòa lưới bám tải)" : `${kwh} kWh`}
                </option>
              ))}
            </select>
          </label>
        )}

        <button
          type="button"
          onClick={handleEstimate}
          className="w-full rounded-lg bg-khoatom-green py-3 font-bold text-white shadow-sm transition hover:bg-green-700"
        >
          Ước tính ngay
        </button>

        {result && (
          <div className="space-y-3 rounded-xl border border-green-200 bg-white p-4 text-sm shadow-xs">
            {result.error ? (
              <p className="font-medium text-amber-700">{result.error}</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-blue-50/70 p-2.5">
                    <span className="text-gray-500">Công suất vừa đủ tối ưu</span>
                    <p className="mt-0.5 text-base font-black text-khoatom-blue">{result.suggestedKwp ?? "—"} kWp</p>
                    <p className="text-[11px] text-slate-500">
                      ~{result.areaM2 ?? "—"} m² • {result.dailySolarKwh ?? "—"} kWh/ngày
                    </p>
                  </div>
                  <div className="rounded-lg bg-emerald-50/80 p-2.5">
                    <span className="text-gray-500">Cấu hình vận hành</span>
                    <p className="mt-0.5 flex items-center gap-1 text-base font-black text-emerald-700">
                      <BatteryCharging className="h-4 w-4 shrink-0" />
                      {result.selectedBatteryKwh > 0 ? `Pin ${result.selectedBatteryKwh} kWh` : "Hòa lưới"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Tự chủ ~{result.autonomyPct ?? 0}% điện tiêu thụ
                    </p>
                  </div>
                  <div className="rounded-lg bg-green-50/80 p-2.5">
                    <span className="text-gray-500">Tiết kiệm dự kiến</span>
                    <p className="mt-0.5 text-sm font-black text-khoatom-green">
                      {result.monthlySavings != null ? formatVnd(result.monthlySavings) : "—"}/th
                    </p>
                    {result.dailySavingsVnd != null && (
                      <p className="text-[11px] font-semibold text-emerald-700">
                        ≈ {formatVnd(result.dailySavingsVnd)}/ngày
                      </p>
                    )}
                  </div>
                  <div className="rounded-lg bg-red-50/70 p-2.5">
                    <span className="text-gray-500">Đầu tư trọn gói dự kiến</span>
                    <p className="mt-0.5 text-sm font-black text-khoatom-red">
                      {result.investmentCost != null ? formatVnd(result.investmentCost) : "—"}
                    </p>
                    <p className="text-[10px] text-slate-500">Tùy hãng &amp; bảo hành</p>
                  </div>
                </div>

                {/* Gợi ý tối ưu kinh tế khi chọn pin lớn hơn nhu cầu thực tế */}
                {isOversizedBattery && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/80 p-2.5 text-[11px] leading-relaxed text-amber-950">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <div>
                      <strong>Gợi ý tối ưu hoàn vốn:</strong> Với hóa đơn hiện tại, mức pin{" "}
                      <button
                        type="button"
                        onClick={() => handleSelectBatteryFromTable(result.recommendedBatteryKwh)}
                        className="font-extrabold text-khoatom-blue underline"
                      >
                        {result.recommendedBatteryKwh} kWh
                      </button>{" "}
                      cho hiệu quả thu hồi vốn nhanh nhất. Dung lượng {result.selectedBatteryKwh} kWh phù hợp khi cần
                      dự phòng mất điện nhiều giờ hoặc dự trù tăng tải tương lai.
                    </div>
                  </div>
                )}

                <div className="space-y-1.5 rounded-lg bg-slate-50 px-3 py-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-semibold text-gray-700">
                      <TrendingUp className="h-4 w-4 text-khoatom-blue" />
                      Hoàn vốn dự kiến:{" "}
                      <strong className="text-khoatom-red">
                        {result.paybackYearsEscalated ?? result.paybackYears ?? "—"} năm
                      </strong>
                    </span>
                    {result.co2TonsPerYear != null && (
                      <span className="flex items-center gap-1 font-semibold text-khoatom-green">
                        <Leaf className="h-3.5 w-3.5" />
                        Giảm {result.co2TonsPerYear} tấn CO₂/năm
                      </span>
                    )}
                  </div>
                  {result.lifetime25NetProfit != null && result.lifetime25NetProfit > 0 && (
                    <p className="text-[11px] text-slate-600">
                      Lãi ròng dự kiến sau 25 năm vận hành:{" "}
                      <strong className="text-khoatom-green">+{formatVnd(result.lifetime25NetProfit)}</strong>
                    </p>
                  )}
                </div>

                {/* Bảng so sánh nhanh các phương án — nhấn trực tiếp để chuyển đổi */}
                {result.plans.length > 0 && (
                  <div className="border-t pt-2.5">
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-gray-500">
                      So sánh nhanh hiệu quả theo cấu hình (nhấn để chọn)
                    </p>
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-[11px]">
                        <thead className="bg-slate-100 text-slate-700">
                          <tr>
                            <th className="px-2 py-1.5 text-left">Cấu hình</th>
                            <th className="px-2 py-1.5 text-right">Đầu tư</th>
                            <th className="px-2 py-1.5 text-right">Tiết kiệm/th</th>
                            <th className="px-2 py-1.5 text-right">Hoàn vốn</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.plans
                            .filter((p) => [0, 5, 10, 15, 20, 30].includes(p.batteryKwh) || p.selected)
                            .map((p) => (
                              <tr
                                key={p.batteryKwh}
                                onClick={() => handleSelectBatteryFromTable(p.batteryKwh)}
                                className={`cursor-pointer border-t transition ${
                                  p.selected
                                    ? "bg-emerald-50 font-bold text-emerald-900"
                                    : "bg-white hover:bg-blue-50/60"
                                }`}
                              >
                                <td className="px-2 py-1.5 whitespace-nowrap">
                                  {p.batteryKwh === 0 ? `${p.suggestedKwp}kWp Hòa lưới` : `${p.suggestedKwp}kWp + ${p.batteryKwh}kWh`}
                                  {p.batteryKwh === result.recommendedBatteryKwh && (
                                    <span className="ml-1 rounded bg-blue-100 px-1 py-0.5 text-[9px] font-bold text-khoatom-blue">
                                      Tối ưu
                                    </span>
                                  )}
                                </td>
                                <td className="px-2 py-1.5 text-right tabular-nums">
                                  {p.investmentCost != null ? `~${(p.investmentCost / 1_000_000).toFixed(0)} tr` : "—"}
                                </td>
                                <td className="px-2 py-1.5 text-right text-khoatom-green tabular-nums">
                                  {p.monthlySavings != null ? `${(p.monthlySavings / 1_000_000).toFixed(2)} tr` : "—"}
                                </td>
                                <td className="px-2 py-1.5 text-right tabular-nums">
                                  {p.paybackYearsEscalated != null ? `${p.paybackYearsEscalated} năm` : "—"}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <p className="text-[11px] leading-relaxed text-gray-500">
                  {result.phaseNote}. KHOATOM bảo hành/bảo trì lắp đặt <strong>02 năm</strong>, hỗ trợ bảo hành thiết bị
                  theo chính sách Nhà sản xuất và kiểm tra khắc phục sửa chữa theo yêu cầu.{" "}
                  <a href="#mo-phong-24h" className="font-bold text-khoatom-blue underline">
                    Xem biểu đồ hoạt động 24h &amp; chống cúp điện ↓
                  </a>
                </p>

                {result.yearlyProjection.length > 0 && (
                  <div className="border-t pt-2.5">
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-gray-500">
                      Tích lũy tiết kiệm 10 năm (tăng giá điện {escalationPct}%/năm)
                    </p>
                    <div className="space-y-1">
                      {result.yearlyProjection
                        .filter((r) => [1, 3, 5, 7, 10].includes(r.year))
                        .map((r) => {
                          const maxCum = result.yearlyProjection[result.yearlyProjection.length - 1]?.cumulativeSavings || 1;
                          const pct = Math.min(100, Math.max(8, Math.round((r.cumulativeSavings / maxCum) * 100)));
                          return (
                            <div key={r.year} className="flex items-center gap-2 text-[11px]">
                              <span className="w-11 shrink-0 font-semibold text-gray-600">Năm {r.year}</span>
                              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                                <div
                                  className={`h-full rounded-full ${r.netProfit >= 0 ? "bg-khoatom-green" : "bg-khoatom-blue"}`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="w-24 shrink-0 text-right font-semibold text-gray-700">
                                {formatVnd(r.cumulativeSavings)}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2 border-t pt-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handlePrintPdfProposal}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-khoatom-blue bg-blue-50 px-3 py-2 text-xs font-bold text-khoatom-blue transition hover:bg-blue-100"
                  >
                    <FileDown className="h-4 w-4" />
                    Xuất báo giá PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLeadForm((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-khoatom-red px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Gửi khảo sát gói này
                  </button>
                </div>

                {showLeadForm && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3">
                    {leadSent ? (
                      <p className="flex items-center gap-1.5 text-xs font-bold text-khoatom-green">
                        <CheckCircle2 className="h-4 w-4" />
                        Đã gửi cấu hình đến đội kỹ thuật KHOATOM! Chúng tôi sẽ liên hệ sớm.
                      </p>
                    ) : (
                      <form onSubmit={submitEstimatorLead} className="space-y-2">
                        <p className="text-xs font-bold text-khoatom-blue">Nhận bản thiết kế &amp; báo giá chi tiết miễn phí</p>
                        {leadErr && <p className="text-xs text-red-600">{leadErr}</p>}
                        <input
                          type="text"
                          placeholder="Họ và tên *"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full rounded border bg-white px-2.5 py-1.5 text-xs"
                          required
                        />
                        <input
                          type="tel"
                          placeholder="Số điện thoại / Zalo *"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full rounded border bg-white px-2.5 py-1.5 text-xs"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Địa chỉ lắp đặt (tùy chọn)"
                          value={leadAddress}
                          onChange={(e) => setLeadAddress(e.target.value)}
                          className="w-full rounded border bg-white px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="submit"
                          disabled={leadSending}
                          className="w-full rounded bg-khoatom-blue py-2 text-xs font-bold text-white hover:bg-khoatom-navy disabled:opacity-60"
                        >
                          {leadSending ? "Đang gửi..." : "Xác nhận gửi yêu cầu"}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
