"use client";

import Image from "next/image";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { BlurFade } from "@/components/ui/blur-fade";
import { Marquee } from "@/components/ui/marquee";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { wallNotes } from "@/data/content";
import { marqueePhotos, wallPhotos } from "@/data/photos";

export function MemoryWall() {
  return (
    <SectionShell
      center={false}
      className="relative bg-[#f7f1ea] px-3 py-12 sm:px-4 md:py-16"
    >
      <StickerScatter set="wall" density="light" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-6 text-center md:mb-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--rose)] sm:text-xs">
            Scrapbook mode
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl">
            Memory Wall
          </h2>
        </div>

        <div className="mb-6 overflow-hidden rounded-2xl md:mb-8">
          <Marquee pauseOnHover reverse className="[--duration:50s]">
            {marqueePhotos.slice(0, 8).map((photo) => (
              <div
                key={`m-${photo.src}`}
                className="relative mx-2 h-20 w-28 overflow-hidden rounded-xl shadow-md sm:h-28 sm:w-40"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 112px, 160px"
                />
              </div>
            ))}
          </Marquee>
        </div>

        <div className="columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3">
          {wallPhotos.slice(0, 12).map((item, i) => (
            <BlurFade key={item.src} delay={0.03 * (i % 8)} inView className="mb-4 break-inside-avoid">
              <div
                className={`overflow-hidden rounded-2xl bg-white p-2 shadow-[0_12px_30px_rgba(80,40,50,0.08)] ${
                  i % 3 === 0 ? "rotate-[-1deg]" : "rotate-[0.8deg]"
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-2 px-1 pb-1 text-center font-[family-name:var(--font-script)] text-lg text-[var(--ink)]">
                  {wallNotes[i % wallNotes.length]}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <ContinueButton label="One more thing..." delay={500} />
        </div>
      </div>
    </SectionShell>
  );
}
