"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone, QrCode, ShieldCheck, X } from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { GOOGLE_MAPS_URL } from "@/lib/maps";
import { KHOATOM_SUPPORT_ADVISORS, type SupportAdvisor } from "@/lib/support-contacts";

export function ContactBox({
  settings,
  title = "HỖ TRỢ KỸ THUẬT & TƯ VẤN ONLINE",
}: {
  settings: SiteSettings;
  title?: string;
}) {
  const [zoomAdvisor, setZoomAdvisor] = useState<SupportAdvisor | null>(null);

  return (
    <>
      <div className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/80 to-white p-5 shadow-sm sm:p-6">
        <h3 className="mb-1 text-center text-sm font-black tracking-wide text-khoatom-blue uppercase">
          {title}
        </h3>
        <p className="mb-4 text-center text-[11px] text-slate-500">
          Gọi trực tiếp hoặc quét mã QR Zalo đội ngũ kỹ sư KHOATOM để được tư vấn &amp; hỗ trợ nhanh
        </p>

        {/* Danh sách 3 nhân sự hỗ trợ kỹ thuật & tư vấn online */}
        <div className="space-y-2.5">
          {KHOATOM_SUPPORT_ADVISORS.map((advisor) => (
            <div
              key={advisor.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white p-2.5 shadow-xs transition hover:border-blue-300"
            >
              <button
                type="button"
                onClick={() => setZoomAdvisor(advisor)}
                title={`Phóng to mã QR Zalo ${advisor.name}`}
                className="group relative shrink-0 cursor-pointer rounded-lg border border-blue-100 bg-white p-1 transition hover:border-[#0068FF] hover:shadow-xs"
              >
                <Image
                  src={advisor.qrImage}
                  alt={`QR Zalo ${advisor.name}`}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 object-contain"
                />
                <span className="sr-only">Phóng to QR Zalo {advisor.name}</span>
              </button>

              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-xs font-black text-slate-900 sm:text-sm">{advisor.name}</p>
                <p className="truncate text-[10px] font-medium text-slate-500">{advisor.role}</p>
                <a
                  href={`tel:${advisor.phoneDigits}`}
                  className="mt-0.5 inline-flex items-center gap-1 text-sm font-black text-khoatom-red hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  {advisor.phoneDisplay}
                </a>
              </div>

              <div className="flex shrink-0 flex-col gap-1">
                <a
                  href={advisor.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0068FF] px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-700"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden />
                  Zalo
                </a>
                <button
                  type="button"
                  onClick={() => setZoomAdvisor(advisor)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-700 transition hover:border-khoatom-blue hover:text-khoatom-blue"
                >
                  <QrCode className="h-3 w-3" aria-hidden />
                  Mở QR
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Thông tin trụ sở & email */}
        <div className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3.5 text-center">
          <p className="flex items-center justify-center gap-2 text-xs text-gray-600 sm:text-sm">
            <Mail className="h-4 w-4 text-khoatom-blue" aria-hidden />
            <a href={`mailto:${settings.email}`} className="hover:underline">
              {settings.email}
            </a>
          </p>
          <p className="text-xs text-gray-600">{settings.address}</p>
          <p className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-khoatom-blue">
            <ShieldCheck className="h-3.5 w-3.5 text-khoatom-green" aria-hidden />
            MST: 4500670190 • {settings.hours}
          </p>
          <div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-1 text-xs font-semibold text-khoatom-blue hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Xem trụ sở trên Google Maps
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox phóng to mã QR Zalo khi khách hàng nhấn vào */}
      {zoomAdvisor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Mã QR Zalo ${zoomAdvisor.name}`}
          onClick={() => setZoomAdvisor(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xs rounded-2xl bg-white p-6 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomAdvisor(null)}
              aria-label="Đóng mã QR"
              className="absolute top-3 right-3 rounded-full bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0068FF]">
              <QrCode className="h-3.5 w-3.5" aria-hidden />
              Quét mã QR Zalo
            </span>
            <h4 className="mt-2 text-base font-black text-slate-900">{zoomAdvisor.name}</h4>
            <p className="text-xs text-slate-500">{zoomAdvisor.role}</p>
            <div className="mx-auto mt-3 inline-block rounded-2xl border-2 border-blue-100 bg-white p-3 shadow-xs">
              <Image
                src={zoomAdvisor.qrImage}
                alt={`Mã QR Zalo ${zoomAdvisor.name} - ${zoomAdvisor.phoneDisplay}`}
                width={216}
                height={216}
                unoptimized
                className="h-52 w-52 object-contain"
              />
            </div>
            <p className="mt-3 text-base font-black text-khoatom-red">{zoomAdvisor.phoneDisplay}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={`tel:${zoomAdvisor.phoneDigits}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-khoatom-green px-3 py-2 text-xs font-bold text-white hover:bg-green-700"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                Gọi ngay
              </a>
              <a
                href={zoomAdvisor.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0068FF] px-3 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                Mở Zalo
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
