"use client";

import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import StellarCardGallerySingle from "@/components/ui/3d-image-gallery";

export function MemoryCarousel() {
  return (
    <SectionShell
      center={false}
      className="relative overflow-x-hidden bg-[radial-gradient(circle_at_top,#2a1824,#120e16)] px-3 py-10 text-white sm:px-4 md:py-16"
    >
      <StickerScatter set="wall" density="light" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mb-5 text-center md:mb-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-rose-200/70 sm:text-xs">
            21st.dev · 3D Stellar Gallery
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl">
            Memory Galaxy
          </h2>
          <p className="mt-2 font-[family-name:var(--font-script)] text-xl text-rose-100 sm:text-2xl">
            every photo, floating in our little universe
          </p>
        </div>
        <StellarCardGallerySingle />
        <div className="mt-7 flex justify-center pb-4 md:mt-8">
          <ContinueButton label="There's a letter" delay={500} />
        </div>
      </div>
    </SectionShell>
  );
}
