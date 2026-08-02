"use client";

import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";
import { marqueePhotos } from "@/data/photos";
import { cn } from "@/lib/utils";

export function PhotoStrip({
  reverse = false,
  className,
  size = "md",
}: {
  reverse?: boolean;
  className?: string;
  size?: "sm" | "md";
}) {
  const dims =
    size === "sm"
      ? { w: 88, h: 110, cls: "h-[110px] w-[88px]" }
      : { w: 112, h: 140, cls: "h-[140px] w-[112px]" };

  return (
    <div className={cn("pointer-events-none relative w-full overflow-hidden", className)}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#d9ecff] to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#ffe8f1] to-transparent md:w-28" />
      <Marquee
        reverse={reverse}
        className="[--duration:45s] [--gap:1rem]"
        repeat={3}
      >
        {marqueePhotos.map((photo, i) => (
          <div
            key={`${photo.src}-${i}`}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-xl border-[3px] border-white bg-white p-1.5 shadow-[0_10px_28px_rgba(60,40,80,0.16)]",
              dims.cls,
              i % 2 === 0 ? "rotate-[-3deg]" : "rotate-[3deg]"
            )}
          >
            <div className="relative h-[78%] w-full overflow-hidden rounded-lg">
              <Image
                src={photo.src}
                alt=""
                fill
                className="object-cover"
                sizes={`${dims.w}px`}
              />
            </div>
            <p className="mt-1 truncate px-0.5 text-center font-[family-name:var(--font-script)] text-[11px] text-[var(--ink)]">
              {photo.note}
            </p>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
