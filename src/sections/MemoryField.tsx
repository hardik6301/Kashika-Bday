"use client";

import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { InfiniteImageField } from "@/components/ui/infinite-image-field";

export function MemoryField() {
  return (
    <SectionShell className="relative overflow-hidden bg-[radial-gradient(circle_at_top,#2a1824,#1a1020_55%,#120e16)] px-4 py-12 text-white md:py-16">
      <StickerScatter set="wall" density="light" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mb-6 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-rose-200/70">
            21st.dev · Infinite Image Field
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
            Drift through us
          </h2>
          <p className="mt-2 font-[family-name:var(--font-script)] text-2xl text-rose-100">
            Move your cursor — memories never end
          </p>
        </div>

        <div className="relative h-[55vh] min-h-[360px] max-h-[560px] overflow-hidden rounded-[1.75rem] border-[3px] border-white/15 bg-black/30 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
          <InfiniteImageField borderRadius={18} className="h-full w-full" />
        </div>

        <div className="mt-8 flex justify-center">
          <ContinueButton label="Keep going" delay={400} />
        </div>
      </div>
    </SectionShell>
  );
}
