"use client";

import { motion } from "framer-motion";
import { Cake, PartyPopper } from "lucide-react";
import { useEffect, useRef } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { SparklesText } from "@/components/ui/sparkles-text";
import { CONFIG } from "@/data/config";
import { sounds } from "@/lib/sounds";

export function BirthdayScreen() {
  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    sounds.confetti();
    const id = window.setInterval(() => {
      confettiRef.current?.fire({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#E85A6B", "#F8D7E3", "#F5E6A8", "#E8D5F2"],
      });
    }, 500);
    window.setTimeout(() => window.clearInterval(id), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <SectionShell className="overflow-x-hidden bg-[radial-gradient(circle_at_top,#ffe4ec,transparent_45%),linear-gradient(180deg,#fff8fb,#fff1f5)] px-6">
      <Confetti
        ref={confettiRef}
        manualstart
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />
      <StickerScatter set="birthday" density="normal" />
      <FloatingHearts dense />
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute top-full h-24 w-10 rounded-full"
          style={{
            left: `${12 + i * 18}%`,
            background:
              i % 2 === 0
                ? "linear-gradient(#f8a5b8,#e85a6b)"
                : "linear-gradient(#f5e6a8,#f0c27b)",
          }}
          animate={{ y: ["0vh", "-120vh"] }}
          transition={{
            duration: 7 + i,
            delay: i * 0.35,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="mb-4 flex items-center gap-3 text-[var(--rose)]">
          <Cake strokeWidth={1.5} />
          <PartyPopper strokeWidth={1.5} />
        </div>
        <SparklesText
          className="font-[family-name:var(--font-display)] text-5xl tracking-tight text-[var(--ink)] md:text-7xl"
          colors={{ first: "#E85A6B", second: "#F5E6A8" }}
        >
          Happy Birthday
        </SparklesText>
        <span className="mt-2 block font-[family-name:var(--font-script)] text-5xl text-[var(--rose)] md:text-6xl">
          {CONFIG.name}
        </span>
        <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-muted)]">
          Today isn&apos;t just your birthday...
          <br />
          It&apos;s also Friendship Day.
          <br />
          <span className="font-medium text-[var(--ink)]">Lucky me :)</span>
        </p>
        <div className="mt-10">
          <ContinueButton label="Open the adventure" delay={400} />
        </div>
      </motion.div>
    </SectionShell>
  );
}
