"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sounds";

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
      style={{ x: springX, y: springY }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      onMouseMove={(e) => {
        if (disabled) return;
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
        "relative inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] disabled:cursor-not-allowed disabled:opacity-60",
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
