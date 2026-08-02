"use client";

import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";
import { marqueePhotos } from "@/data/photos";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useMedia";

const SIZE_MAP = {
  sm: { w: 100, h: 128, cls: "h-[128px] w-[100px]", note: "text-[11px]" },
  md: { w: 128, h: 160, cls: "h-[160px] w-[128px]", note: "text-xs" },
  lg: { w: 156, h: 196, cls: "h-[196px] w-[156px]", note: "text-sm" },
} as const;

const MOBILE_SIZE_MAP = {
  sm: { w: 72, h: 92, cls: "h-[92px] w-[72px]", note: "text-[10px]" },
  md: { w: 88, h: 112, cls: "h-[112px] w-[88px]", note: "text-[11px]" },
  lg: { w: 104, h: 132, cls: "h-[132px] w-[104px]", note: "text-xs" },
} as const;

export function PhotoStrip({
  reverse = false,
  className,
  size = "md",
}: {
  reverse?: boolean;
  className?: string;
  size?: keyof typeof SIZE_MAP;
}) {
  const mobile = useIsMobile();
  const dims = (mobile ? MOBILE_SIZE_MAP : SIZE_MAP)[size];
  const photos = mobile ? marqueePhotos.slice(0, 7) : marqueePhotos;

  return (
    <div className={cn("pointer-events-none relative w-full overflow-hidden", className)}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#d9ecff] to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#ffe8f1] to-transparent md:w-28" />
      <Marquee
        reverse={reverse}
        className="[--duration:42s] [--gap:0.75rem] md:[--duration:48s] md:[--gap:1.25rem]"
        repeat={mobile ? 2 : 3}
      >
        {photos.map((photo, i) => (
          <div
            key={`${photo.src}-${i}`}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-xl border-[3px] border-white bg-white p-1.5 shadow-[0_10px_24px_rgba(60,40,80,0.14)] md:p-2",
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
            <p
              className={cn(
                "mt-1 truncate px-0.5 text-center font-[family-name:var(--font-script)] text-[var(--ink)]",
                dims.note
              )}
            >
              {photo.note}
            </p>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
