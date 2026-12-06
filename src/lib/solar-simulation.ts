export type SystemMode = "ongrid" | "hybrid" | "offgrid";
export type BlackoutWindow = "none" | "evening" | "noon" | "all_day";

export type SimulationConfig = {
  mode: SystemMode;
  pvKwp: number;
  batteryKwh: number;
  daytimePct: number; // 20..80 (%)
  dailyLoadKwh?: number; // Nếu không truyền, tự tính tương ứng theo quy mô hệ thống
  blackoutWindow?: BlackoutWindow;
};

export type HourlyState = {
  hour: number;
  pvPotentialKw: number; // Công suất nắng khả dụng (kW)
  pvActualKw: number; // Công suất PV thực phát (kW)
  loadDemandKw: number; // Công suất tải yêu cầu (kW)
  loadServedKw: number; // Công suất tải được cấp thực tế (kW)
  directPvToLoadKw: number; // PV cấp trực tiếp cho tải (kW)
  pvToBatteryKw: number; // PV dư sạc vào pin (kW)
  pvCurtailedKw: number; // PV bị cắt bám tải / mất lưới (kW)
  batteryDischargeKw: number; // Pin xả cấp tải (kW)
  batteryPowerKw: number; // Tổng độ lớn công suất pin đang hoạt động (sạc hoặc xả, kW)
  gridImportKw: number; // Công suất lấy từ lưới EVN (kW)
  unmetLoadKw: number; // Phần tải bị mất điện (OFF toàn bộ)
  socPct: number; // % Pin cuối giờ
  isBlackout: boolean;
  powerLost: boolean;
  offReason: "none" | "ongrid_anti_islanding" | "overload_or_low_solar" | "battery_depleted";
  scenarioLabel: string;
  explanation: string;
};

export type SimulationSummary = {
  config: Required<SimulationConfig>;
  hours: HourlyState[];
  totalPvPotential: number;
  totalPvUsed: number;
  totalLoadDemand: number;
  totalDirectPvKwh: number;
  totalBatteryDischargeKwh: number;
  totalGridImportKwh: number;
  totalUnmetKwh: number;
  nightDemandKwh: number;
  utilizationPct: number;
  autonomyPct: number;
  dailySavingsVnd: number;
  outageHoursCount: number;
  recommendedBatteryKwh: number;
  peakKw: number;
};

// Đường cong nắng chuẩn hóa cho 1 kWp tại Khánh Hòa – Nam Trung Bộ (tổng 4,50 kWh/kWp/ngày, đỉnh 0,82 kW lúc 12h)
const PV_PER_KWP_24H = [
  0, 0, 0, 0, 0, 0,
  0.02, 0.07, 0.19, 0.35, 0.52, 0.70,
  0.82, 0.74, 0.55, 0.34, 0.15, 0.05,
  0, 0, 0, 0, 0, 0,
];

// Phân bố phụ tải ban ngày 06h–17h (tổng = 1.00)
const DAY_WEIGHTS_6_TO_17 = [0.06, 0.09, 0.10, 0.09, 0.09, 0.10, 0.09, 0.09, 0.09, 0.08, 0.06, 0.06];

// Phân bố phụ tải ban đêm 18h–23h và 00h–05h (tổng = 1.00)
const NIGHT_WEIGHTS: Record<number, number> = {
  18: 0.14,
  19: 0.21,
  20: 0.20,
  21: 0.14,
  22: 0.08,
  23: 0.05,
  0: 0.035,
  1: 0.03,
  2: 0.025,
  3: 0.025,
  4: 0.03,
  5: 0.035,
};

export const SIM_BATTERY_PRESETS = [5, 10, 15, 20, 30, 45] as const;

function build24hLoadProfile(dailyLoadKwh: number, daytimePct: number): number[] {
  const dayRatio = Math.min(0.85, Math.max(0.15, daytimePct / 100));
  const dayTotal = dailyLoadKwh * dayRatio;
  const nightTotal = dailyLoadKwh * (1 - dayRatio);
  const profile: number[] = [];
  for (let h = 0; h < 24; h++) {
    if (h >= 6 && h <= 17) {
      profile.push(Number((dayTotal * DAY_WEIGHTS_6_TO_17[h - 6]).toFixed(2)));
    } else {
      profile.push(Number((nightTotal * (NIGHT_WEIGHTS[h] ?? 0.03)).toFixed(2)));
    }
  }
  return profile;
}

function isHourInBlackout(hour: number, window: BlackoutWindow): boolean {
  if (window === "none") return false;
  if (window === "all_day") return true;
  if (window === "noon") return hour >= 11 && hour <= 15;
  if (window === "evening") return hour >= 18 && hour <= 22;
  return false;
}

function run24hPass(
  mode: SystemMode,
  pvKwp: number,
  batteryCap: number,
  loadProfile: number[],
  blackoutWindow: BlackoutWindow,
  initialBattKwh: number,
): { hours: HourlyState[]; endBattKwh: number } {
  const minSocKwh = batteryCap * 0.12;
  // Công suất xả/sạc tối đa chuẩn thực tế (0.5C của cụm pin Lithium + giới hạn công suất Inverter)
  const maxBattPowerKw = batteryCap > 0 ? Math.max(2.5, Math.min(batteryCap * 0.55, Math.max(pvKwp * 1.1, 5))) : 0;
  let battKwh = batteryCap > 0 ? Math.max(minSocKwh, Math.min(batteryCap, initialBattKwh)) : 0;

  const hours: HourlyState[] = [];

  for (let h = 0; h < 24; h++) {
    const pvPotential = Number((PV_PER_KWP_24H[h] * pvKwp).toFixed(2));
    const loadDemand = loadProfile[h];
    const blackout = mode === "offgrid" ? false : isHourInBlackout(h, blackoutWindow);

    let pvActual = 0;
    let directPvToLoad = 0;
    let pvToBattery = 0;
    let pvCurtailed = 0;
    let batteryDischarge = 0;
    let gridImport = 0;
    let loadServed = loadDemand;
    let unmetLoad = 0;
    let powerLost = false;
    let offReason: HourlyState["offReason"] = "none";
    let scenarioLabel = "";
    let explanation = "";

    if (mode === "ongrid") {
      if (blackout) {
        pvActual = 0;
        pvCurtailed = pvPotential;
        loadServed = 0;
        unmetLoad = loadDemand;
        powerLost = true;
        offReason = "ongrid_anti_islanding";
        scenarioLabel = "Mất điện lưới — Inverter ngắt an toàn (OFF)";
        explanation =
          "Hệ Hòa lưới không pin lưu trữ bắt buộc ngắt theo tiêu chuẩn an toàn Anti-Islanding (IEC 62116) để bảo vệ lưới EVN. Toàn bộ thiết bị trong nhà bị OFF hoàn toàn.";
      } else {
        directPvToLoad = Math.min(pvPotential, loadDemand);
        pvActual = directPvToLoad;
        pvCurtailed = Math.max(0, pvPotential - directPvToLoad);
        gridImport = Math.max(0, loadDemand - directPvToLoad);

        if (pvPotential <= 0.05) {
          scenarioLabel = "Ban đêm — Lấy 100% điện từ Lưới EVN";
          explanation = `Không có nắng và không có pin lưu trữ, toàn bộ tải ${loadDemand.toFixed(1)} kW lấy trực tiếp từ lưới EVN (đường màu tím).`;
        } else if (pvCurtailed > 0.2) {
          scenarioLabel = "Nắng mạnh — PV cấp tải & cắt bám tải phần dư";
          explanation = `PV cấp thẳng ${directPvToLoad.toFixed(1)} kW cho tải; phần nắng dư ${pvCurtailed.toFixed(1)} kW bị biến tần cắt giảm bám tải (Zero-Export) do không có pin lưu trữ.`;
        } else {
          scenarioLabel = "Ban ngày — PV cấp trực tiếp + Lưới EVN bù thiếu";
          explanation = `Điện mặt trời cấp trực tiếp ${directPvToLoad.toFixed(1)} kW và lưới EVN tự động bù thêm ${gridImport.toFixed(1)} kW còn thiếu.`;
        }
      }
    } else if (mode === "hybrid") {
      const availableBattKwh = Math.max(0, battKwh - minSocKwh);
      const maxDeliverableFromBatt = Math.min(availableBattKwh * 0.94, maxBattPowerKw);
      const totalCapability = pvPotential + maxDeliverableFromBatt;

      if (blackout) {
        if (loadDemand > totalCapability + 0.05) {
          pvActual = 0;
          pvCurtailed = pvPotential;
          directPvToLoad = 0;
          batteryDischarge = 0;
          loadServed = 0;
          unmetLoad = loadDemand;
          powerLost = true;
          offReason = availableBattKwh <= 0.15 ? "battery_depleted" : "overload_or_low_solar";
          scenarioLabel =
            offReason === "battery_depleted"
              ? "Mất điện lưới & CẠN PIN — Ngắt OFF toàn bộ"
              : "Mất điện lưới & QUÁ TẢI — Ngắt bảo vệ OFF";
          explanation =
            offReason === "battery_depleted"
              ? `Lưới EVN mất điện trong khi pin ${batteryCap} kWh đã chạm ngưỡng cạn 12% và nắng không đủ (${pvPotential.toFixed(1)} kW < tải ${loadDemand.toFixed(1)} kW). Hệ thống ngắt OFF — cần nâng dung lượng pin lưu trữ.`
              : `Lưới EVN mất điện, tải đang dùng (${loadDemand.toFixed(1)} kW) lớn hơn tổng công suất nắng (${pvPotential.toFixed(1)} kW) + khả năng xả pin (${maxDeliverableFromBatt.toFixed(1)} kW) nên biến tần ngắt bảo vệ quá tải (OFF toàn bộ).`;
        } else {
          directPvToLoad = Math.min(pvPotential, loadDemand);
          const surplus = Math.max(0, pvPotential - directPvToLoad);
          const deficit = Math.max(0, loadDemand - directPvToLoad);

          if (surplus > 0 && battKwh < batteryCap) {
            const room = batteryCap - battKwh;
            pvToBattery = Math.min(surplus, room / 0.94, maxBattPowerKw);
            battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
          }
          if (deficit > 0) {
            batteryDischarge = deficit;
            battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
          }
          pvActual = directPvToLoad + pvToBattery;
          pvCurtailed = Math.max(0, pvPotential - pvActual);
          gridImport = 0;
          loadServed = loadDemand;
          scenarioLabel = "Mất điện lưới — UPS Hybrid cấp điện liên tục (<10ms)";
          explanation =
            pvPotential > 0.2
              ? `Lưới EVN đang mất điện nhưng hệ Hybrid tự chuyển sang UPS <10ms: PV (${pvActual.toFixed(1)} kW) + Pin Lithium (${Math.round((battKwh / batteryCap) * 100)}%) cấp đủ ${loadDemand.toFixed(1)} kW tải, không gián đoạn.`
              : `Lưới EVN mất điện buổi tối: Pin Lithium xả ${batteryDischarge.toFixed(1)} kW (còn ${Math.round((battKwh / batteryCap) * 100)}%) nuôi liên tục tủ lạnh, Wi-Fi, camera, điều hòa.`;
        }
      } else {
        directPvToLoad = Math.min(pvPotential, loadDemand);
        const surplus = Math.max(0, pvPotential - directPvToLoad);
        const deficit = Math.max(0, loadDemand - directPvToLoad);

        if (surplus > 0 && battKwh < batteryCap) {
          const room = batteryCap - battKwh;
          pvToBattery = Math.min(surplus, room / 0.94, maxBattPowerKw);
          battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
        }
        pvActual = directPvToLoad + pvToBattery;
        pvCurtailed = Math.max(0, pvPotential - pvActual);

        if (deficit > 0) {
          const avail = Math.max(0, battKwh - minSocKwh);
          batteryDischarge = Math.min(deficit, avail * 0.94, maxBattPowerKw);
          battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
          gridImport = Math.max(0, deficit - batteryDischarge);
        }
        loadServed = loadDemand;

        if (pvToBattery > 0.12) {
          scenarioLabel = "Ban ngày — PV cấp tải & SẠC PIN lưu trữ";
          explanation = `Tấm pin phát ${pvActual.toFixed(1)} kW: cấp thẳng ${directPvToLoad.toFixed(1)} kW cho tải và nạp ${pvToBattery.toFixed(1)} kW vào Pin Lithium (SOC ${Math.round((battKwh / batteryCap) * 100)}%).`;
        } else if (batteryDischarge > 0.12 && gridImport <= 0.05) {
          scenarioLabel = "Tối cao điểm — XẢ PIN Lithium dùng 0đ lưới EVN";
          explanation = `Pin Lithium xả ${batteryDischarge.toFixed(1)} kW cấp đủ tải (còn ${Math.round((battKwh / batteryCap) * 100)}% pin), gần như không mua điện EVN.`;
        } else if (batteryDischarge > 0.12 && gridImport > 0.05) {
          scenarioLabel = "Pin xả kết hợp Lưới EVN bù thiếu";
          explanation = `Pin xả hỗ trợ ${batteryDischarge.toFixed(1)} kW, phần thiếu ${gridImport.toFixed(1)} kW được lưới EVN bù mượt mà.`;
        } else {
          scenarioLabel = "Ban đêm — Pin ở ngưỡng bảo vệ, dùng Lưới EVN";
          explanation = `Pin giữ mức bảo vệ ${Math.round((battKwh / batteryCap) * 100)}%, lưới EVN cấp ${gridImport.toFixed(1)} kW cho tải.`;
        }
      }
    } else {
      // OFF-GRID: Không đấu lưới EVN
      const availableBattKwh = Math.max(0, battKwh - minSocKwh);
      const maxDeliverableFromBatt = Math.min(availableBattKwh * 0.94, maxBattPowerKw);
      const totalCapability = pvPotential + maxDeliverableFromBatt;

      if (loadDemand > totalCapability + 0.05) {
        directPvToLoad = 0;
        batteryDischarge = 0;
        loadServed = 0;
        unmetLoad = loadDemand;
        powerLost = true;
        if (pvPotential > 0.2 && battKwh < batteryCap) {
          const room = batteryCap - battKwh;
          pvToBattery = Math.min(pvPotential * 0.65, room / 0.94, maxBattPowerKw);
          battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
          pvActual = pvToBattery;
          pvCurtailed = Math.max(0, pvPotential - pvActual);
        } else {
          pvActual = 0;
          pvCurtailed = pvPotential;
        }
        offReason = availableBattKwh <= 0.15 ? "battery_depleted" : "overload_or_low_solar";
        scenarioLabel =
          offReason === "battery_depleted"
            ? "Off-Grid CẠN PIN ban đêm — Thiết bị ngừng hoạt động (OFF)"
            : "Off-Grid QUÁ TẢI so với nắng & pin — Ngắt bảo vệ (OFF)";
        explanation =
          offReason === "battery_depleted"
            ? `Hệ Độc lập không có lưới EVN dự phòng: Pin ${batteryCap} kWh đã cạn về ngưỡng 12% vào ban đêm nên toàn bộ thiết bị trong nhà bị OFF. Đề xuất nâng dung lượng pin theo tải ban đêm!`
            : `Tải (${loadDemand.toFixed(1)} kW) vượt quá tổng công suất nắng (${pvPotential.toFixed(1)} kW) + khả năng xả pin (${maxDeliverableFromBatt.toFixed(1)} kW) nên hệ thống ngắt bảo vệ (OFF toàn bộ).`;
      } else {
        directPvToLoad = Math.min(pvPotential, loadDemand);
        const surplus = Math.max(0, pvPotential - directPvToLoad);
        const deficit = Math.max(0, loadDemand - directPvToLoad);

        if (surplus > 0 && battKwh < batteryCap) {
          const room = batteryCap - battKwh;
          pvToBattery = Math.min(surplus, room / 0.94, maxBattPowerKw);
          battKwh = Math.min(batteryCap, battKwh + pvToBattery * 0.94);
        }
        if (deficit > 0) {
          batteryDischarge = deficit;
          battKwh = Math.max(minSocKwh, battKwh - batteryDischarge / 0.94);
        }
        pvActual = directPvToLoad + pvToBattery;
        pvCurtailed = Math.max(0, pvPotential - pvActual);
        gridImport = 0;
        loadServed = loadDemand;

        scenarioLabel =
          pvToBattery > 0.12
            ? "Độc lập ban ngày — PV cấp tải & nạp đầy Pin lưu trữ"
            : "Độc lập ban đêm — 100% Pin Lithium tự nuôi tải";
        explanation =
          pvToBattery > 0.12
            ? `Không cần lưới EVN: PV cấp tải ${directPvToLoad.toFixed(1)} kW và nạp ${pvToBattery.toFixed(1)} kW vào cụm pin ${batteryCap} kWh (SOC ${Math.round((battKwh / batteryCap) * 100)}%).`
            : `Hệ Off-Grid tự chủ ban đêm: Pin Lithium xả ${batteryDischarge.toFixed(1)} kW nuôi toàn bộ nhà/trang trại (SOC còn ${Math.round((battKwh / batteryCap) * 100)}%).`;
      }
    }

    hours.push({
      hour: h,
      pvPotentialKw: pvPotential,
      pvActualKw: Number(pvActual.toFixed(2)),
      loadDemandKw: loadDemand,
      loadServedKw: Number(loadServed.toFixed(2)),
      directPvToLoadKw: Number(directPvToLoad.toFixed(2)),
      pvToBatteryKw: Number(pvToBattery.toFixed(2)),
      pvCurtailedKw: Number(pvCurtailed.toFixed(2)),
      batteryDischargeKw: Number(batteryDischarge.toFixed(2)),
      batteryPowerKw: Number(Math.max(pvToBattery, batteryDischarge).toFixed(2)),
      gridImportKw: Number(gridImport.toFixed(2)),
      unmetLoadKw: Number(unmetLoad.toFixed(2)),
      socPct: batteryCap > 0 ? Math.round((battKwh / batteryCap) * 100) : 0,
      isBlackout: blackout,
      powerLost,
      offReason,
      scenarioLabel,
      explanation,
    });
  }

  return { hours, endBattKwh: battKwh };
}

export function simulateSolar24h(rawConfig: SimulationConfig): SimulationSummary {
  const pvKwp = Math.max(2, rawConfig.pvKwp);
  const mode = rawConfig.mode;
  const batteryKwh = mode === "ongrid" ? 0 : Math.max(0, rawConfig.batteryKwh);
  const daytimePct = Math.min(80, Math.max(20, rawConfig.daytimePct));
  const dailyLoadKwh = rawConfig.dailyLoadKwh ?? Number((pvKwp * 4.3).toFixed(1));
  const blackoutWindow = rawConfig.blackoutWindow ?? "none";

  const loadProfile = build24hLoadProfile(dailyLoadKwh, daytimePct);

  // Chạy 2 chu kỳ để pin lúc 00:00 liên tục tự nhiên từ 23:00 ngày hôm trước
  const warmup = run24hPass(mode, pvKwp, batteryKwh, loadProfile, blackoutWindow, batteryKwh * 0.45);
  const { hours } = run24hPass(mode, pvKwp, batteryKwh, loadProfile, blackoutWindow, warmup.endBattKwh);

  const totalPvPotential = hours.reduce((s, r) => s + r.pvPotentialKw, 0);
  const totalDirectPvKwh = hours.reduce((s, r) => s + r.directPvToLoadKw, 0);
  const totalPvToBatt = hours.reduce((s, r) => s + r.pvToBatteryKw, 0);
  const totalBatteryDischargeKwh = hours.reduce((s, r) => s + r.batteryDischargeKw, 0);
  const totalGridImportKwh = hours.reduce((s, r) => s + r.gridImportKw, 0);
  const totalUnmetKwh = hours.reduce((s, r) => s + r.unmetLoadKw, 0);
  const totalLoadDemand = hours.reduce((s, r) => s + r.loadDemandKw, 0);
  const nightDemandKwh = hours
    .filter((r) => r.hour >= 18 || r.hour <= 5)
    .reduce((s, r) => s + r.loadDemandKw, 0);
  const outageHoursCount = hours.filter((r) => r.powerLost).length;

  const totalPvUsed = totalDirectPvKwh + totalPvToBatt;
  const utilizationPct = totalPvPotential > 0 ? Math.min(99, Math.round((totalPvUsed / totalPvPotential) * 100)) : 0;
  const savedKwh = totalDirectPvKwh + totalBatteryDischargeKwh;
  const autonomyPct = totalLoadDemand > 0 ? Math.min(99, Math.round((savedKwh / totalLoadDemand) * 100)) : 0;

  const effectiveTariff = daytimePct >= 55 ? 3650 : 3350;
  const dailySavingsVnd = Math.round(savedKwh * effectiveTariff);

  const rawRec = nightDemandKwh / 0.82;
  const recommendedBatteryKwh = SIM_BATTERY_PRESETS.find((c) => c >= rawRec) ?? 45;

  const peakKw = Math.max(
    1,
    ...hours.map((h) => Math.max(h.pvPotentialKw, h.loadDemandKw, h.gridImportKw, h.batteryDischargeKw)),
  );

  return {
    config: { mode, pvKwp, batteryKwh, daytimePct, dailyLoadKwh, blackoutWindow },
    hours,
    totalPvPotential: Number(totalPvPotential.toFixed(1)),
    totalPvUsed: Number(totalPvUsed.toFixed(1)),
    totalLoadDemand: Number(totalLoadDemand.toFixed(1)),
    totalDirectPvKwh: Number(totalDirectPvKwh.toFixed(1)),
    totalBatteryDischargeKwh: Number(totalBatteryDischargeKwh.toFixed(1)),
    totalGridImportKwh: Number(totalGridImportKwh.toFixed(1)),
    totalUnmetKwh: Number(totalUnmetKwh.toFixed(1)),
    nightDemandKwh: Number(nightDemandKwh.toFixed(1)),
    utilizationPct,
    autonomyPct,
    dailySavingsVnd,
    outageHoursCount,
    recommendedBatteryKwh,
    peakKw: Number(peakKw.toFixed(1)),
  };
}

/**
 * Tạo chuỗi SVG biểu đồ hoạt động 24 giờ sắc nét, in màu chuẩn xác (4 đường: PV, Pin lưu trữ, Lưới EVN, Tải tiêu thụ)
 * dùng để nhúng trực tiếp vào Báo giá PDF xuất từ Công cụ ước tính nhanh.
 */
export function renderSimulationSvgHtml(config: SimulationConfig): string {
  const sim = simulateSolar24h(config);
  const W = 740;
  const H = 250;
  const padL = 44;
  const padR = 18;
  const padT = 24;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxY = Math.max(3, Math.ceil(sim.peakKw * 1.18));

  const xAt = (h: number) => padL + (h / 23) * plotW;
  const yAt = (kw: number) => padT + plotH - (Math.min(Math.max(kw, 0), maxY) / maxY) * plotH;

  const lineOf = (getter: (pt: HourlyState) => number) =>
    sim.hours.map((pt, i) => `${i === 0 ? "M" : "L"} ${xAt(pt.hour).toFixed(1)} ${yAt(getter(pt)).toFixed(1)}`).join(" ");

  const areaOf = (getter: (pt: HourlyState) => number) =>
    `M ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} ` +
    sim.hours.map((pt) => `L ${xAt(pt.hour).toFixed(1)} ${yAt(getter(pt)).toFixed(1)}`).join(" ") +
    ` L ${xAt(23).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Number((maxY * f).toFixed(1)));
  const yGrid = yTicks
    .map((v) => {
      const y = yAt(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1" />
      <text x="${padL - 7}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="10">${v}</text>`;
    })
    .join("");

  const xTicks = [0, 4, 8, 12, 16, 20, 23]
    .map(
      (h) =>
        `<text x="${xAt(h).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#475569" font-size="10" font-weight="600">${h === 23 ? "24h" : `${h}h`}</text>`,
    )
    .join("");

  const pvLine = lineOf((pt) => pt.pvPotentialKw);
  const directPvArea = areaOf((pt) => pt.directPvToLoadKw);
  const battLine = lineOf((pt) => pt.batteryDischargeKw);
  const battArea = areaOf((pt) => pt.batteryDischargeKw);
  const gridLine = lineOf((pt) => pt.gridImportKw);
  const gridArea = areaOf((pt) => pt.gridImportKw);
  const loadLine = lineOf((pt) => pt.loadDemandKw);

  return `
  <div style="border:1px solid #d9e2f0;border-radius:10px;padding:12px 14px;background:#ffffff;margin-top:12px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <strong style="font-size:13px;color:#1e2b7a;">BIỂU ĐỒ MÔ PHỎNG HOẠT ĐỘNG 24 GIỜ (${sim.config.pvKwp} kWp${sim.config.batteryKwh > 0 ? ` + Pin ${sim.config.batteryKwh} kWh` : " Hòa lưới bám tải"} • Ban ngày ${sim.config.daytimePct}%)</strong>
      <span style="font-size:11px;color:#047857;font-weight:700;">Tận dụng ~${sim.utilizationPct}% PV • Tự chủ ~${sim.autonomyPct}% tải</span>
    </div>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
      <rect x="${xAt(18).toFixed(1)}" y="${padT}" width="${(xAt(22) - xAt(18)).toFixed(1)}" height="${plotH}" fill="#f8fafc" />
      ${yGrid}
      <text x="12" y="${padT - 8}" fill="#64748b" font-size="10" font-weight="700">kW</text>
      <path d="${gridArea}" fill="#8b5cf6" fill-opacity="0.16" />
      ${sim.config.batteryKwh > 0 ? `<path d="${battArea}" fill="#10b981" fill-opacity="0.22" />` : ""}
      <path d="${directPvArea}" fill="#f59e0b" fill-opacity="0.26" />
      <path d="${gridLine}" fill="none" stroke="#7c3aed" stroke-width="2" />
      ${sim.config.batteryKwh > 0 ? `<path d="${battLine}" fill="none" stroke="#059669" stroke-width="2.2" />` : ""}
      <path d="${pvLine}" fill="none" stroke="#ea580c" stroke-width="2.5" />
      <path d="${loadLine}" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="6 4" />
      ${xTicks}
    </svg>
    <div style="display:flex;flex-wrap:wrap;gap:14px;font-size:11px;color:#334155;margin-top:6px;padding-top:6px;border-top:1px dashed #e2e8f0;">
      <span><strong style="color:#ea580c;">━━</strong> Pin mặt trời PV (~${sim.totalPvPotential} kWh/ngày)</span>
      ${sim.config.batteryKwh > 0 ? `<span><strong style="color:#059669;">━━</strong> Pin lưu trữ xả (~${sim.totalBatteryDischargeKwh} kWh/ngày)</span>` : ""}
      <span><strong style="color:#7c3aed;">━━</strong> Điện lấy từ lưới EVN (~${sim.totalGridImportKwh} kWh/ngày)</span>
      <span><strong style="color:#1d4ed8;">┅┅</strong> Công suất tải tiêu thụ (~${sim.totalLoadDemand} kWh/ngày)</span>
    </div>
  </div>`;
}
