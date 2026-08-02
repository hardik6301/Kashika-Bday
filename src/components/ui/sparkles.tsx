"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Lightweight sparkles fallback compatible with current @tsparticles/react */
export const SparklesCore = ({
  className,
  particleColor = "#FFFFFF",
  particleDensity = 40,
}: {
  id?: string;
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
}) => {
  const count = Math.min(particleDensity, 60);
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            background: particleColor,
          }}
          animate={{ opacity: [0.1, 0.9, 0.1], scale: [0.8, 1.4, 0.8] }}
          transition={{
            duration: 2 + (i % 5) * 0.35,
            repeat: Infinity,
            delay: (i % 8) * 0.12,
          }}
        />
      ))}
    </div>
  );
};
