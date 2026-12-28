"use client";

import { useState } from "react";
import {
  Cpu,
  ExternalLink,
  Globe,
  Handshake,
  Languages,
  Pause,
  Play,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import {
  buildVietnameseUrl,
  EXTRA_BATTERY_BRANDS,
  INVERTER_BRANDS,
  PANEL_BRANDS,
  type BrandDirectoryItem,
} from "@/lib/brand-links";

function BrandChip({
  brand,
  selected,
  onSelect,
}: {
  brand: BrandDirectoryItem;
  selected: boolean;
  onSelect: (b: BrandDirectoryItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(brand)}
      title={`Nhấn để xem trang chủ chính hãng ${brand.name} (${brand.languageLabel})`}
      className={`mx-2 flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-2.5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md ${
        selected
          ? "border-khoatom-blue ring-2 ring-khoatom-blue/25 shadow-md"
          : "border-slate-200/90"
      }`}
    >
      <span
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black tracking-tight"
        style={{ backgroundColor: brand.badgeBg, color: brand.accent }}
        aria-hidden="true"
      >
        {brand.symbol}
      </span>
      <div className="leading-tight">
        <p
          className="flex items-center gap-1.5 text-sm font-black tracking-wide sm:text-base"
          style={{ color: brand.accent }}
        >
          <span>{brand.name}</span>
          <ExternalLink className="h-3 w-3 opacity-60" aria-hidden />
        </p>
        <p className="text-[10px] font-semibold text-slate-500">{brand.tagline}</p>
      </div>
    </button>
  );
}

export function PartnerLogosStrip() {
  const [selectedBrand, setSelectedBrand] = useState<BrandDirectoryItem | null>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const invertersLoop = [...INVERTER_BRANDS, ...INVERTER_BRANDS];
  const panelsLoop = [...PANEL_BRANDS, ...PANEL_BRANDS];
  const batteriesLoop = [...EXTRA_BATTERY_BRANDS, ...EXTRA_BATTERY_BRANDS];

  const handleSelect = (brand: BrandDirectoryItem) => {
    setSelectedBrand((prev) => (prev?.id === brand.id ? null : brand));
  };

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
            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 md:justify-start">
              <Languages className="h-3.5 w-3.5 text-khoatom-blue" aria-hidden />
              Nhấn vào từng hãng để xem trang chủ chính hãng (tự động dịch Tiếng Việt nếu web nước ngoài).
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-xs transition hover:border-khoatom-blue hover:text-khoatom-blue"
            >
              {marqueePaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden />
                  Chạy dải logo
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden />
                  Tạm dừng
                </>
              )}
            </button>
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
          <div
            className="animate-marquee-left"
            style={marqueePaused ? { animationPlayState: "paused" } : undefined}
          >
            {invertersLoop.map((b, idx) => (
              <BrandChip
                key={`${b.id}-${idx}`}
                brand={b}
                selected={selectedBrand?.id === b.id}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hàng 2: Solar Panel Brands Marquee */}
      <div className="marquee-wrap relative mb-4">
        <div className="mx-auto mb-2 flex max-w-7xl items-center gap-2 px-4 text-xs font-bold tracking-wider text-emerald-700 uppercase">
          <Sun className="h-3.5 w-3.5" aria-hidden />
          <span>Hãng Tấm pin Mặt trời (PV Modules Tier 1)</span>
        </div>
        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />
          <div
            className="animate-marquee-right"
            style={marqueePaused ? { animationPlayState: "paused" } : undefined}
          >
            {panelsLoop.map((b, idx) => (
              <BrandChip
                key={`${b.id}-${idx}`}
                brand={b}
                selected={selectedBrand?.id === b.id}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hàng 3: Battery / ESS Brands Marquee */}
      <div className="marquee-wrap relative">
        <div className="mx-auto mb-2 flex max-w-7xl items-center gap-2 px-4 text-xs font-bold tracking-wider text-orange-700 uppercase">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
          <span>Hãng Pin lưu trữ Lithium (ESS Storage)</span>
        </div>
        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />
          <div
            className="animate-marquee-left"
            style={marqueePaused ? { animationPlayState: "paused" } : undefined}
          >
            {batteriesLoop.map((b, idx) => (
              <BrandChip
                key={`${b.id}-${idx}`}
                brand={b}
                selected={selectedBrand?.id === b.id}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Thẻ hiển thị link trang chủ chính hãng + tự động dịch Tiếng Việt khi chọn 1 hãng */}
      {selectedBrand && (
        <div className="mx-auto mt-6 max-w-4xl px-4">
          <div className="relative rounded-2xl border-2 border-blue-200 bg-white p-5 shadow-lg shadow-blue-950/5">
            <button
              type="button"
              onClick={() => setSelectedBrand(null)}
              aria-label="Đóng thông tin hãng"
              className="absolute top-3 right-3 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <span
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black shadow-xs"
                style={{ backgroundColor: selectedBrand.badgeBg, color: selectedBrand.accent }}
              >
                {selectedBrand.symbol}
              </span>

              <div className="min-w-0 flex-1 pr-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-black" style={{ color: selectedBrand.accent }}>
                    {selectedBrand.name}
                  </h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {selectedBrand.category === "inverter"
                      ? "Biến tần (Inverter)"
                      : selectedBrand.category === "battery"
                        ? "Pin lưu trữ (ESS)"
                        : "Tấm pin Tier 1"}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      selectedBrand.isNativeVi
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-blue-50 text-khoatom-blue"
                    }`}
                  >
                    <Languages className="h-3 w-3" aria-hidden />
                    {selectedBrand.languageLabel}
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {selectedBrand.highlight}
                </p>

                <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-khoatom-green" aria-hidden />
                  <span>{selectedBrand.warrantyNote}</span>
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildVietnameseUrl(selectedBrand.officialUrl, selectedBrand.isNativeVi)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-khoatom-navy sm:text-sm"
                  >
                    <Globe className="h-4 w-4" aria-hidden />
                    {selectedBrand.isNativeVi
                      ? `Mở trang chủ ${selectedBrand.name} (Tiếng Việt)`
                      : `Mở trang chủ ${selectedBrand.name} (Tự dịch Tiếng Việt)`}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>

                  {!selectedBrand.isNativeVi && (
                    <a
                      href={selectedBrand.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-khoatom-blue hover:text-khoatom-blue"
                    >
                      Trang gốc (EN)
                      <ExternalLink className="h-3 w-3" aria-hidden />
                    </a>
                  )}

                  <span className="truncate text-[11px] font-medium text-slate-400">
                    {selectedBrand.officialUrl}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
