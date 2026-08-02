"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMedia";

export function SectionShell({
  children,
  className,
  center = true,
}: {
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  const mobile = useIsMobile();
  const reduce = usePrefersReducedMotion();
  const light = mobile || reduce;

  return (
    <motion.section
      initial={light ? { opacity: 0, y: 12 } : { opacity: 0, y: 28, filter: "blur(8px)" }}
      animate={light ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={light ? { opacity: 0, y: -8 } : { opacity: 0, y: -18, filter: "blur(6px)" }}
      transition={{ duration: light ? 0.35 : 0.7, ease: [0.32, 0.72, 0, 1] }}
      className={cn(
        "relative min-h-[100dvh] w-full",
        center && "flex flex-col items-center justify-center",
        className
      )}
    >
      {children}
    </motion.section>
  );
}
