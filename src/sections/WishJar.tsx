"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { SectionShell } from "@/components/ui/SectionShell";
import { wishes } from "@/data/content";
import { useExperience } from "@/hooks/useExperience";
import { sounds } from "@/lib/sounds";

const positions = [
  { left: "18%", top: "22%" },
  { left: "58%", top: "12%" },
  { left: "72%", top: "40%" },
  { left: "14%", top: "58%" },
  { left: "46%", top: "68%" },
  { left: "30%", top: "8%" },
  { left: "66%", top: "62%" },
  { left: "42%", top: "38%" },
];

export function WishJar() {
  const { easterEgg } = useExperience();
  const [opened, setOpened] = useState<number[]>([]);
  const [active, setActive] = useState<string | null>(null);

  return (
    <SectionShell className="overflow-x-hidden bg-[radial-gradient(circle_at_center,#ffeaf2,#f7f1ff)] px-4 py-16">
      <FloatingHearts />
      <div className="relative z-10 mx-auto w-full max-w-lg text-center">
        <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl">
          Wish Jar
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          Tap the hearts. Keep the wishes.
        </p>

        <div className="relative mx-auto mt-14 h-72 w-full max-w-md">
          {wishes.map((wish, i) => {
            const pos = positions[i % positions.length];
            const isOpen = opened.includes(i);
            return (
              <motion.button
                key={wish}
                type="button"
                disabled={isOpen}
                onClick={() => {
                  sounds.click();
                  setOpened((o) => [...o, i]);
                  setActive(wish);
                  if (i === 2) easterEgg("heart");
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: pos.left, top: pos.top }}
                animate={{
                  y: [0, -8, 0],
                  scale: isOpen ? 0.7 : 1,
                  opacity: isOpen ? 0.35 : 1,
                }}
                transition={{
                  y: { duration: 2.4 + i * 0.15, repeat: Infinity },
                  opacity: { duration: 0.3 },
                }}
              >
                <Heart
                  size={28 + (i % 3) * 4}
                  className="fill-[var(--rose)] text-[var(--rose)]"
                  strokeWidth={1.25}
                />
              </motion.button>
            );
          })}
        </div>

        <div className="mx-auto mt-4 min-h-16 max-w-md rounded-2xl bg-white/70 px-5 py-4 backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.p
              key={active ?? "idle"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-[family-name:var(--font-script)] text-2xl text-[var(--ink)]"
            >
              {active ?? "A wish is waiting..."}
            </motion.p>
          </AnimatePresence>
        </div>

        {opened.length >= 3 && (
          <div className="mt-8 flex justify-center">
            <ContinueButton label="Visit the memory wall" delay={400} />
          </div>
        )}
      </div>
    </SectionShell>
  );
}
