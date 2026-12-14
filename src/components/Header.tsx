"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { getHashFromHref, resolveNavHref } from "@/lib/nav";
import { SiteNavLink } from "@/components/SiteNavLink";
import { cn } from "@/lib/utils";

function NavItemLink({
  item,
  pathname,
  urlHash,
  activeNavLabel,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  urlHash: string;
  activeNavLabel?: string;
  onNavigate?: () => void;
}) {
  const href = resolveNavHref(item.label, item.href);
  const hashId = getHashFromHref(href);
  const isHome = item.label === "Trang chủ";

  const active =
    (activeNavLabel && item.label === activeNavLabel) ||
    (isHome && pathname === "/" && !urlHash) ||
    (item.label === "Dịch vụ" && pathname === "/dich-vu") ||
    (item.label === "Báo giá" && pathname === "/bao-gia") ||
    ((item.label === "Áp mái" || href === "/ap-mai") && pathname === "/ap-mai") ||
    ((item.label === "Tự tay thiết kế" || href === "/tu-tay-thiet-ke") && pathname === "/tu-tay-thiet-ke") ||
    ((item.label === "Hồ sơ năng lực" || href === "/ho-so-nang-luc") && pathname === "/ho-so-nang-luc") ||
    ((item.label === "HSNL TDC" || href === "/ho-so-nang-luc-tdc") && pathname === "/ho-so-nang-luc-tdc") ||
    (hashId && pathname === "/" && urlHash === `#${hashId}`);

  const isBuilder = href === "/tu-tay-thiet-ke";

  return (
    <SiteNavLink
      label={item.label}
      href={item.href}
      onNavigate={onNavigate}
      className={cn(
        "block whitespace-nowrap py-2 text-xs font-medium transition-colors lg:inline-block lg:py-0 xl:text-[13px]",
        isBuilder
          ? active
            ? "rounded-full bg-khoatom-blue px-2.5 py-1 font-bold text-white"
            : "rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
          : active
            ? "text-khoatom-blue lg:border-b-2 lg:border-khoatom-blue lg:pb-0.5"
            : "text-gray-700 hover:text-khoatom-blue",
      )}
    />
  );
}

export function Header({
  settings,
  navItems,
  activeNavLabel,
}: {
  settings: SiteSettings;
  navItems: NavItem[];
  activeNavLabel?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [urlHash, setUrlHash] = useState("");

  useEffect(() => {
    const sync = () => setUrlHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const sortedNav = [...navItems].sort((a, b) => a.sortOrder - b.sortOrder);
  const hasRooftopTab = sortedNav.some(
    (item) => item.href === "/ap-mai" || item.label.toLowerCase().includes("áp mái"),
  );
  const withRooftop: NavItem[] = hasRooftopTab
    ? sortedNav
    : [
        ...sortedNav.slice(0, 3),
        {
          id: "nav-ap-mai-auto",
          label: "Áp mái",
          href: "/ap-mai",
          sortOrder: 3.5,
          active: true,
        },
        ...sortedNav.slice(3),
      ];

  const hasProfileTab = withRooftop.some(
    (item) =>
      item.href === "/ho-so-nang-luc" ||
      (item.label.toLowerCase().includes("năng lực") && !item.label.toLowerCase().includes("tdc")) ||
      item.label.toLowerCase() === "hsnl",
  );
  const withKhoatomProfile: NavItem[] = hasProfileTab
    ? withRooftop
    : [
        ...withRooftop.slice(0, 5),
        {
          id: "nav-hsnl-auto",
          label: "Hồ sơ năng lực",
          href: "/ho-so-nang-luc",
          sortOrder: 5.5,
          active: true,
        },
        ...withRooftop.slice(5),
      ];

  const hasTdcProfileTab = withKhoatomProfile.some(
    (item) =>
      item.href === "/ho-so-nang-luc-tdc" ||
      item.label.toLowerCase().includes("hsnl tdc") ||
      item.label.toLowerCase().includes("năng lực tdc"),
  );
  const withTdcProfile: NavItem[] = hasTdcProfileTab
    ? withKhoatomProfile
    : [
        ...withKhoatomProfile.slice(0, 6),
        {
          id: "nav-hsnl-tdc-auto",
          label: "HSNL TDC",
          href: "/ho-so-nang-luc-tdc",
          sortOrder: 5.7,
          active: true,
        },
        ...withKhoatomProfile.slice(6),
      ];

  const hasRoofBuilderTab = withTdcProfile.some(
    (item) =>
      item.href === "/tu-tay-thiet-ke" ||
      item.label.toLowerCase().includes("tự tay thiết kế"),
  );
  const displayNav: NavItem[] = hasRoofBuilderTab
    ? withTdcProfile
    : [
        ...withTdcProfile.slice(0, 4),
        {
          id: "nav-tu-tay-thiet-ke-auto",
          label: "Tự tay thiết kế",
          href: "/tu-tay-thiet-ke",
          sortOrder: 4.2,
          active: true,
        },
        ...withTdcProfile.slice(4),
      ];

  const goHome = () => {
    setMenuOpen(false);
    if (pathname === "/") {
      window.history.replaceState(null, "", "/");
      setUrlHash("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          prefetch
          className="flex shrink-0 items-center gap-2"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              goHome();
            } else {
              setMenuOpen(false);
            }
          }}
        >
          <Image src={settings.logoUrl} alt={settings.brandName} width={52} height={52} priority className="h-12 w-12 object-contain" />
          <span className="text-2xl font-black tracking-wide text-khoatom-red">{settings.brandName}</span>
        </Link>

        <nav className="hidden items-center gap-2.5 lg:flex xl:gap-3.5">
          {displayNav.map((item) => (
            <NavItemLink key={item.id} item={item} pathname={pathname} urlHash={urlHash} activeNavLabel={activeNavLabel} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${settings.phone1.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full bg-khoatom-blue px-4 py-2 text-sm font-bold text-white hover:bg-khoatom-navy lg:px-5 lg:py-2.5"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{settings.ctaText}</span>
          </a>
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t bg-white px-4 py-3 lg:hidden">
          {displayNav.map((item) => (
            <NavItemLink
              key={item.id}
              item={item}
              pathname={pathname}
              urlHash={urlHash}
              activeNavLabel={activeNavLabel}
              onNavigate={() => setMenuOpen(false)}
            />
          ))}
        </nav>
      )}
    </header>
  );
}
