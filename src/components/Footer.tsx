import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { SiteNavLink } from "@/components/SiteNavLink";
import { GOOGLE_MAPS_URL } from "@/lib/maps";
import { KHOATOM_SUPPORT_ADVISORS } from "@/lib/support-contacts";

const COMPANY_TAX_CODE = "4500670190";

export function Footer({ settings, navItems }: { settings: SiteSettings; navItems: NavItem[] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-khoatom-navy text-white print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <Link href="/" title="Về trang chủ KHOATOM" className="mb-4 inline-flex items-center gap-2.5">
            <Image
              src={settings.logoUrl}
              alt={settings.brandName}
              width={44}
              height={44}
              className="rounded-lg bg-white p-1"
            />
            <span className="text-xl font-black tracking-wide text-khoatom-red">{settings.brandName}</span>
          </Link>
          <p className="text-sm font-bold leading-snug">{settings.companyName}</p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 text-xs font-semibold text-blue-100">
            <ShieldCheck className="h-3.5 w-3.5 text-khoatom-green" />
            MST: {COMPANY_TAX_CODE}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-blue-100">
            Hoàn thiện công trình xây dựng, hệ thống điện • Thi công, lắp đặt, bảo trì điện mặt trời &amp; SCADA • Cung
            ứng lao động, vận tải, vệ sinh công nghiệp.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Hỗ trợ kỹ thuật &amp; Tư vấn Online</h4>
          <ul className="space-y-2 text-xs text-blue-100 sm:text-sm">
            {KHOATOM_SUPPORT_ADVISORS.map((advisor) => (
              <li key={advisor.id} className="rounded-lg bg-white/5 px-2.5 py-1.5">
                <p className="text-xs font-bold text-white">{advisor.name}</p>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">
                  <a
                    href={`tel:${advisor.phoneDigits}`}
                    className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline"
                  >
                    <Phone className="h-3 w-3" aria-hidden />
                    {advisor.phoneDisplay}
                  </a>
                  <span className="text-white/30">•</span>
                  <a
                    href={advisor.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-white hover:underline"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden />
                    Zalo
                  </a>
                </div>
              </li>
            ))}
            <li className="pt-1 text-xs">{settings.address}</li>
            <li className="text-xs">
              <a href={`mailto:${settings.email}`} className="hover:text-white hover:underline">
                {settings.email}
              </a>
            </li>
            <li className="text-xs text-blue-200">{settings.hours}</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Điều hướng &amp; Dự án</h4>
          <ul className="space-y-1.5 text-sm text-blue-100">
            {navItems
              .filter((n) => {
                const lower = n.label.trim().toLowerCase();
                return (
                  lower !== "trang chủ" &&
                  n.href !== "/" &&
                  lower !== "dịch vụ" &&
                  lower !== "áp mái" &&
                  lower !== "giới thiệu" &&
                  n.href !== "/#gioi-thieu" &&
                  n.href !== "/gioi-thieu" &&
                  n.href !== "/dich-vu" &&
                  n.href !== "/#dich-vu" &&
                  n.href !== "/ap-mai" &&
                  n.href !== "/ho-so-nang-luc" &&
                  n.href !== "/ho-so-nang-luc-tdc" &&
                  n.href !== "/tu-tay-thiet-ke"
                );
              })
              .map((n) => {
                const lower = n.label.trim().toLowerCase();
                const isProject = lower === "dự án" || n.href === "/#du-an";
                const isProcess = lower === "bảo trì" || lower === "quy trình" || n.href === "/#bao-tri" || n.href === "/#quy-trinh";
                return (
                  <li key={n.id}>
                    <SiteNavLink
                      label={isProject ? "Dự án & Áp mái" : isProcess ? "Quy trình" : n.label}
                      href={isProject ? "/du-an" : isProcess ? "/#quy-trinh" : n.href}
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
              <Link href="/quan-tri" className="font-semibold text-rose-200 hover:text-white">
                Quản trị nội bộ (Dashboard)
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
          <h4 className="mb-3 font-bold">Quét mã QR Zalo Online</h4>
          <p className="mb-3 text-xs text-blue-200">
            Quét trực tiếp mã QR Zalo hoặc chạm vào từng thẻ để nhắn tin kỹ thuật &amp; nhận báo giá miễn phí.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {KHOATOM_SUPPORT_ADVISORS.map((advisor) => (
              <a
                key={advisor.id}
                href={advisor.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Chat Zalo ${advisor.name} (${advisor.phoneDisplay})`}
                className="flex flex-col items-center rounded-xl bg-white p-1.5 text-center text-slate-900 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Image
                  src={advisor.qrImage}
                  alt={`QR Zalo ${advisor.name}`}
                  width={84}
                  height={84}
                  unoptimized
                  className="h-16 w-16 object-contain"
                />
                <span className="mt-1 line-clamp-1 text-[10px] font-black text-khoatom-blue">
                  {advisor.shortName}
                </span>
                <span className="text-[9px] font-semibold text-slate-500">{advisor.phoneDisplay.slice(-7)}</span>
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <MapPin className="h-4 w-4" aria-hidden />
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
