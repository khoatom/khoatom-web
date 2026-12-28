"use client";

import { useEffect } from "react";

/**
 * Điều khiển hiệu ứng chiều sâu 3D, ánh sáng theo con trỏ và fallback cho Scroll-Driven Animations
 * trên các trình duyệt chưa hỗ trợ native CSS `animation-timeline: scroll() / view()`.
 * Luôn tôn trọng `prefers-reduced-motion: reduce`.
 */
export function VisualEffectsController() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!motionOk) return;

    const cleanups: Array<() => void> = [];

    // 1. Fallback thanh tiến độ cuộn trang khi trình duyệt chưa hỗ trợ animation-timeline: scroll()
    const supportsScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");
    if (!supportsScrollTimeline) {
      const bar = document.getElementById("khoatom-scroll-progress");
      if (bar) {
        let raf = 0;
        const updateBar = () => {
          raf = 0;
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          bar.style.transform = `scaleX(${pct})`;
        };
        const onScroll = () => {
          if (!raf) raf = window.requestAnimationFrame(updateBar);
        };
        updateBar();
        window.addEventListener("scroll", onScroll, { passive: true });
        cleanups.push(() => {
          window.removeEventListener("scroll", onScroll);
          if (raf) window.cancelAnimationFrame(raf);
        });
      }
    }

    // 2. Fallback hiệu ứng xuất hiện khi cuộn cho trình duyệt chưa hỗ trợ view() + animation-range: entry
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    if (!supportsViewTimeline && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).dataset.revealState = "visible";
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
      );

      const bindReveals = () => {
        document.querySelectorAll<HTMLElement>(".khoatom-scroll-reveal").forEach((el) => {
          if (el.dataset.revealState) return;
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92) {
            el.dataset.revealState = "visible";
          } else {
            el.dataset.revealState = "pending";
            observer.observe(el);
          }
        });
      };

      bindReveals();
      const mut = new MutationObserver(bindReveals);
      mut.observe(document.body, { childList: true, subtree: true });
      cleanups.push(() => {
        observer.disconnect();
        mut.disconnect();
      });
    }

    // 3. Hiệu ứng 3D Tilt & Ánh sáng Spotlight theo con trỏ chuột (chỉ trên thiết bị có chuột)
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer) {
      let activeCard: HTMLElement | null = null;
      let rafMove = 0;
      let lastX = 0;
      let lastY = 0;

      const resetCard = (card: HTMLElement | null) => {
        if (!card) return;
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };

      const applyTilt = () => {
        rafMove = 0;
        if (!activeCard) return;
        const rect = activeCard.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const px = Math.min(1, Math.max(0, (lastX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (lastY - rect.top) / rect.height));
        const rx = ((0.5 - py) * 6.5).toFixed(2);
        const ry = ((px - 0.5) * 6.5).toFixed(2);
        activeCard.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        activeCard.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        activeCard.style.setProperty("--rx", `${rx}deg`);
        activeCard.style.setProperty("--ry", `${ry}deg`);
      };

      const onPointerMove = (e: PointerEvent) => {
        const target = e.target as Element | null;
        const card = target?.closest?.(".khoatom-3d-card") as HTMLElement | null;
        if (card !== activeCard) {
          resetCard(activeCard);
          activeCard = card;
        }
        if (!activeCard) return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!rafMove) rafMove = window.requestAnimationFrame(applyTilt);
      };

      const onPointerLeaveWindow = () => {
        resetCard(activeCard);
        activeCard = null;
      };

      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeaveWindow);
      cleanups.push(() => {
        document.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseleave", onPointerLeaveWindow);
        if (rafMove) window.cancelAnimationFrame(rafMove);
        resetCard(activeCard);
      });
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, []);

  return <div id="khoatom-scroll-progress" aria-hidden="true" />;
}
