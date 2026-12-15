"use client";

import { useMemo, useState } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ExternalLink,
  MessageCircle,
  Phone,
  PowerOff,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sun,
} from "lucide-react";
import {
  EMERGENCY_SHUTDOWN_STEPS,
  INVERTER_ERROR_CODES,
  PANEL_SURFACE_ANOMALIES,
  SAFETY_GOLDEN_RULES,
  type FaultSeverity,
  type InverterBrandKey,
} from "@/lib/maintenance-guide-data";
import { KHOATOM_SUPPORT_ADVISORS } from "@/lib/support-contacts";

type GuideTab = "inverter" | "panels" | "safety";

const BRAND_FILTERS: InverterBrandKey[] = [
  "all",
  "Lumentree",
  "Deye",
  "Huawei",
  "Solis",
  "Sungrow",
  "Growatt / GoodWe",
];

function severityBadge(severity: FaultSeverity) {
  if (severity === "critical") {
    return {
      label: "Nguy hiểm • Ngắt nguồn / Gọi kỹ thuật",
      cls: "border-red-200 bg-red-50 text-red-700",
    };
  }
  if (severity === "medium") {
    return {
      label: "Trung bình • Cần kiểm tra",
      cls: "border-amber-200 bg-amber-50 text-amber-800",
    };
  }
  return {
    label: "Nhẹ • Thường tự phục hồi",
    cls: "border-emerald-200 bg-emerald-50 text-emerald-700",
  };
}

export function MaintenanceTroubleshootingGuide() {
  const [tab, setTab] = useState<GuideTab>("inverter");
  const [brandFilter, setBrandFilter] = useState<InverterBrandKey>("all");
  const [query, setQuery] = useState("");

  const filteredErrors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INVERTER_ERROR_CODES.filter((item) => {
      if (brandFilter !== "all" && item.brand !== brandFilter) return false;
      if (!q) return true;
      const hay = `${item.brand} ${item.code} ${item.title} ${item.category} ${item.cause} ${item.quickAction}`.toLowerCase();
      return hay.includes(q);
    });
  }, [brandFilter, query]);

  return (
    <section
      id="cam-nang-su-co"
      aria-labelledby="troubleshooting-heading"
      className="scroll-mt-24 border-t border-slate-200 bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <span className="section-eyebrow">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden />
            Cẩm nang kỹ thuật &amp; An toàn vận hành
          </span>
          <h2 id="troubleshooting-heading" className="section-title">
            Tra cứu Mã lỗi Inverter, Bất thường Tấm pin &amp; An toàn Ngắt nguồn
          </h2>
          <p className="section-subtitle">
            Tổng hợp các mã lỗi phổ biến theo hãng, dấu hiệu bất thường trên bề mặt tấm pin PV và quy trình ngắt
            nguồn khẩn cấp giúp chủ đầu tư xử lý an toàn trước khi kỹ sư KHOATOM hỗ trợ.
          </p>
        </div>

        {/* 3 Tab chuyên mục kỹ thuật */}
        <div
          role="tablist"
          aria-label="Chuyên mục tra cứu kỹ thuật bảo trì"
          className="mb-7 flex flex-wrap justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "inverter"}
            onClick={() => setTab("inverter")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition sm:px-5 sm:text-sm ${
              tab === "inverter"
                ? "bg-khoatom-blue text-white shadow-md"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue"
            }`}
          >
            <Cpu className="h-4 w-4" aria-hidden />
            Mã lỗi Inverter các hãng ({INVERTER_ERROR_CODES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "panels"}
            onClick={() => setTab("panels")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition sm:px-5 sm:text-sm ${
              tab === "panels"
                ? "bg-amber-600 text-white shadow-md"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-500 hover:text-amber-700"
            }`}
          >
            <Sun className="h-4 w-4" aria-hidden />
            Bất thường bề mặt Tấm pin ({PANEL_SURFACE_ANOMALIES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "safety"}
            onClick={() => setTab("safety")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition sm:px-5 sm:text-sm ${
              tab === "safety"
                ? "bg-khoatom-red text-white shadow-md"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-red hover:text-khoatom-red"
            }`}
          >
            <PowerOff className="h-4 w-4" aria-hidden />
            Ngắt nguồn khẩn cấp &amp; An toàn điện
          </button>
        </div>

        {/* TAB 1: MÃ LỖI INVERTER */}
        {tab === "inverter" && (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {BRAND_FILTERS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrandFilter(b)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      brandFilter === b
                        ? "bg-khoatom-blue text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue"
                    }`}
                  >
                    {b === "all" ? "Tất cả hãng" : b}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Tìm mã lỗi: E07, F56, 2061, rò đất..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-khoatom-blue focus:outline-none"
                  />
                </div>
                <a
                  href="https://lumentree.app/ma-loi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
                >
                  Full mã lỗi Lumentree
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>

            {filteredErrors.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                Không tìm thấy mã lỗi khớp với từ khóa &ldquo;{query}&rdquo;. Anh/chị hãy chụp ảnh màn hình Inverter và
                gửi ngay qua Zalo kỹ thuật KHOATOM bên dưới để được đọc lỗi miễn phí.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredErrors.map((err) => {
                  const sev = severityBadge(err.severity);
                  return (
                    <article
                      key={err.id}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-blue-300 hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-lg bg-khoatom-blue px-2.5 py-0.5 text-[11px] font-black text-white">
                            {err.brand}
                          </span>
                          <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-extrabold text-amber-300">
                            {err.code}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                            {err.category}
                          </span>
                        </div>
                        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${sev.cls}`}>
                          {sev.label}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-sm font-black text-slate-900">{err.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        <strong className="text-slate-800">Nguyên nhân:</strong> {err.cause}
                      </p>

                      <div className="mt-3 space-y-2 border-t border-slate-100 pt-2.5 text-xs">
                        <p className="rounded-xl bg-emerald-50/70 p-2.5 leading-relaxed text-emerald-950">
                          <strong className="text-emerald-800">Xử lý nhanh:</strong> {err.quickAction}
                        </p>
                        <p className="rounded-xl bg-amber-50/70 p-2.5 leading-relaxed text-amber-950">
                          <strong className="text-amber-800">Khi nào gọi KHOATOM:</strong> {err.whenCallTech}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BẤT THƯỜNG BỀ MẶT TẤM PIN */}
        {tab === "panels" && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PANEL_SURFACE_ANOMALIES.map((item) => {
              const sev = severityBadge(item.severity);
              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-amber-300 hover:shadow-md"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${sev.cls}`}>
                      {sev.label}
                    </span>
                    <AlertTriangle
                      className={`h-4 w-4 ${
                        item.severity === "critical"
                          ? "text-red-600"
                          : item.severity === "medium"
                            ? "text-amber-600"
                            : "text-emerald-600"
                      }`}
                      aria-hidden
                    />
                  </div>
                  <h3 className="text-sm font-black leading-snug text-slate-900">{item.title}</h3>
                  <div className="mt-2.5 flex-1 space-y-2 text-xs leading-relaxed text-slate-600">
                    <p>
                      <strong className="text-slate-800">Dấu hiệu:</strong> {item.symptom}
                    </p>
                    <p>
                      <strong className="text-red-700">Tác hại:</strong> {item.impact}
                    </p>
                    <p className="rounded-xl bg-blue-50/70 p-2.5 text-slate-800">
                      <strong className="text-khoatom-blue">Kiểm tra nhanh:</strong> {item.quickCheck}
                    </p>
                  </div>
                  <p className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 text-xs leading-relaxed text-emerald-950">
                    <strong className="text-emerald-800">Phương án xử lý:</strong> {item.remedy}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 3: NGẮT NGUỒN KHẨN CẤP & BIỆN PHÁP AN TOÀN */}
        {tab === "safety" && (
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-red-200 bg-gradient-to-br from-red-50/80 via-white to-amber-50/50 p-5 sm:p-6">
              <div className="mb-4 flex items-start gap-3">
                <div className="rounded-xl bg-khoatom-red p-2.5 text-white shadow-xs">
                  <AlertOctagon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="text-base font-black text-red-800 sm:text-lg">
                    Trình tự 4 bước NGẮT NGUỒN KHẨN CẤP chuẩn an toàn (Shutdown / LOTO)
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-700">
                    Áp dụng khi phát hiện mùi khét, tiếng nổ lách tách, lỗi rò đất (ISO Fault), mưa bão ngập nước hoặc
                    cần khởi động lại hệ thống.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {EMERGENCY_SHUTDOWN_STEPS.map((st) => (
                  <div key={st.step} className="rounded-xl border border-red-200/80 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-khoatom-red text-xs font-black text-white">
                        {st.step}
                      </span>
                      <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-red-700">
                        {st.badge}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-xs font-black leading-snug text-slate-900 sm:text-sm">{st.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-base font-black text-slate-900">
                <ShieldCheck className="h-5 w-5 text-khoatom-green" aria-hidden />
                6 Nguyên tắc vàng đảm bảo an toàn điện mặt trời tại nhà
              </h3>
              <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                {SAFETY_GOLDEN_RULES.map((rule) => (
                  <div
                    key={rule.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-khoatom-blue" aria-hidden />
                    <div>
                      <p className="text-xs font-black text-slate-900 sm:text-sm">{rule.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{rule.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Dải gọi & nhắn Zalo trực tiếp 3 kỹ sư hỗ trợ kỹ thuật KHOATOM */}
        <div className="mt-8 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50/90 via-white to-emerald-50/80 p-5">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-wide text-khoatom-blue uppercase">
                Hỗ trợ kỹ thuật Online • Khắc phục sự cố theo yêu cầu
              </p>
              <h3 className="mt-1 text-base font-black text-slate-900">
                Chụp màn hình mã lỗi Inverter hoặc ảnh tấm pin gửi ngay cho kỹ sư KHOATOM
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                KHOATOM bảo hành/bảo trì lắp đặt 02 năm, hỗ trợ bảo hành thiết bị theo NSX và nhận kiểm tra, sửa chữa
                theo yêu cầu (kể cả hệ thống do đơn vị khác lắp).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {KHOATOM_SUPPORT_ADVISORS.map((advisor) => (
                <div
                  key={advisor.id}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-xs"
                >
                  <div className="leading-tight">
                    <p className="text-[11px] font-black text-slate-900">{advisor.name}</p>
                    <a
                      href={`tel:${advisor.phoneDigits}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-khoatom-red hover:underline"
                    >
                      <Phone className="h-3 w-3" aria-hidden />
                      {advisor.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href={advisor.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0068FF] px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-700"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden />
                    Zalo
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
