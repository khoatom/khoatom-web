"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, Check, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import type { ComparisonRow, PricingPackage } from "@prisma/client";
import { parseLines } from "@/lib/parse";
import {
  BATTERY_ADDON_OPTIONS,
  EVN_QD_2892,
  VIETNAMSOLAR_ENTERPRISE_COMBOS,
  VIETNAMSOLAR_HYBRID_PACKAGES,
  VIETNAMSOLAR_ONGRID_PACKAGES,
  type PartnerPackageItem,
} from "@/lib/vietnamsolar-pricing";
import { cn } from "@/lib/utils";

type PartnerTab = "ongrid" | "hybrid" | "battery" | "enterprise" | "evn";

function normalizeFeatureText(line: string) {
  let out = line.replace(/(lưu\s*trữ\s*\d+(?:[.,]\d+)?\s*)kWp/gi, "$1kWh");
  if (/bảo hành\s+\d+/i.test(out) && !/nsx|nhà sản xuất|lắp đặt/i.test(out)) {
    out = `${out} (theo NSX)`;
  }
  return out;
}

function defaultPackageImage(index: number): string {
  const images = [
    "/hero.png",
    "/images/sectors/sector-rooftop-hybrid.jpg",
    "/images/sectors/sector-nmdmt.jpg",
  ];
  return images[index % images.length];
}

function PartnerPackageGrid({
  items,
  onSelect,
}: {
  items: PartnerPackageItem[];
  onSelect: () => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.name}
          className={cn(
            "relative flex flex-col rounded-2xl border bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md",
            item.popular ? "border-khoatom-green ring-2 ring-khoatom-green/25" : "border-slate-200",
          )}
        >
          {item.popular && (
            <span className="absolute -top-2.5 right-4 rounded-full bg-khoatom-green px-3 py-0.5 text-[11px] font-bold text-white shadow-xs">
              ĐỀ XUẤT 2026
            </span>
          )}
          <span className="mb-1 w-fit rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-khoatom-blue">
            {item.billRange}
          </span>
          <h3 className="text-base font-black text-slate-900">{item.name}</h3>
          <p className="mt-1 text-xs font-medium text-slate-500">
            {item.capacity} • {item.storage}
          </p>
          <p className="mt-2 text-xs font-bold text-khoatom-green">Tiết kiệm {item.savings}</p>
          <p className="mt-2 flex-1 rounded-xl bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-600">
            {item.equipment}
          </p>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <span className="text-lg font-black text-khoatom-red">{item.price}</span>
            <button
              type="button"
              onClick={onSelect}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-khoatom-blue transition hover:bg-khoatom-blue hover:text-white"
            >
              Ước tính <ArrowDown className="h-3 w-3" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export function PricingPageClient({
  packages,
  comparisonRows,
}: {
  packages: PricingPackage[];
  comparisonRows: ComparisonRow[];
}) {
  const [partnerTab, setPartnerTab] = useState<PartnerTab>("hybrid");

  function scrollToEstimator() {
    const el = document.getElementById("uoc-tinh-nhanh");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div className="mb-6 rounded-3xl border border-white/75 bg-white/90 p-5 shadow-lg backdrop-blur-md sm:p-6">
        <h2 className="text-xl font-black text-khoatom-blue md:text-2xl">
          Các gói lắp đặt điện mặt trời trọn gói KHOATOM
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Đã bao gồm khảo sát, thiết kế, vật tư chính hãng CO/CQ, bảo hành/bảo trì lắp đặt 02 năm và hỗ trợ bảo hành
          thiết bị theo Nhà sản xuất.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {packages.map((pkg, idx) => (
          <div
            key={pkg.id}
            className={cn(
              "relative flex flex-col rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md",
              pkg.popular && "border-khoatom-green ring-2 ring-khoatom-green/30",
            )}
          >
            {pkg.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-khoatom-green px-3 py-0.5 text-xs font-bold text-white">
                PHỔ BIẾN NHẤT
              </span>
            )}
            <div className="relative mb-3 h-28 overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={pkg.imageUrl || defaultPackageImage(idx)}
                alt={pkg.name}
                fill
                sizes="(max-width: 768px) 100vw, 260px"
                className="object-cover"
              />
            </div>
            <h3 className="font-black text-khoatom-blue">{pkg.name}</h3>
            <p className="text-sm text-gray-500">Công suất: {pkg.kwp}</p>
            <p className="mt-1 text-sm font-medium text-khoatom-green">Tiết kiệm {pkg.savings}</p>
            <ul className="mt-4 flex-1 space-y-1.5">
              {parseLines(pkg.features).map((f) => {
                const clean = normalizeFeatureText(f);
                return (
                  <li key={f} className="flex items-start gap-2 text-xs text-gray-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" />
                    <span>{clean}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t pt-3">
              <p className="text-xl font-black text-khoatom-red">{pkg.price}</p>
              <button
                type="button"
                onClick={scrollToEstimator}
                className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-khoatom-blue/30 bg-blue-50/70 px-3 py-2 text-xs font-bold text-khoatom-blue transition hover:bg-khoatom-blue hover:text-white"
              >
                Ước tính chi tiết gói này <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cam kết chính sách bảo hành & bảo trì minh bạch của KHOATOM */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 sm:grid-cols-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-khoatom-blue" aria-hidden />
          <div>
            <p className="text-xs font-extrabold text-slate-900">Bảo hành &amp; bảo trì lắp đặt 02 năm</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
              KHOATOM bảo hành trực tiếp hạng mục thi công, đấu nối tủ điện, khung giàn và bảo trì kỹ thuật 02 năm.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-khoatom-green" aria-hidden />
          <div>
            <p className="text-xs font-extrabold text-slate-900">Hỗ trợ bảo hành theo Nhà sản xuất</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
              Thiết bị chính hãng CO/CQ (tấm pin, Inverter, pin Lithium) bảo hành theo hãng; KHOATOM hỗ trợ thủ tục &amp; đổi trả.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden />
          <div>
            <p className="text-xs font-extrabold text-slate-900">Kiểm tra &amp; sửa chữa theo yêu cầu</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
              Chủ động kiểm tra, vệ sinh tấm pin, khắc phục sự cố và nâng cấp hệ thống linh hoạt theo yêu cầu khách hàng.
            </p>
          </div>
        </div>
      </div>

      {/* Bảng giá niêm yết 2026 theo đối tác Vietnam Solar + Biểu giá điện mới EVN QĐ 2892/QĐ-BCT */}
      <div className="mt-12 rounded-3xl border border-white/75 bg-white/95 p-5 shadow-lg backdrop-blur-md sm:p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-[11px] font-bold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              Đối tác chiến lược Vietnam Solar &amp; CoCo Solar • Biểu giá EVN 2026
            </span>
            <h2 className="mt-2 text-lg font-black text-slate-900 md:text-xl">
              Bảng giá lắp đặt trọn gói 2026 &amp; Biểu giá điện QĐ 2892/QĐ-BCT
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Tham chiếu niêm yết 2026 từ đối tác{" "}
              <a
                href="https://vietnamsolar.vn/lap-dat-dien-mat-troi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-bold text-khoatom-blue underline"
              >
                vietnamsolar.vn <ExternalLink className="h-3 w-3" />
              </a>{" "}
              &amp;{" "}
              <a
                href="https://cocosolar.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-bold text-khoatom-blue underline"
              >
                cocosolar.vn <ExternalLink className="h-3 w-3" />
              </a>{" "}
              cùng biểu giá điện EVN hiệu lực từ <strong>{EVN_QD_2892.effectiveDate}</strong>.
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-2" role="tablist">
          {(
            [
              ["hybrid", "Hybrid Lưu trữ (5–30 kWp)"],
              ["battery", "Tùy chọn Pin Lithium (5–30 kWh)"],
              ["ongrid", "Hòa lưới (5–20 kWp)"],
              ["enterprise", "Combo Nhà xưởng (57–200 kWp)"],
              ["evn", "Biểu giá EVN QĐ 2892"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={partnerTab === key}
              onClick={() => setPartnerTab(key)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                partnerTab === key
                  ? "bg-khoatom-blue text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {partnerTab === "hybrid" && (
          <PartnerPackageGrid items={VIETNAMSOLAR_HYBRID_PACKAGES} onSelect={scrollToEstimator} />
        )}
        {partnerTab === "battery" && (
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-xs leading-relaxed text-slate-600">
              Giá pin lưu trữ thay đổi theo từng thời điểm, thương hiệu (BYD, Deye, Huawei, Lumentree, LVTOPSUN, SolaX…) và chính sách bảo hành 5–10 năm. Chọn dung lượng pin ở <strong>Công cụ ước tính nhanh</strong> bên cạnh để xem tổng đầu tư trọn gói dự kiến hoặc liên hệ KHOATOM để nhận báo giá chính xác theo hãng.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[540px] text-xs">
                <thead className="bg-khoatom-blue text-white">
                  <tr>
                    <th className="p-2.5 text-left">Dung lượng pin</th>
                    <th className="p-2.5 text-left">Tương thích Inverter</th>
                    <th className="p-2.5 text-left">Khả năng dự phòng</th>
                    <th className="p-2.5 text-right">Báo giá</th>
                  </tr>
                </thead>
                <tbody>
                  {BATTERY_ADDON_OPTIONS.map((b, i) => (
                    <tr key={b.kwh} className={b.popular ? "bg-emerald-50/70" : i % 2 ? "bg-slate-50/60" : "bg-white"}>
                      <td className="border-t p-2.5 font-bold text-slate-900">
                        {b.label}
                        {b.popular && (
                          <span className="ml-1.5 rounded-full bg-khoatom-green px-2 py-0.5 text-[10px] text-white">
                            Phổ biến
                          </span>
                        )}
                      </td>
                      <td className="border-t p-2.5 text-slate-600">{b.compatibleInverter}</td>
                      <td className="border-t p-2.5 text-slate-600">{b.backupNote}</td>
                      <td className="border-t p-2.5 text-right font-black text-khoatom-red whitespace-nowrap">
                        {b.turnkeyPrice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {partnerTab === "ongrid" && (
          <PartnerPackageGrid items={VIETNAMSOLAR_ONGRID_PACKAGES} onSelect={scrollToEstimator} />
        )}
        {partnerTab === "enterprise" && (
          <PartnerPackageGrid items={VIETNAMSOLAR_ENTERPRISE_COMBOS} onSelect={scrollToEstimator} />
        )}
        {partnerTab === "evn" && (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <p className="flex items-center gap-1.5 text-sm font-black text-khoatom-blue">
                <FileText className="h-4 w-4" aria-hidden />
                Quyết định {EVN_QD_2892.decisionNumber} (hiệu lực {EVN_QD_2892.effectiveDate})
              </p>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                Giá bình quân: 2.159,9037 đ/kWh (chưa VAT 8%)
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-xs font-black tracking-wide text-slate-700 uppercase">
                  1. Giá bán lẻ điện sinh hoạt (5 bậc mới)
                </h3>
                <table className="w-full overflow-hidden rounded-lg border text-xs">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="p-2 text-left">Bậc thang</th>
                      <th className="p-2 text-right">Chưa VAT</th>
                      <th className="p-2 text-right">Gồm VAT 8%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EVN_QD_2892.residentialTiers.map((t, i) => (
                      <tr key={t.tier} className={i % 2 ? "bg-slate-50/70" : "bg-white"}>
                        <td className="border-t p-2 font-medium">{t.tier}</td>
                        <td className="border-t p-2 text-right tabular-nums">
                          {t.price.toLocaleString("vi-VN")} đ
                        </td>
                        <td className="border-t p-2 text-right font-bold text-khoatom-blue tabular-nums">
                          {Math.round(t.price * 1.08).toLocaleString("vi-VN")} đ
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="mb-2 text-xs font-black tracking-wide text-slate-700 uppercase">
                  2. Giá 3 khung giờ (Hạ áp ≤ 01 kV, chưa VAT)
                </h3>
                <table className="w-full overflow-hidden rounded-lg border text-xs">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="p-2 text-left">Nhóm khách hàng</th>
                      <th className="p-2 text-right">Bình thường</th>
                      <th className="p-2 text-right">Thấp điểm</th>
                      <th className="p-2 text-right">Cao điểm</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      <td className="border-t p-2 font-medium">Kinh doanh</td>
                      <td className="border-t p-2 text-right tabular-nums">3.089 đ</td>
                      <td className="border-t p-2 text-right tabular-nums">1.880 đ</td>
                      <td className="border-t p-2 text-right font-bold text-khoatom-red tabular-nums">5.313 đ</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="border-t p-2 font-medium">Sạc xe điện</td>
                      <td className="border-t p-2 text-right tabular-nums">2.700 đ</td>
                      <td className="border-t p-2 text-right tabular-nums">1.620 đ</td>
                      <td className="border-t p-2 text-right font-bold text-khoatom-red tabular-nums">4.212 đ</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="border-t p-2 font-medium">Sản xuất &amp; Lưu trú</td>
                      <td className="border-t p-2 text-right tabular-nums">1.966 đ</td>
                      <td className="border-t p-2 text-right tabular-nums">1.274 đ</td>
                      <td className="border-t p-2 text-right font-bold text-khoatom-red tabular-nums">3.586 đ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 rounded-3xl border border-white/75 bg-white/92 p-5 shadow-lg backdrop-blur-md sm:p-6">
        <h2 className="text-lg font-black text-khoatom-blue md:text-xl">
          Bảng so sánh nhanh 3 phân khúc phổ biến
        </h2>
        <p className="mt-1 mb-4 text-xs text-gray-600">
          Mức giá tham khảo theo cấu hình tiêu chuẩn; đơn giá thực tế phụ thuộc loại mái, hệ pin lưu trữ và thương hiệu thiết bị lựa chọn.
        </p>
        <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-khoatom-blue text-white">
                <th className="p-3 text-left">Hạng mục</th>
                <th className="p-3">Gói Cơ bản</th>
                <th className="p-3">Gói Tiêu chuẩn</th>
                <th className="p-3">Gói Cao cấp</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => {
                const isWarrantyRow = row.category.toLowerCase().includes("bảo hành");
                const formatCell = (val: string) => {
                  const base = normalizeFeatureText(val);
                  if (isWarrantyRow && !/nsx|nhà sản xuất|lắp đặt/i.test(base)) {
                    return `${base} (NSX) · LĐ 2 năm`;
                  }
                  return base;
                };
                return (
                  <tr key={row.id} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                    <td className="p-3 font-medium">{row.category}</td>
                    <td className="p-3 text-center">{formatCell(row.col1)}</td>
                    <td className="p-3 text-center">{formatCell(row.col2)}</td>
                    <td className={cn("p-3 text-center", row.category.toLowerCase().includes("giá") && "font-black text-khoatom-red")}>
                      {formatCell(row.col3)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
