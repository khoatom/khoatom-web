"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Lock, Menu, X } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { getHashFromHref, resolveNavHref } from "@/lib/nav";
import { SiteNavLink } from "@/components/SiteNavLink";
import { ViewModeSwitch } from "@/components/PwaViewportController";
import { cn } from "@/lib/utils";

function NavItemLink({
  item,
  pathname,
  urlHash,
  activeNavLabel,
  mobile = false,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  urlHash: string;
  activeNavLabel?: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const href = resolveNavHref(item.label, item.href);
  const hashId = getHashFromHref(href);

  const active =
    (activeNavLabel && item.label === activeNavLabel) ||
    ((item.label === "Dự án" || href === "/du-an") && (pathname === "/du-an" || pathname === "/ap-mai")) ||
    (item.label === "Báo giá" && pathname === "/bao-gia") ||
    ((item.label === "Tự tay thiết kế" || href === "/tu-tay-thiet-ke") && pathname === "/tu-tay-thiet-ke") ||
    ((item.label === "Hồ sơ năng lực" || href === "/ho-so-nang-luc") && pathname === "/ho-so-nang-luc") ||
    ((item.label === "Đối tác chiến lược" || href === "/ho-so-nang-luc-tdc") && pathname === "/ho-so-nang-luc-tdc") ||
    ((item.label === "Quản trị" || href === "/quan-tri") && pathname === "/quan-tri") ||
    (hashId && pathname === "/" && urlHash === `#${hashId}`);

  const isBuilder = href === "/tu-tay-thiet-ke";
  const isQuanTri = href === "/quan-tri";

  if (mobile) {
    return (
      <SiteNavLink
        label={item.label}
        href={item.href}
        icon={isQuanTri ? <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden /> : undefined}
        onNavigate={onNavigate}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors",
          isBuilder
            ? active
              ? "bg-khoatom-blue text-white shadow-xs"
              : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
            : isQuanTri
              ? active
                ? "bg-khoatom-navy text-white shadow-xs"
                : "bg-slate-100 text-slate-800 ring-1 ring-slate-300 hover:bg-blue-50 hover:text-khoatom-blue"
              : active
                ? "bg-blue-50 text-khoatom-blue ring-1 ring-blue-200"
                : "text-slate-700 hover:bg-slate-50 hover:text-khoatom-blue",
        )}
      />
    );
  }

  return (
    <SiteNavLink
      label={item.label}
      href={item.href}
      icon={isQuanTri ? <Lock className="h-3 w-3 shrink-0" aria-hidden /> : undefined}
      onNavigate={onNavigate}
      className={cn(
        "block whitespace-nowrap py-2 text-xs font-medium transition-colors lg:inline-flex lg:items-center lg:gap-1 lg:py-0 xl:text-[13px]",
        isBuilder
          ? active
            ? "rounded-full bg-khoatom-blue px-2.5 py-1 font-bold text-white"
            : "rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
          : isQuanTri
            ? active
              ? "rounded-full bg-khoatom-navy px-2.5 py-1 font-bold text-white"
              : "rounded-full bg-slate-100 px-2.5 py-1 font-bold text-slate-800 ring-1 ring-slate-300 hover:bg-blue-50 hover:text-khoatom-blue"
            : active
              ? "text-khoatom-blue lg:border-b-2 lg:border-khoatom-blue lg:pb-0.5"
              : "text-gray-700 hover:text-khoatom-blue",
      )}
    />
  );
}

function buildDisplayNav(navItems: NavItem[]): NavItem[] {
  // 1. Sort DB nav items, remove "Trang chủ" (logo KHOATOM acts as Home), "Dịch vụ", "Áp mái" (merged), and "Giới thiệu" (merged with "Liên hệ")
  const filtered = [...navItems]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .filter((item) => {
      const lower = item.label.trim().toLowerCase();
      if (lower === "trang chủ" || item.href === "/") return false;
      if (lower === "dịch vụ" || item.href === "/dich-vu" || item.href === "/#dich-vu") return false;
      if (lower === "áp mái" || item.href === "/ap-mai") return false;
      if (lower === "giới thiệu" || item.href === "/#gioi-thieu" || item.href === "/gioi-thieu") return false;
      return true;
    })
    .map((item) => {
      const lower = item.label.trim().toLowerCase();
      if (lower === "dự án" || item.href === "/#du-an" || item.href === "/du-an") {
        return { ...item, label: "Dự án", href: "/du-an" };
      }
      if (
        lower.includes("hsnl tdc") ||
        lower.includes("năng lực tdc") ||
        lower.includes("đối tác chiến lược") ||
        item.href === "/ho-so-nang-luc-tdc"
      ) {
        return { ...item, label: "Đối tác chiến lược", href: "/ho-so-nang-luc-tdc" };
      }
      if (lower === "bảo trì" || lower === "quy trình" || item.href === "/#bao-tri" || item.href === "/#quy-trinh") {
        return { ...item, label: "Quy trình", href: "/#quy-trinh" };
      }
      return item;
    });

  // Deduplicate by resolved href
  const seenHref = new Set<string>();
  const base: NavItem[] = [];
  for (const item of filtered) {
    const resolved = resolveNavHref(item.label, item.href);
    if (seenHref.has(resolved)) continue;
    seenHref.add(resolved);
    base.push(item);
  }

  // Ensure unified "Dự án" tab exists at the start of the nav list
  const withProjects: NavItem[] = seenHref.has("/du-an")
    ? base
    : [
        {
          id: "nav-du-an-auto",
          label: "Dự án",
          href: "/du-an",
          sortOrder: 1,
          active: true,
        },
        ...base,
      ];

  // Ensure "Tự tay thiết kế" tab exists right after "Dự án"
  const hasBuilder = withProjects.some(
    (item) => item.href === "/tu-tay-thiet-ke" || item.label.toLowerCase().includes("tự tay thiết kế"),
  );
  const projectIdx = withProjects.findIndex((item) => resolveNavHref(item.label, item.href) === "/du-an");
  const builderInsertIdx = projectIdx >= 0 ? projectIdx + 1 : Math.min(2, withProjects.length);
  const withBuilder: NavItem[] = hasBuilder
    ? withProjects
    : [
        ...withProjects.slice(0, builderInsertIdx),
        {
          id: "nav-tu-tay-thiet-ke-auto",
          label: "Tự tay thiết kế",
          href: "/tu-tay-thiet-ke",
          sortOrder: 2.5,
          active: true,
        },
        ...withProjects.slice(builderInsertIdx),
      ];

  // Ensure "Hồ sơ năng lực" tab exists
  const hasKhoatomProfile = withBuilder.some(
    (item) =>
      item.href === "/ho-so-nang-luc" ||
      (item.label.toLowerCase().includes("năng lực") && !item.label.toLowerCase().includes("tdc")) ||
      item.label.toLowerCase() === "hsnl",
  );
  const quoteIdx = withBuilder.findIndex((item) => resolveNavHref(item.label, item.href) === "/bao-gia");
  const profileInsertIdx = quoteIdx >= 0 ? quoteIdx + 1 : Math.min(4, withBuilder.length);
  const withProfile: NavItem[] = hasKhoatomProfile
    ? withBuilder
    : [
        ...withBuilder.slice(0, profileInsertIdx),
        {
          id: "nav-hsnl-auto",
          label: "Hồ sơ năng lực",
          href: "/ho-so-nang-luc",
          sortOrder: 4.5,
          active: true,
        },
        ...withBuilder.slice(profileInsertIdx),
      ];

  // Ensure "Đối tác chiến lược" (TDC) tab exists right after "Hồ sơ năng lực"
  const hasStrategicPartner = withProfile.some(
    (item) =>
      item.href === "/ho-so-nang-luc-tdc" ||
      item.label.toLowerCase().includes("đối tác chiến lược"),
  );
  const hsnlIdx = withProfile.findIndex((item) => resolveNavHref(item.label, item.href) === "/ho-so-nang-luc");
  const partnerInsertIdx = hsnlIdx >= 0 ? hsnlIdx + 1 : Math.min(5, withProfile.length);

  const withPartner: NavItem[] = hasStrategicPartner
    ? withProfile
    : [
        ...withProfile.slice(0, partnerInsertIdx),
        {
          id: "nav-doi-tac-chien-luoc-auto",
          label: "Đối tác chiến lược",
          href: "/ho-so-nang-luc-tdc",
          sortOrder: 4.7,
          active: true,
        },
        ...withProfile.slice(partnerInsertIdx),
      ];

  // Ensure "Quản trị" tab exists at the end of the navigation bar
  const hasQuanTri = withPartner.some(
    (item) =>
      resolveNavHref(item.label, item.href) === "/quan-tri" ||
      item.label.trim().toLowerCase() === "quản trị",
  );
  return hasQuanTri
    ? withPartner
    : [
        ...withPartner,
        {
          id: "nav-quan-tri-auto",
          label: "Quản trị",
          href: "/quan-tri",
          sortOrder: 99,
          active: true,
        },
      ];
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

  const displayNav = buildDisplayNav(navItems);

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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
        <Link
          href="/"
          prefetch
          title="Về trang chủ KHOATOM"
          aria-label="Về trang chủ KHOATOM"
          className="flex shrink-0 items-center gap-1.5 sm:gap-2"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              goHome();
            } else {
              setMenuOpen(false);
            }
          }}
        >
          <Image
            src={settings.logoUrl}
            alt={settings.brandName}
            width={48}
            height={48}
            priority
            className="h-10 w-10 object-contain sm:h-11 sm:w-11"
          />
          <span className="text-xl font-black tracking-wide text-khoatom-red sm:text-2xl">
            {settings.brandName}
          </span>
        </Link>

        <nav className="khoatom-desktop-nav hidden items-center gap-2 lg:flex xl:gap-3.5">
          {displayNav.map((item) => (
            <NavItemLink
              key={item.id}
              item={item}
              pathname={pathname}
              urlHash={urlHash}
              activeNavLabel={activeNavLabel}
            />
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ViewModeSwitch />
          <button
            type="button"
            className="khoatom-mobile-menu-btn rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Danh mục điều hướng di động"
          className="khoatom-mobile-drawer border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden"
        >
          <p className="mb-2 px-1 text-[11px] font-extrabold tracking-wide text-slate-400 uppercase">
            Danh mục KHOATOM
          </p>
          <div className="flex flex-col gap-1.5">
            {displayNav.map((item) => (
              <NavItemLink
                key={item.id}
                item={item}
                pathname={pathname}
                urlHash={urlHash}
                activeNavLabel={activeNavLabel}
                mobile
                onNavigate={() => setMenuOpen(false)}
              />
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
