"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calculator, MessageCircle, Phone, QrCode, X } from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { KHOATOM_SUPPORT_ADVISORS } from "@/lib/support-contacts";

export function FloatingContact({ settings }: { settings: SiteSettings }) {
  const [openQr, setOpenQr] = useState(false);
  const p1 = settings.phone1.replace(/[^\d]/g, "");

  useEffect(() => {
    if (!openQr) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenQr(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openQr]);

  return (
    <>
      <div className="fixed right-3 bottom-20 z-40 flex flex-col items-end gap-2 print:hidden sm:right-4 sm:bottom-5">
        <Link
          href="/bao-gia#uoc-tinh-nhanh"
          title="Ước tính chi phí điện mặt trời"
          className="flex items-center gap-2 rounded-full bg-khoatom-blue px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-khoatom-navy"
        >
          <Calculator className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Ước tính nhanh</span>
        </Link>

        <button
          type="button"
          onClick={() => setOpenQr(true)}
          title="Quét mã QR Zalo & Gọi đội ngũ hỗ trợ kỹ thuật KHOATOM"
          className="flex cursor-pointer items-center gap-2 rounded-full bg-[#0068FF] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg ring-2 ring-white/80 transition hover:scale-105 hover:bg-blue-600"
        >
          <QrCode className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Zalo QR • Hỗ trợ (3)</span>
        </button>

        <a
          href={`tel:${p1}`}
          title={`Gọi Hotline ${settings.phone1}`}
          className="flex items-center gap-2 rounded-full bg-khoatom-red px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-red-700"
        >
          <Phone className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">{settings.phone1}</span>
        </a>
      </div>

      {openQr && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="zalo-qr-modal-title"
          onClick={() => setOpenQr(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs print:hidden sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={() => setOpenQr(false)}
              aria-label="Đóng cửa sổ hỗ trợ Zalo QR"
              className="absolute top-3.5 right-3.5 rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>

            <div className="pr-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#0068FF]">
                <QrCode className="h-3.5 w-3.5" aria-hidden />
                Hỗ trợ kỹ thuật &amp; Tư vấn Online 24/7
              </span>
              <h3 id="zalo-qr-modal-title" className="mt-2 text-lg font-black text-slate-900 sm:text-xl">
                Đội ngũ Kỹ sư Tư vấn &amp; Mã QR Zalo KHOATOM
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Quét mã QR bằng ứng dụng Zalo hoặc nhấn trực tiếp để gọi / nhắn tin tư vấn thiết kế, báo giá &amp;
                khắc phục kỹ thuật.
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {KHOATOM_SUPPORT_ADVISORS.map((advisor) => (
                <div
                  key={advisor.id}
                  className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-center shadow-xs transition hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <div className="rounded-xl border border-blue-100 bg-white p-2.5 shadow-xs">
                    <Image
                      src={advisor.qrImage}
                      alt={`Mã QR Zalo ${advisor.name} - ${advisor.phoneDisplay}`}
                      width={148}
                      height={148}
                      unoptimized
                      className="h-36 w-36 object-contain"
                    />
                  </div>
                  <p className="mt-3 text-sm font-black text-slate-900">{advisor.name}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">{advisor.role}</p>
                  <a
                    href={`tel:${advisor.phoneDigits}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-black text-khoatom-red hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden />
                    {advisor.phoneDisplay}
                  </a>
                  <div className="mt-3 grid w-full grid-cols-2 gap-1.5">
                    <a
                      href={`tel:${advisor.phoneDigits}`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg bg-khoatom-green px-2.5 py-2 text-[11px] font-bold text-white transition hover:bg-green-700"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden />
                      Gọi ngay
                    </a>
                    <a
                      href={advisor.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0068FF] px-2.5 py-2 text-[11px] font-bold text-white transition hover:bg-blue-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                      Chat Zalo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
