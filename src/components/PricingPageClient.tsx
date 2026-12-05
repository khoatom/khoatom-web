"use client";

import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import type { ComparisonRow, PricingPackage } from "@prisma/client";
import { parseLines } from "@/lib/parse";
import { cn } from "@/lib/utils";

function normalizeFeatureText(line: string) {
  // Chống lỗi đơn vị phổ biến: "Lưu trữ 5kWp" -> "Lưu trữ 5 kWh"
  return line.replace(/(lưu\s*trữ\s*\d+(?:[.,]\d+)?\s*)kWp/gi, "$1kWh");
}

export function PricingPageClient({
  packages,
  comparisonRows,
}: {
  packages: PricingPackage[];
  comparisonRows: ComparisonRow[];
}) {
  function scrollToEstimator() {
    const el = document.getElementById("uoc-tinh-nhanh");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div className="mb-5">
        <h2 className="text-xl font-black text-khoatom-blue md:text-2xl">
          Các gói lắp đặt điện mặt trời trọn gói
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Đã bao gồm khảo sát, thiết kế, vật tư chính hãng, thi công hoàn thiện và giám sát online 24/7.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {packages.map((pkg) => (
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
            <div className="relative mb-3 h-24 overflow-hidden rounded-lg bg-gradient-to-br from-amber-100 to-blue-100">
              {pkg.imageUrl && (
                <Image
                  src={pkg.imageUrl}
                  alt={pkg.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 260px"
                  className="object-cover"
                />
              )}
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

      <div className="mt-10">
        <h2 className="text-lg font-black text-khoatom-blue md:text-xl">
          Bảng so sánh nhanh 3 phân khúc phổ biến
        </h2>
        <p className="mt-1 mb-4 text-xs text-gray-500">
          Mức giá tham khảo theo cấu hình cơ bản (hòa lưới bám tải / hybrid tiêu chuẩn); đơn giá thực tế phụ thuộc loại mái, hệ pin lưu trữ và thiết bị lựa chọn.
        </p>
        <div className="overflow-x-auto rounded-xl border">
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
              {comparisonRows.map((row, i) => (
                <tr key={row.id} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                  <td className="p-3 font-medium">{row.category}</td>
                  <td className="p-3 text-center">{normalizeFeatureText(row.col1)}</td>
                  <td className="p-3 text-center">{normalizeFeatureText(row.col2)}</td>
                  <td className={cn("p-3 text-center", row.category.toLowerCase().includes("giá") && "font-black text-khoatom-red")}>
                    {normalizeFeatureText(row.col3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
