"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { passport } from "@/data/content";
import { sounds } from "@/lib/sounds";

const COLORS = [
  "#FF8A65",
  "#F48FB1",
  "#FFD54F",
  "#81C784",
  "#64B5F6",
  "#CE93D8",
  "#EF5350",
  "#4DB6AC",
  "#FF7043",
  "#BA68C8",
];

function RansomLine({ text, startColor = 0 }: { text: string; startColor?: number }) {
  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {text.split("").map((letter, i) => (
        <motion.span
          key={`${text}-${letter}-${i}`}
          initial={{ y: 20, opacity: 0, rotate: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            rotate: i % 2 === 0 ? -5 : 6,
          }}
          transition={{ delay: 0.04 * i, type: "spring", stiffness: 220 }}
          className="inline-flex h-8 w-7 items-center justify-center rounded-md text-sm font-bold text-white shadow-[0_5px_0_rgba(0,0,0,0.08)] sm:h-10 sm:w-9 sm:rounded-lg sm:text-base md:h-12 md:w-11 md:text-lg"
          style={{ background: COLORS[(startColor + i) % COLORS.length] }}
        >
          {letter}
        </motion.span>
      ))}
    </div>
  );
}

export function Passport() {
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setStamped(true);
      sounds.stamp();
    }, 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <SectionShell className="relative overflow-x-hidden bg-[radial-gradient(circle_at_15%_10%,#ffe0ec,transparent_40%),radial-gradient(circle_at_90%_20%,#e8d5f2,transparent_35%),linear-gradient(180deg,#fff7fb,#fff1e8)] px-4 py-12 md:py-16">
      <StickerScatter set="passport" density="normal" />

      <div className="relative z-10 mx-auto w-full max-w-lg">
        <div className="mb-8 space-y-3 text-center">
          <RansomLine text="FRIENDSHIP" />
          <RansomLine text="PASS" startColor={4} />
          <p className="pt-2 font-[family-name:var(--font-script)] text-2xl text-[var(--rose)]">
            forever membership, no fine print
          </p>
        </div>

        <motion.div
          initial={{ rotateX: 18, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="relative overflow-hidden rounded-[1.75rem] border-[3px] border-[#f3c4d0] bg-[#fffaf2] p-6 shadow-[8px_8px_0_rgba(232,90,107,0.12),0_24px_60px_rgba(80,50,40,0.1)] md:p-8"
          style={{
            backgroundImage:
              "radial-gradient(rgba(232,90,107,0.05) 0.7px, transparent 0.7px)",
            backgroundSize: "5px 5px",
          }}
        >
          <dl className="space-y-3 font-mono text-sm text-[var(--ink)] md:text-base">
            {[
              ["Member", passport.member],
              ["Friend", passport.friend],
              ["Status", passport.status],
              ["Plan", passport.plan],
              ["Expiry", passport.expiry],
              ["Renewal", passport.renewal],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-[var(--ink-muted)]">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border-t border-dashed border-[#e0d0be] pt-5">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Benefits
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {passport.benefits.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.07 }}
                  className="rounded-full bg-[linear-gradient(135deg,#ffe4ec,#fff3e8)] px-3 py-2 text-sm shadow-sm"
                >
                  {b}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ scale: 1.4, opacity: 0, rotate: -20 }}
            animate={
              stamped
                ? { scale: 1, opacity: 1, rotate: -12 }
                : { scale: 1.4, opacity: 0, rotate: -20 }
            }
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
            className="pointer-events-none absolute bottom-8 right-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[var(--rose)] bg-white/40 text-center text-[10px] font-bold uppercase leading-tight tracking-wider text-[var(--rose)] backdrop-blur-sm"
          >
            Forever
            <br />
            Besties
          </motion.div>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <ContinueButton label="Stamp accepted" delay={500} />
        </div>
      </div>
    </SectionShell>
  );
}
