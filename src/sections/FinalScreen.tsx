"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useRef } from "react";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { SparklesText } from "@/components/ui/sparkles-text";
import { CONFIG } from "@/data/config";
import { sounds } from "@/lib/sounds";

export function FinalScreen() {
  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    sounds.confetti();
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const id = window.setInterval(() => {
      confettiRef.current?.fire({
        particleCount: mobile ? 28 : 55,
        spread: mobile ? 65 : 80,
        origin: { y: 0.7 },
        colors: ["#E85A6B", "#F8D7E3", "#F5E6A8", "#E8D5F2", "#ffffff"],
      });
    }, mobile ? 700 : 450);
    window.setTimeout(() => window.clearInterval(id), mobile ? 1800 : 2500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <AuroraBackground className="min-h-[100dvh]">
      <SectionShell className="relative overflow-x-hidden bg-transparent px-4 sm:px-6">
        <Confetti
          ref={confettiRef}
          manualstart
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />
        <StickerScatter set="final" density="normal" />
        <FloatingHearts dense />
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
          className="relative z-10 flex max-w-2xl flex-col items-center px-1 text-center"
        >
          <Heart
            className="mb-4 fill-[var(--rose)] text-[var(--rose)]"
            size={36}
            strokeWidth={1.25}
          />
          <SparklesText
            className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)] sm:text-5xl md:text-7xl"
            colors={{ first: "#E85A6B", second: "#9B7DB5" }}
          >
            Happy Birthday
          </SparklesText>
          <span className="mt-2 block font-[family-name:var(--font-script)] text-4xl text-[var(--rose)] sm:text-5xl md:text-6xl">
            {CONFIG.name}
          </span>
          <p className="mt-4 text-lg text-[var(--ink)]">Happy Friendship Day</p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-muted)]">
            Thank you for being one of my favorite people.
          </p>
          <p className="mt-8 font-[family-name:var(--font-script)] text-2xl text-[var(--lavender-deep)]">
            Forever stamped. Forever besties.
          </p>
        </motion.div>
      </SectionShell>
    </AuroraBackground>
  );
}
