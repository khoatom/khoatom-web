import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { SiteNavLink } from "@/components/SiteNavLink";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

const COMPANY_TAX_CODE = "4500670190";

function cleanDigits(phone: string) {
  return phone.replace(/[^\d]/g, "");
}

export function Footer({ settings, navItems }: { settings: SiteSettings; navItems: NavItem[] }) {
  const year = new Date().getFullYear();
  const phone1Clean = cleanDigits(settings.phone1);
  const phone2Clean = cleanDigits(settings.phone2);

  return (
    <footer className="bg-khoatom-navy text-white print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <Image
              src={settings.logoUrl}
              alt={settings.brandName}
              width={44}
              height={44}
              className="rounded-lg bg-white p-1"
            />
            <span className="text-xl font-black tracking-wide text-khoatom-red">{settings.brandName}</span>
          </div>
          <p className="text-sm font-bold leading-snug">{settings.companyName}</p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 text-xs font-semibold text-blue-100">
            <ShieldCheck className="h-3.5 w-3.5 text-khoatom-green" />
            MST: {COMPANY_TAX_CODE}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-blue-100">
            Hoàn thiện công trình xây dựng, hệ thống điện • Thi công, lắp đặt, bảo trì điện mặt trời &amp; SCADA • Cung ứng lao động, vận tải, vệ sinh công nghiệp.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Thông tin liên hệ</h4>
          <ul className="space-y-2 text-sm text-blue-100">
            <li>{settings.address}</li>
            <li>
              Hotline:{" "}
              <a href={`tel:${phone1Clean}`} className="font-semibold text-white hover:underline">
                {settings.phone1}
              </a>
            </li>
            <li>
              Zalo:{" "}
              <a
                href={`https://zalo.me/${phone2Clean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:underline"
              >
                {settings.phone2}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="hover:text-white hover:underline">
                {settings.email}
              </a>
            </li>
            <li className="text-xs text-blue-200">{settings.hours}</li>
            <li>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-cyan-200 hover:text-white hover:underline"
              >
                <MapPin className="h-3.5 w-3.5" />
                Chỉ đường Google Maps ({settings.address})
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Điều hướng &amp; Dự án</h4>
          <ul className="space-y-1.5 text-sm text-blue-100">
            {navItems
              .filter((n) => {
                const lower = n.label.trim().toLowerCase();
                return (
                  lower !== "dịch vụ" &&
                  lower !== "áp mái" &&
                  n.href !== "/dich-vu" &&
                  n.href !== "/#dich-vu" &&
                  n.href !== "/ap-mai" &&
                  n.href !== "/ho-so-nang-luc" &&
                  n.href !== "/ho-so-nang-luc-tdc" &&
                  n.href !== "/tu-tay-thiet-ke"
                );
              })
              .map((n) => {
                const isProject = n.label.trim().toLowerCase() === "dự án" || n.href === "/#du-an";
                return (
                  <li key={n.id}>
                    <SiteNavLink
                      label={isProject ? "Dự án & Áp mái" : n.label}
                      href={isProject ? "/du-an" : n.href}
                      className="hover:text-white"
                    />
                  </li>
                );
              })}
            <li>
              <Link href="/tu-tay-thiet-ke" className="font-semibold text-emerald-300 hover:text-white">
                Tự tay thiết kế mái Solar 3D
              </Link>
            </li>
            <li>
              <Link href="/ho-so-nang-luc" className="font-semibold text-sky-200 hover:text-white">
                Hồ sơ năng lực (HSNL) KHOATOM
              </Link>
            </li>
            <li>
              <Link href="/ho-so-nang-luc-tdc" className="font-semibold text-amber-200 hover:text-white">
                Đối tác chiến lược (TDC)
              </Link>
            </li>
            <li>
              <Link href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa" className="hover:text-white">
                Thi công &amp; bảo trì điện mặt trời Khánh Hòa
              </Link>
            </li>
            <li>
              <Link href="/lap-dat-dien-mat-troi-khanh-hoa" className="hover:text-white">
                Lắp đặt điện mặt trời Khánh Hòa
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Kết nối nhanh</h4>
          <p className="mb-3 text-xs text-blue-200">
            Liên hệ trực tiếp đội ngũ kỹ thuật KHOATOM để khảo sát và nhận báo giá miễn phí.
          </p>
          <div className="flex flex-col gap-2.5">
            <a
              href={`https://zalo.me/${phone2Clean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0068FF] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo tư vấn ngay
            </a>
            <a
              href={`tel:${phone1Clean}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-khoatom-green px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-600"
            >
              <Phone className="h-4 w-4" />
              Gọi Hotline {settings.phone1}
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <MapPin className="h-4 w-4" />
              Xem trụ sở trên Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-blue-200">
          <p>
            © {year} {settings.companyName} (MST: {COMPANY_TAX_CODE}). All rights reserved.
          </p>
          <p>Thiết kế &amp; thi công bởi {settings.brandName}</p>
        </div>
      </div>
    </footer>
  );
}
