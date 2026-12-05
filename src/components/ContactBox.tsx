import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

function cleanDigits(phone: string) {
  return phone.replace(/[^\d]/g, "");
}

export function ContactBox({ settings, title = "LIÊN HỆ TƯ VẤN MIỄN PHÍ" }: { settings: SiteSettings; title?: string }) {
  const phone1Clean = cleanDigits(settings.phone1);
  const phone2Clean = cleanDigits(settings.phone2);

  return (
    <div className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/80 to-white p-6 shadow-sm">
      <h3 className="mb-4 text-center text-sm font-black uppercase tracking-wide text-khoatom-blue">{title}</h3>
      <div className="space-y-3 text-center">
        <a
          href={`tel:${phone1Clean}`}
          className="flex items-center justify-center gap-2 rounded-lg border border-red-100 bg-white px-4 py-2.5 shadow-xs transition hover:border-khoatom-red"
        >
          <Phone className="h-5 w-5 text-khoatom-red" />
          <span className="text-lg font-black text-khoatom-red">{settings.phone1}</span>
          <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-khoatom-red">HOTLINE</span>
        </a>
        <a
          href={`https://zalo.me/${phone2Clean}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-[#0068FF] px-4 py-2.5 text-white shadow-xs transition hover:bg-blue-600"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-base font-bold">Zalo: {settings.phone2}</span>
        </a>
        <p className="flex items-center justify-center gap-2 pt-1 text-sm text-gray-600">
          <Mail className="h-4 w-4 text-khoatom-blue" />
          <a href={`mailto:${settings.email}`} className="hover:underline">
            {settings.email}
          </a>
        </p>
        <p className="text-xs text-gray-600">{settings.address}</p>
        <p className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-khoatom-blue">
          <ShieldCheck className="h-3.5 w-3.5 text-khoatom-green" />
          MST: 4500670190 • {settings.hours}
        </p>
        <div>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center justify-center gap-1 text-xs font-semibold text-khoatom-blue hover:underline"
          >
            <MapPin className="h-3.5 w-3.5" />
            Xem trụ sở trên Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
