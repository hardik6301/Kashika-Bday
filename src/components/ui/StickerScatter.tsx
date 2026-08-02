"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FLOAT_SETS, type StickerSpec } from "@/data/stickers";
import { cn } from "@/lib/utils";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMedia";

const SIZE = { sm: 88, md: 130, lg: 190, xl: 240 };

const LAYOUTS: Record<
  string,
  { top: string; left?: string; right?: string; rotate: number }[]
> = {
  4: [
    { top: "6%", left: "2%", rotate: -12 },
    { top: "12%", right: "2%", rotate: 10 },
    { top: "70%", left: "1%", rotate: 8 },
    { top: "76%", right: "2%", rotate: -9 },
  ],
  5: [
    { top: "5%", left: "2%", rotate: -12 },
    { top: "10%", right: "2%", rotate: 12 },
    { top: "40%", left: "0%", rotate: 7 },
    { top: "68%", right: "1%", rotate: -10 },
    { top: "78%", left: "3%", rotate: 6 },
  ],
  6: [
    { top: "4%", left: "1%", rotate: -14 },
    { top: "8%", right: "1%", rotate: 12 },
    { top: "34%", left: "0%", rotate: 8 },
    { top: "38%", right: "0%", rotate: -10 },
    { top: "72%", left: "2%", rotate: -6 },
    { top: "78%", right: "1%", rotate: 11 },
  ],
  7: [
    { top: "3%", left: "1%", rotate: -12 },
    { top: "7%", right: "1%", rotate: 14 },
    { top: "26%", left: "0%", rotate: 7 },
    { top: "30%", right: "0%", rotate: -9 },
    { top: "52%", left: "1%", rotate: -11 },
    { top: "70%", right: "1%", rotate: 8 },
    { top: "82%", left: "3%", rotate: 5 },
  ],
  8: [
    { top: "3%", left: "0%", rotate: -12 },
    { top: "6%", right: "0%", rotate: 14 },
    { top: "24%", left: "0%", rotate: 7 },
    { top: "28%", right: "0%", rotate: -9 },
    { top: "50%", left: "0%", rotate: -11 },
    { top: "54%", right: "0%", rotate: 8 },
    { top: "78%", left: "1%", rotate: 6 },
    { top: "82%", right: "1%", rotate: -8 },
  ],
};

export function StickerScatter({
  set = "default",
  stickers,
  className,
  density = "normal",
  scale = 1,
}: {
  set?: keyof typeof FLOAT_SETS;
  stickers?: StickerSpec[];
  className?: string;
  density?: "light" | "normal" | "rich";
  scale?: number;
}) {
  const mobile = useIsMobile();
  const reduce = usePrefersReducedMotion();
  const items = stickers ?? FLOAT_SETS[set] ?? FLOAT_SETS.default;
  const count = mobile
    ? density === "rich"
      ? 5
      : 4
    : density === "light"
      ? 5
      : density === "rich"
        ? 8
        : 6;
  const shown = items.slice(0, Math.min(count, items.length));
  const layout = LAYOUTS[String(shown.length)] ?? LAYOUTS["6"];
  const sizeScale = scale * (mobile ? 0.72 : 1);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-[5] overflow-hidden",
        className
      )}
      aria-hidden
    >
      {shown.map((sticker, i) => {
        const pos = layout[i] ?? layout[i % layout.length];
        const px = Math.round(SIZE[sticker.size ?? "md"] * sizeScale);
        return (
          <motion.div
            key={`${sticker.src}-${i}`}
            className="absolute drop-shadow-[0_10px_20px_rgba(40,20,30,0.18)] will-change-transform"
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              width: px,
              height: px,
            }}
            initial={{ opacity: 0, scale: 0.75, rotate: pos.rotate }}
            animate={
              reduce || mobile
                ? { opacity: 0.95, scale: 1, rotate: pos.rotate }
                : {
                    opacity: 1,
                    scale: 1,
                    rotate: [pos.rotate, pos.rotate + 3, pos.rotate],
                    y: [0, -8, 0],
                  }
            }
            transition={
              reduce || mobile
                ? { duration: 0.4, delay: 0.04 * i }
                : {
                    opacity: { duration: 0.45, delay: 0.06 * i },
                    scale: {
                      type: "spring",
                      stiffness: 160,
                      damping: 14,
                      delay: 0.06 * i,
                    },
                    rotate: {
                      duration: 6 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    y: {
                      duration: 3.8 + i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
            }
          >
            <Image
              src={sticker.src}
              alt=""
              width={px}
              height={px}
              className="h-full w-full object-contain"
              unoptimized
            />
          </motion.div>
        );
      })}
    </div>
  );
}
