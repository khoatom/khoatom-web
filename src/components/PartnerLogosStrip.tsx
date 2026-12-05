import { Cpu, Handshake, Sun } from "lucide-react";

type BrandItem = {
  name: string;
  tagline: string;
  accent: string;
  badgeBg: string;
  symbol: string;
};

const INVERTER_BRANDS: BrandItem[] = [
  { name: "Deye", tagline: "Hybrid & On-grid", accent: "#0b4ea2", badgeBg: "#eff6ff", symbol: "DE" },
  { name: "Solis", tagline: "String & Hybrid", accent: "#ea580c", badgeBg: "#fff7ed", symbol: "SL" },
  { name: "SUNGROW", tagline: "Clean Power", accent: "#f97316", badgeBg: "#fff7ed", symbol: "SG" },
  { name: "HUAWEI", tagline: "FusionSolar", accent: "#dc2626", badgeBg: "#fef2f2", symbol: "HW" },
  { name: "Luxpower", tagline: "Smart Hybrid", accent: "#1d4ed8", badgeBg: "#eff6ff", symbol: "LP" },
  { name: "Growatt", tagline: "Smart Energy", accent: "#16a34a", badgeBg: "#f0fdf4", symbol: "GW" },
  { name: "SolaX Power", tagline: "X-Hybrid", accent: "#d97706", badgeBg: "#fffbeb", symbol: "SX" },
  { name: "Lumentree", tagline: "Hybrid Monitor", accent: "#059669", badgeBg: "#ecfdf5", symbol: "LT" },
  { name: "GOODWE", tagline: "Smart Inverter", accent: "#b91c1c", badgeBg: "#fef2f2", symbol: "GD" },
  { name: "SOFAR", tagline: "Solar & ESS", accent: "#0369a1", badgeBg: "#f0f9ff", symbol: "SF" },
];

const PANEL_BRANDS: BrandItem[] = [
  { name: "AIKO", tagline: "ABC N-Type", accent: "#1e3a8a", badgeBg: "#eff6ff", symbol: "AK" },
  { name: "Trina Solar", tagline: "Vertex N", accent: "#003da5", badgeBg: "#eff6ff", symbol: "TR" },
  { name: "SHARP", tagline: "Japan Quality", accent: "#e31e24", badgeBg: "#fef2f2", symbol: "SH" },
  { name: "LONGi", tagline: "Hi-MO X6 / 7", accent: "#b91c1c", badgeBg: "#fef2f2", symbol: "LG" },
  { name: "CanadianSolar", tagline: "TOPBiHiKu", accent: "#dc2626", badgeBg: "#fef2f2", symbol: "CS" },
  { name: "JA SOLAR", tagline: "DeepBlue 4.0", accent: "#0284c7", badgeBg: "#f0f9ff", symbol: "JA" },
  { name: "JinkoSolar", tagline: "Tiger Neo", accent: "#15803d", badgeBg: "#f0fdf4", symbol: "JK" },
];

function BrandChip({ brand }: { brand: BrandItem }) {
  return (
    <div className="mx-2 flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
      <span
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black tracking-tight"
        style={{ backgroundColor: brand.badgeBg, color: brand.accent }}
        aria-hidden="true"
      >
        {brand.symbol}
      </span>
      <div className="leading-tight">
        <p
          className="text-sm font-black tracking-wide sm:text-base"
          style={{ color: brand.accent }}
        >
          {brand.name}
        </p>
        <p className="text-[10px] font-semibold text-slate-500">{brand.tagline}</p>
      </div>
    </div>
  );
}

export function PartnerLogosStrip() {
  const invertersLoop = [...INVERTER_BRANDS, ...INVERTER_BRANDS];
  const panelsLoop = [...PANEL_BRANDS, ...PANEL_BRANDS];

  return (
    <section
      aria-labelledby="partners-heading"
      className="section-auto overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/60 to-white py-12"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-7 flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <div>
            <span className="section-eyebrow">
              <Handshake className="h-3.5 w-3.5" aria-hidden />
              Thiết bị chính hãng CO/CQ đầy đủ
            </span>
            <h2 id="partners-heading" className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
              Hệ sinh thái Inverter &amp; Tấm pin Mặt trời Tier 1
            </h2>
          </div>
          <a
            href="https://vietnamsolar.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-900 shadow-xs transition hover:border-emerald-400 hover:bg-emerald-100"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            Đối tác phân phối &amp; lắp đặt chính thức của Vietnam Solar
          </a>
        </div>
      </div>

      {/* Hàng 1: Inverter Brands Marquee */}
      <div className="marquee-wrap relative mb-4">
        <div className="mx-auto mb-2 flex max-w-7xl items-center gap-2 px-4 text-xs font-bold tracking-wider text-khoatom-blue uppercase">
          <Cpu className="h-3.5 w-3.5" aria-hidden />
          <span>Hãng Biến tần (Inverter) hòa lưới &amp; Hybrid</span>
        </div>
        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />
          <div className="animate-marquee-left">
            {invertersLoop.map((b, idx) => (
              <BrandChip key={`${b.name}-${idx}`} brand={b} />
            ))}
          </div>
        </div>
      </div>

      {/* Hàng 2: Solar Panel Brands Marquee */}
      <div className="marquee-wrap relative">
        <div className="mx-auto mb-2 flex max-w-7xl items-center gap-2 px-4 text-xs font-bold tracking-wider text-emerald-700 uppercase">
          <Sun className="h-3.5 w-3.5" aria-hidden />
          <span>Hãng Tấm pin Mặt trời (PV Modules Tier 1)</span>
        </div>
        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />
          <div className="animate-marquee-right">
            {panelsLoop.map((b, idx) => (
              <BrandChip key={`${b.name}-${idx}`} brand={b} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
