"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const INTERACTIVE_SELECTOR =
  'a, button, summary, [role="button"], [role="tab"], label[for], input[type="radio"], input[type="checkbox"]';
const TEXT_INPUT_SELECTOR = 'input:not([type="radio"]):not([type="checkbox"]):not([type="submit"]):not([type="button"]), textarea, select';

export function WindTurbineCursor() {
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rotorRef = useRef<SVGGElement | null>(null);

  const isAdmin = pathname?.startsWith("/admin") ?? false;

  useEffect(() => {
    if (isAdmin) {
      document.documentElement.classList.remove("has-wind-cursor");
      return;
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) {
      document.documentElement.classList.remove("has-wind-cursor");
      return;
    }

    const el = wrapRef.current;
    const rotor = rotorRef.current;
    if (!el || !rotor) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let visible = false;
    let activeHover = false;
    let pausedForInput = false;

    const render = () => {
      rafId = 0;
      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${activeHover ? 1.18 : 1})`;
      el.style.opacity = visible && !pausedForInput ? "1" : "0";
      rotor.style.animationDuration = activeHover ? "0.65s" : "1.8s";
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as Element | null;
      const onInput = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      pausedForInput = onInput;
      activeHover = !onInput && Boolean(target?.closest(INTERACTIVE_SELECTOR));

      if (!visible) {
        visible = true;
      }
      if (onInput) {
        document.documentElement.classList.remove("has-wind-cursor");
      } else {
        document.documentElement.classList.add("has-wind-cursor");
      }
      schedule();
    };

    const onPointerLeave = () => {
      visible = false;
      document.documentElement.classList.remove("has-wind-cursor");
      schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.classList.remove("has-wind-cursor");
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-150 will-change-transform print:hidden"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]"
      >
        <g
          ref={rotorRef}
          className="wind-cursor-rotor"
          style={{ transformOrigin: "18px 18px" }}
        >
          {/* 3 cánh quạt tuabin gió đối xứng 120 độ */}
          <path
            d="M18 18 C16.2 12.2 16.5 6.2 18 2.2 C19.5 6.2 19.8 12.2 18 18 Z"
            fill="#003da5"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M18 18 C16.2 12.2 16.5 6.2 18 2.2 C19.5 6.2 19.8 12.2 18 18 Z"
            fill="#0284c7"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinejoin="round"
            transform="rotate(120 18 18)"
          />
          <path
            d="M18 18 C16.2 12.2 16.5 6.2 18 2.2 C19.5 6.2 19.8 12.2 18 18 Z"
            fill="#16a34a"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinejoin="round"
            transform="rotate(240 18 18)"
          />
        </g>
        {/* Tâm trục tuabin */}
        <circle cx="18" cy="18" r="3.4" fill="#ffffff" stroke="#003da5" strokeWidth="1.5" />
        <circle cx="18" cy="18" r="1.4" fill="#e31e24" />
      </svg>
    </div>
  );
}
