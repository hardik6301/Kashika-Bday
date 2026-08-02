"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMedia";

const hearts = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3) % 100}%`,
  size: 10 + (i % 5) * 4,
  delay: (i % 7) * 0.45,
  duration: 8 + (i % 5),
  opacity: 0.25 + (i % 4) * 0.1,
}));

export function FloatingHearts({
  className,
  dense = false,
}: {
  className?: string;
  dense?: boolean;
}) {
  const mobile = useIsMobile();
  const reduce = usePrefersReducedMotion();
  const limit = reduce ? 0 : mobile ? (dense ? 6 : 4) : dense ? 14 : 8;
  const items = hearts.slice(0, limit);

  if (!items.length) return null;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {items.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-[-10%] will-change-transform"
          style={{ left: h.left }}
          animate={{ y: ["0%", "-120vh"], opacity: [0, h.opacity, 0] }}
          transition={{
            duration: mobile ? h.duration + 2 : h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Heart
            size={mobile ? Math.max(10, h.size - 2) : h.size}
            className="fill-[var(--rose-soft)] text-[var(--rose)]"
            strokeWidth={1.25}
          />
        </motion.div>
      ))}
    </div>
  );
}
