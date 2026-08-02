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
      className="relative bg-[#f7f1ea] px-4 py-16"
    >
      <StickerScatter set="wall" density="normal" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose)]">
            Scrapbook mode
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
            Memory Wall
          </h2>
        </div>

        <div className="mb-8 overflow-hidden rounded-2xl">
          <Marquee pauseOnHover reverse className="[--duration:50s]">
            {marqueePhotos.map((photo) => (
              <div
                key={`m-${photo.src}`}
                className="relative mx-2 h-28 w-40 overflow-hidden rounded-xl shadow-md"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
            ))}
          </Marquee>
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {wallPhotos.map((item, i) => (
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
