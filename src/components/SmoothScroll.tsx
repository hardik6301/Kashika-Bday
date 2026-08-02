"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

/**
 * Enables page scrolling when needed.
 * Uses native scroll on mobile; Lenis on desktop for polish.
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
      html.style.height = "100%";
      body.style.height = "100%";
      return () => {
        html.style.overflow = "";
        body.style.overflow = "";
        html.style.height = "";
        body.style.height = "";
      };
    }

    // Allow vertical scrolling so bottom CTAs are reachable
    html.style.overflow = "";
    html.style.overflowY = "auto";
    html.style.height = "";
    body.style.overflow = "";
    body.style.overflowY = "auto";
    body.style.height = "";
    body.style.overscrollBehaviorY = "contain";

    if (mobile) {
      return () => {
        html.style.overflow = "";
        html.style.overflowY = "";
        body.style.overflow = "";
        body.style.overflowY = "";
        body.style.overscrollBehaviorY = "";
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
      html.style.overflowY = "";
      body.style.overflow = "";
      body.style.overflowY = "";
      body.style.overscrollBehaviorY = "";
    };
  }, [enabled]);

  return <>{children}</>;
}
