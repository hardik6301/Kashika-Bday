"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

/**
 * Smooth scroll on desktop only — native scroll is smoother/faster on mobile.
 */
export function SmoothScroll({
  children,
  enabled,
}: {
  children: ReactNode;
  enabled: boolean;
}) {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const mobile =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;

    if (!enabled) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      return () => {
        html.style.overflow = "";
        body.style.overflow = "";
      };
    }

    html.style.overflow = "";
    body.style.overflow = "";
    body.style.overflowY = "auto";

    if (mobile) {
      return () => {
        html.style.overflow = "";
        body.style.overflow = "";
        body.style.overflowY = "";
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.overflowY = "";
    };
  }, [enabled]);

  return <>{children}</>;
}
