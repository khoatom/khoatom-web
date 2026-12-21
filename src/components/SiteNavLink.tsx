"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getHashFromHref, resolveNavHref } from "@/lib/nav";
import { scrollToSectionId } from "@/components/HashScrollHandler";

type SiteNavLinkProps = {
  label: string;
  href: string;
  className?: string;
  icon?: ReactNode;
  onNavigate?: () => void;
};

function goHome(pathname: string, router: ReturnType<typeof useRouter>) {
  if (pathname === "/") {
    window.history.replaceState(null, "", "/");
    window.dispatchEvent(new Event("hashchange"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    router.push("/");
  }
}

/** Link menu thống nhất: hash cuộn trên trang chủ, Trang chủ xóa #, trang con dùng Next Link. */
export function SiteNavLink({ label, href: rawHref, className, icon, onNavigate }: SiteNavLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const href = resolveNavHref(label, rawHref);
  const hashId = getHashFromHref(href);
  const isHome = label === "Trang chủ";

  if (isHome) {
    return (
      <Link
        href="/"
        className={className}
        prefetch
        onClick={(e) => {
          if (pathname === "/") {
            e.preventDefault();
            onNavigate?.();
            goHome(pathname, router);
          } else {
            onNavigate?.();
          }
        }}
      >
        {label}
      </Link>
    );
  }

  if (hashId) {
    return (
      <a
        href={href}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.();
          if (pathname === "/") {
            scrollToSectionId(hashId);
          } else {
            router.push(`/#${hashId}`);
          }
        }}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className} prefetch onClick={() => onNavigate?.()}>
      {icon}
      <span>{label}</span>
    </Link>
  );
}
