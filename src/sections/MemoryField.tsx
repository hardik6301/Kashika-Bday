"use client";

import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { InfiniteImageField } from "@/components/ui/infinite-image-field";

export function MemoryField() {
  return (
    <SectionShell className="relative overflow-x-hidden bg-[radial-gradient(circle_at_top,#2a1824,#1a1020_55%,#120e16)] px-3 py-10 text-white sm:px-4 md:py-16">
      <StickerScatter set="wall" density="light" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mb-5 text-center md:mb-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-rose-200/70 sm:text-xs">
            21st.dev · Infinite Image Field
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl">
            Drift through us
          </h2>
          <p className="mt-2 font-[family-name:var(--font-script)] text-xl text-rose-100 sm:text-2xl">
            Drag your finger — memories never end
          </p>
        </div>

        <div className="relative h-[48vh] min-h-[280px] max-h-[420px] overflow-hidden rounded-[1.25rem] border-[3px] border-white/15 bg-black/30 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:h-[55vh] sm:min-h-[360px] sm:max-h-[560px] sm:rounded-[1.75rem]">
          <InfiniteImageField borderRadius={16} className="h-full w-full" />
        </div>

        <div className="mt-7 flex justify-center pb-4 md:mt-8">
          <ContinueButton label="Keep going" delay={400} />
        </div>
      </div>
    </SectionShell>
  );
}
