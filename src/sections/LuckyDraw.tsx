"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { wheelRewards } from "@/data/content";
import { sounds } from "@/lib/sounds";

export function LuckyDraw() {
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);

  const slices = useMemo(() => {
    const angle = 360 / wheelRewards.length;
    return wheelRewards.map((label, i) => ({
      label,
      start: i * angle,
      color: i % 2 === 0 ? "#E85A6B" : "#F8D7E3",
    }));
  }, []);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    sounds.whoosh();
    const index = Math.floor(Math.random() * wheelRewards.length);
    const angle = 360 / wheelRewards.length;
    const extra = 360 * 5 + (360 - index * angle - angle / 2);
    setRotation((r) => r + extra);
    window.setTimeout(() => {
      setPrize(wheelRewards[index]);
      setSpinning(false);
      sounds.success();
    }, 3200);
  };

  return (
    <SectionShell className="bg-[linear-gradient(180deg,#fff4f7,#fffaf2)] px-4 py-16">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl">
          Lucky Draw
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          Fate, but make it bestie-coded.
        </p>

        <div className="relative mt-10">
          <div className="absolute left-1/2 top-[-8px] z-10 h-0 w-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[14px] border-l-transparent border-r-transparent border-t-[var(--ink)]" />
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 3.1, ease: [0.15, 0.8, 0.2, 1] }}
            className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white shadow-[0_20px_50px_rgba(214,69,80,0.2)]"
            style={{
              background: `conic-gradient(${slices
                .map(
                  (s, idx) =>
                    `${s.color} ${(idx * 360) / slices.length}deg ${
                      ((idx + 1) * 360) / slices.length
                    }deg`
                )
                .join(",")})`,
            }}
          >
            {slices.map((s) => (
              <span
                key={s.label}
                className="absolute left-1/2 top-1/2 origin-left text-[10px] font-semibold text-[var(--ink)]"
                style={{
                  transform: `rotate(${s.start + 180 / slices.length}deg) translate(54px, -50%)`,
                }}
              >
                {s.label}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="mt-8">
          <MagneticButton onClick={spin} disabled={spinning}>
            {spinning ? "Spinning..." : "Spin"}
          </MagneticButton>
        </div>

        {prize && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 font-[family-name:var(--font-script)] text-3xl text-[var(--rose)]"
          >
            You won: {prize}
          </motion.p>
        )}

        {prize && (
          <div className="mt-8">
            <ContinueButton label="Cake time" delay={400} />
          </div>
        )}
      </div>
    </SectionShell>
  );
}
