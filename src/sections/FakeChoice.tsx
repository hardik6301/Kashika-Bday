"use client";

import { useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { GridPaper } from "@/components/ui/GridPaper";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RunawayButton } from "@/components/ui/RunawayButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { useExperience } from "@/hooks/useExperience";

export function FakeChoice() {
  const { next, markInteracted } = useExperience();
  const [onlyYes, setOnlyYes] = useState(false);

  return (
    <GridPaper>
      <StickerScatter set="default" density="light" />
      <SectionShell className="relative z-10 px-6">
        <div className="mx-auto flex w-full max-w-lg flex-col items-center rounded-[2rem] bg-white/70 p-8 text-center shadow-[0_20px_60px_rgba(214,69,80,0.1)] backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose)]">
            Quick check
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl tracking-tight text-[var(--ink)]">
            Ready?
          </h2>
          <div className="relative mt-10 flex min-h-24 w-full items-center justify-center gap-4">
            <MagneticButton
              onClick={() => {
                markInteracted();
                next(500);
              }}
            >
              Yes
            </MagneticButton>
            {!onlyYes && <RunawayButton onGiveUp={() => setOnlyYes(true)} />}
          </div>
          {onlyYes && (
            <p className="mt-6 text-sm text-[var(--ink-muted)]">
              See? Only one correct button.
            </p>
          )}
          {onlyYes && (
            <div className="mt-6">
              <ContinueButton label="Obviously yes" delay={300} />
            </div>
          )}
        </div>
      </SectionShell>
    </GridPaper>
  );
}
