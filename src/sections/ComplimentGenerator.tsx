"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { compliments } from "@/data/content";
import { pickRandom } from "@/lib/utils";

export function ComplimentGenerator() {
  const [fact, setFact] = useState("Tap to generate a fact.");
  const [spins, setSpins] = useState(0);

  return (
    <SectionShell className="bg-[linear-gradient(160deg,#f3e8ff,#fff6f8_50%,#fff8e8)] px-4 py-16">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <Sparkles className="text-[var(--lavender-deep)]" strokeWidth={1.5} />
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
          Compliment Generator
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          Every click is true. Scientifically.
        </p>

        <div className="mt-10 flex min-h-36 w-full items-center justify-center rounded-[2rem] border border-white/70 bg-white/70 px-6 py-8 shadow-[0_20px_50px_rgba(80,40,90,0.08)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={fact + spins}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              className="font-[family-name:var(--font-script)] text-3xl text-[var(--ink)] md:text-4xl"
            >
              {fact}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-8">
          <MagneticButton
            onClick={() => {
              setFact(pickRandom(compliments));
              setSpins((s) => s + 1);
            }}
          >
            Generate Fact
          </MagneticButton>
        </div>

        {spins >= 2 && (
          <div className="mt-8">
            <ContinueButton label="Pop quiz time" delay={300} />
          </div>
        )}
      </div>
    </SectionShell>
  );
}
