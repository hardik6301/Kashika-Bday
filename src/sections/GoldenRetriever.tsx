"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { GridPaper } from "@/components/ui/GridPaper";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RunawayButton } from "@/components/ui/RunawayButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { SparklesText } from "@/components/ui/sparkles-text";
import { CONFIG } from "@/data/config";
import { useExperience } from "@/hooks/useExperience";

export function GoldenRetriever() {
  const { next, markInteracted, easterEgg } = useExperience();
  const [onlyYes, setOnlyYes] = useState(false);

  return (
    <GridPaper>
      <StickerScatter set="golden" density="rich" />
      <SectionShell className="relative z-10 px-5 py-10">
        <div className="mx-auto grid w-full max-w-4xl items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="text-center md:text-left"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[var(--rose)]">
              for {CONFIG.name}
            </p>
            <SparklesText
              className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-[var(--rose)] sm:text-6xl md:text-8xl"
              colors={{ first: "#E85A6B", second: "#F5E6A8" }}
              sparklesCount={8}
            >
              OYEE!
            </SparklesText>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-5 font-[family-name:var(--font-display)] text-2xl text-[var(--ink)] md:text-3xl"
            >
              I made something for you
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-3 font-[family-name:var(--font-script)] text-3xl text-[var(--ink)] md:text-4xl"
            >
              Do you want to see?
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] md:mx-0"
            >
              Not a normal birthday text. A whole little world of us —
              memories, chaos, soft things, and one big feeling I never say out loud enough.
            </motion.p>

            <div className="relative mt-9 flex min-h-24 items-center justify-center gap-4 md:justify-start">
              <MagneticButton
                onClick={() => {
                  markInteracted();
                  next(700);
                }}
                className="min-w-28 text-base"
              >
                Yes
              </MagneticButton>
              {!onlyYes && (
                <RunawayButton onGiveUp={() => setOnlyYes(true)} label="No" />
              )}
            </div>
            {onlyYes && (
              <p className="mt-4 text-sm text-[var(--ink-muted)]">
                That&apos;s a good gurrll. Only yes was ever allowed.
              </p>
            )}
          </motion.div>

          <motion.button
            type="button"
            onDoubleClick={() => easterEgg("puppy")}
            initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[320px]"
            aria-label="Golden retriever puppy with a rose"
          >
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square drop-shadow-[0_25px_50px_rgba(214,69,80,0.28)]"
            >
              <Image
                src="/stickers/puppy-rose.png"
                alt="Cute puppy holding a rose"
                fill
                priority
                className="object-contain"
                sizes="320px"
              />
            </motion.div>
            <p className="mt-3 text-center font-[family-name:var(--font-script)] text-xl text-[var(--rose)]">
              a rose, for my favorite person
            </p>
          </motion.button>
        </div>
      </SectionShell>
    </GridPaper>
  );
}
