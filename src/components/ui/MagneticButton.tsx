"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sounds";
import { useIsTouch } from "@/hooks/useMedia";

type Props = {
  children: ReactNode;
  variant?: "solid" | "outline" | "soft";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export function MagneticButton({
  children,
  className,
  variant = "solid",
  onClick,
  disabled,
  type = "button",
}: Props) {
  const touch = useIsTouch();
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16 });
  const springY = useSpring(y, { stiffness: 180, damping: 16 });

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      style={touch ? undefined : { x: springX, y: springY }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      whileHover={disabled || touch ? undefined : { scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      onMouseMove={(e) => {
        if (disabled || touch) return;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
        y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onClick={() => {
        if (disabled) return;
        sounds.click();
        onClick?.();
      }}
      className={cn(
        "relative inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] disabled:cursor-not-allowed disabled:opacity-60 md:px-8 md:py-3.5",
        variant === "solid" &&
          "bg-[var(--rose)] text-white shadow-[0_10px_30px_rgba(214,69,80,0.28)]",
        variant === "outline" &&
          "border border-[var(--rose)] bg-white/80 text-[var(--rose)] backdrop-blur-md",
        variant === "soft" &&
          "bg-white/70 text-[var(--ink)] shadow-[0_8px_24px_rgba(60,40,50,0.08)] backdrop-blur-md",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
