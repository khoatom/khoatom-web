"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  Calculator,
  Download,
  FolderKanban,
  Home,
  Monitor,
  Phone,
  Smartphone,
} from "lucide-react";

export type ViewMode = "mobile" | "pc";

const STORAGE_KEY = "khoatom_view_mode";
const MODE_EVENT = "khoatom-view-mode-change";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function detectDefaultMode(): ViewMode {
  if (typeof window === "undefined") return "pc";
  return window.screen.width < 1024 ? "mobile" : "pc";
}

function readStoredMode(): ViewMode {
  if (typeof window === "undefined") return "pc";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "mobile" || saved === "pc") return saved;
  return detectDefaultMode();
}

export function setGlobalViewMode(mode: ViewMode) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, mode);
  window.dispatchEvent(new CustomEvent<ViewMode>(MODE_EVENT, { detail: mode }));
}

function applyViewportMode(mode: ViewMode) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const html = document.documentElement;
  const isSmallDevice = window.screen.width < 1024;
  let meta = document.querySelector('meta[name="viewport"]') as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "viewport";
    document.head.appendChild(meta);
  }

  if (mode === "pc") {
    html.classList.remove("view-mode-mobile");
    html.classList.add("view-mode-pc");
    if (isSmallDevice) {
      const scale = Math.max(0.28, Math.min(1, Number((window.screen.width / 1280).toFixed(2))));
      meta.content = `width=1280, initial-scale=${scale}, maximum-scale=3, user-scalable=yes`;
    } else {
      meta.content = "width=device-width, initial-scale=1, viewport-fit=cover";
    }
  } else {
    html.classList.remove("view-mode-pc");
    html.classList.add("view-mode-mobile");
    meta.content = "width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover";
  }
}

/** Compact Mobi / PC Toggle button usable inside Header & Mobile Bar */
export function ViewModeSwitch({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<ViewMode>("pc");

  useEffect(() => {
    const sync = () => setMode(readStoredMode());
    sync();
    const onCustom = (e: Event) => {
      const ev = e as CustomEvent<ViewMode>;
      if (ev.detail === "mobile" || ev.detail === "pc") setMode(ev.detail);
    };
    window.addEventListener(MODE_EVENT, onCustom);
    return () => window.removeEventListener(MODE_EVENT, onCustom);
  }, []);

  return (
    <div
      role="group"
      aria-label="Chọn giao diện Mobile hoặc PC"
      className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold"
    >
      <button
        type="button"
        onClick={() => setGlobalViewMode("mobile")}
        title="Chuyển sang giao diện điện thoại (Mobile PWA)"
        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition ${
          mode === "mobile"
            ? "bg-khoatom-blue text-white shadow-xs"
            : "text-slate-600 hover:text-khoatom-blue"
        }`}
      >
        <Smartphone className="h-3 w-3" aria-hidden />
        {!compact && <span>Mobi</span>}
      </button>
      <button
        type="button"
        onClick={() => setGlobalViewMode("pc")}
        title="Chuyển sang giao diện máy tính (PC)"
        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition ${
          mode === "pc"
            ? "bg-khoatom-blue text-white shadow-xs"
            : "text-slate-600 hover:text-khoatom-blue"
        }`}
      >
        <Monitor className="h-3 w-3" aria-hidden />
        {!compact && <span>PC</span>}
      </button>
    </div>
  );
}

/** Root PWA Service Worker registrar + Mobile App Bottom Navigation Bar + Install App Prompt */
export function PwaViewportController() {
  const pathname = usePathname();
  const [mode, setMode] = useState<ViewMode>("pc");
  const [mounted, setMounted] = useState(false);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const initial = readStoredMode();
    setMode(initial);
    applyViewportMode(initial);

    const onCustom = (e: Event) => {
      const ev = e as CustomEvent<ViewMode>;
      if (ev.detail === "mobile" || ev.detail === "pc") {
        setMode(ev.detail);
        applyViewportMode(ev.detail);
      }
    };
    window.addEventListener(MODE_EVENT, onCustom);

    // Register Service Worker for installable Web PWA
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      window.removeEventListener(MODE_EVENT, onCustom);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  if (!mounted || pathname.startsWith("/admin")) return null;

  async function handleInstallPwa() {
    if (!installEvent) return;
    await installEvent.prompt();
    const res = await installEvent.userChoice;
    if (res.outcome === "accepted") {
      setInstalled(true);
      setInstallEvent(null);
    }
  }

  const navItems = [
    { href: "/", label: "Trang chủ", icon: Home, active: pathname === "/" },
    { href: "/du-an", label: "Dự án", icon: FolderKanban, active: pathname === "/du-an" || pathname === "/ap-mai" },
    { href: "/tu-tay-thiet-ke", label: "Thiết kế 3D", icon: Box, active: pathname === "/tu-tay-thiet-ke" },
    { href: "/bao-gia", label: "Báo giá", icon: Calculator, active: pathname === "/bao-gia" },
  ];

  return (
    <>
      {/* 1-click PWA Install Floating Pill when browser offers installation */}
      {installEvent && !installed && (
        <div className="fixed bottom-20 left-3 z-50 print:hidden sm:bottom-5">
          <button
            type="button"
            onClick={handleInstallPwa}
            className="inline-flex items-center gap-2 rounded-full bg-khoatom-blue px-4 py-2.5 text-xs font-extrabold text-white shadow-lg ring-2 ring-white transition hover:bg-khoatom-navy"
          >
            <Download className="h-4 w-4" aria-hidden />
            Cài App KHOATOM (PWA)
          </button>
        </div>
      )}

      {/* PWA Mobile Bottom Tab Bar (visible in Mobile mode) */}
      {mode === "mobile" && (
        <nav
          aria-label="Điều hướng nhanh ứng dụng di động"
          className="fixed inset-x-0 bottom-0 z-50 mx-auto border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur print:hidden lg:max-w-[430px]"
        >
          <div className="mx-auto grid max-w-[480px] grid-cols-5 items-center py-1.5">
            {navItems.map(({ href, label, icon: Icon, active }) => (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold transition ${
                  active ? "text-khoatom-blue" : "text-slate-500 hover:text-khoatom-blue"
                }`}
              >
                <span
                  className={`rounded-xl px-2.5 py-1 ${
                    active ? "bg-blue-50 text-khoatom-blue" : ""
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span>{label}</span>
              </Link>
            ))}
            <a
              href="tel:0856264686"
              className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold text-emerald-700"
            >
              <span className="rounded-xl bg-emerald-50 px-2.5 py-1 text-emerald-700">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              <span>Gọi ngay</span>
            </a>
          </div>
        </nav>
      )}
    </>
  );
}
