"use client";

import { motion } from "framer-motion";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { roastMeters } from "@/data/content";

export function RoastMeter() {
  return (
    <SectionShell className="bg-[radial-gradient(circle_at_top,#ffe8ee,#fff8f4)] px-4 py-16">
      <div className="mx-auto w-full max-w-2xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose)]">
            Scientifically accurate
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
            Roast Meter
          </h2>
        </div>

        <div className="mt-10 space-y-5">
          {roastMeters.map((meter, i) => (
            <div
              key={meter.label}
              className="rounded-2xl bg-white/75 p-4 shadow-[0_10px_30px_rgba(80,40,50,0.06)] backdrop-blur-md"
            >
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-[var(--ink)]">
                  {meter.label}
                </span>
                <span className="font-mono text-[var(--rose)]">
                  {meter.display}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-black/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${meter.value}%` }}
                  transition={{
                    delay: 0.15 + i * 0.1,
                    duration: 0.9,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="h-full rounded-full bg-[linear-gradient(90deg,#f8a5b8,#e85a6b)]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ContinueButton label="Balance with compliments" delay={350} />
        </div>
      </div>
    </SectionShell>
  );
}
