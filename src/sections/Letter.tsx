"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { letterLines } from "@/data/content";

export function Letter() {
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (visibleLines >= letterLines.length) return;
    const t = window.setTimeout(() => setVisibleLines((v) => v + 1), 420);
    return () => window.clearTimeout(t);
  }, [visibleLines]);

  return (
    <SectionShell className="relative bg-[linear-gradient(180deg,#fff7f2,#ffe9f0)] px-4 py-16">
      <StickerScatter set="letter" density="light" />
      <div className="relative z-10 mx-auto w-full max-w-xl rounded-[1.75rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_70px_rgba(80,40,50,0.1)] backdrop-blur-xl md:p-10">
        <div className="space-y-2">
          {letterLines.slice(0, visibleLines).map((line, i) => (
            <motion.p
              key={`${line}-${i}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={
                i === 0
                  ? "font-[family-name:var(--font-script)] text-3xl text-[var(--rose)]"
                  : "text-[15px] leading-relaxed text-[var(--ink)] md:text-base"
              }
            >
              {line || "\u00A0"}
            </motion.p>
          ))}
          {visibleLines < letterLines.length && (
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block h-4 w-[2px] bg-[var(--rose)]"
            />
          )}
        </div>

        {visibleLines >= letterLines.length && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex justify-center"
          >
            <ContinueButton label="Okay but roast me" delay={400} />
          </motion.div>
        )}
      </div>
    </SectionShell>
  );
}
