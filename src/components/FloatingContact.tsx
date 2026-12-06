import Link from "next/link";
import { Calculator, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

export function FloatingContact({ settings }: { settings: SiteSettings }) {
  const p1 = settings.phone1.replace(/[^\d]/g, "");
  const p2 = settings.phone2.replace(/[^\d]/g, "");

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 print:hidden">
      <Link
        href="/bao-gia#uoc-tinh-nhanh"
        title="Ước tính chi phí điện mặt trời"
        className="flex items-center gap-2 rounded-full bg-khoatom-blue px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-khoatom-navy"
      >
        <Calculator className="h-4 w-4" />
        <span className="hidden sm:inline">Ước tính nhanh</span>
      </Link>
      <a
        href={`https://zalo.me/${p2}`}
        target="_blank"
        rel="noopener noreferrer"
        title={`Chat Zalo ${settings.phone2}`}
        className="flex items-center gap-2 rounded-full bg-[#0068FF] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-blue-600"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Chat Zalo</span>
      </a>
      <a
        href={`tel:${p1}`}
        title={`Gọi Hotline ${settings.phone1}`}
        className="flex items-center gap-2 rounded-full bg-khoatom-red px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-red-700"
      >
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">{settings.phone1}</span>
      </a>
    </div>
  );
}
