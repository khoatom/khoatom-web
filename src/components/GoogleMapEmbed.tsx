import { MapPin } from "lucide-react";
import { GOOGLE_MAPS_EMBED_URL, GOOGLE_MAPS_URL } from "@/lib/maps";

export function GoogleMapEmbed({
  className = "",
  address,
}: {
  className?: string;
  address?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border bg-white shadow-sm ${className}`}>
      <iframe
        title="Vị trí Công ty TNHH TMDV Công nghiệp hóa KHOATOM trên Google Maps"
        src={GOOGLE_MAPS_EMBED_URL}
        className="h-72 w-full border-0 md:h-80"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex items-center justify-between gap-3 border-t bg-gray-50 px-4 py-3 text-sm">
        <span className="text-gray-600">{address || "Tân Sơn 1, Bảo An, Khánh Hòa"}</span>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-khoatom-blue hover:underline"
        >
          <MapPin className="h-4 w-4" />
          Mở Google Maps
        </a>
      </div>
    </div>
  );
}
