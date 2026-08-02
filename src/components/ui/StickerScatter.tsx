"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FLOAT_SETS, type StickerSpec } from "@/data/stickers";
import { cn } from "@/lib/utils";

const SIZE = { sm: 72, md: 110, lg: 160, xl: 200 };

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
}: {
  set?: keyof typeof FLOAT_SETS;
  stickers?: StickerSpec[];
  className?: string;
  density?: "light" | "normal" | "rich";
}) {
  const items = stickers ?? FLOAT_SETS[set] ?? FLOAT_SETS.default;
  const count = density === "light" ? 5 : density === "rich" ? 8 : 6;
  const shown = items.slice(0, Math.min(count, items.length));
  const layout = LAYOUTS[String(shown.length)] ?? LAYOUTS["6"];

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
        const px = SIZE[sticker.size ?? "md"];
        return (
          <motion.div
            key={`${sticker.src}-${i}`}
            className="absolute drop-shadow-[0_12px_24px_rgba(40,20,30,0.22)]"
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              width: px,
              height: px,
            }}
            initial={{ opacity: 0, scale: 0.7, rotate: pos.rotate - 8 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: [pos.rotate, pos.rotate + 4, pos.rotate],
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.5, delay: 0.08 * i },
              scale: {
                type: "spring",
                stiffness: 160,
                damping: 14,
                delay: 0.08 * i,
              },
              rotate: {
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
              },
              y: {
                duration: 3.4 + i * 0.25,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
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
