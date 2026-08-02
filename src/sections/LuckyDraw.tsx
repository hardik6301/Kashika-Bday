"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { wheelRewards } from "@/data/content";
import { sounds } from "@/lib/sounds";

/** Split long reward names onto two lines for the wheel wedges */
function formatLabel(label: string) {
  const parts = label.trim().split(/\s+/);
  if (parts.length < 2) return [label];
  if (label.length <= 9) return [label];
  const mid = Math.ceil(parts.length / 2);
  return [parts.slice(0, mid).join(" "), parts.slice(mid).join(" ")];
}

export function LuckyDraw() {
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);

  const slices = useMemo(() => {
    const angle = 360 / wheelRewards.length;
    return wheelRewards.map((label, i) => ({
      label,
      lines: formatLabel(label),
      start: i * angle,
      mid: i * angle + angle / 2,
      color: i % 2 === 0 ? "#E85A6B" : "#F8D7E3",
      ink: i % 2 === 0 ? "#fff8f6" : "#2b2330",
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
          <div className="absolute left-1/2 top-[-10px] z-10 h-0 w-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[14px] border-l-transparent border-r-transparent border-t-[var(--ink)]" />
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 3.1, ease: [0.15, 0.8, 0.2, 1] }}
            className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white shadow-[0_20px_50px_rgba(214,69,80,0.2)] sm:h-72 sm:w-72"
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
            {/* SVG labels stay inside each wedge */}
            <svg
              viewBox="0 0 288 288"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden
            >
              {slices.map((s) => {
                // Place text in the radial middle of the wedge, upright-ish
                const rad = ((s.mid - 90) * Math.PI) / 180;
                const radius = 88; // inward from rim so long words don't clip
                const x = 144 + Math.cos(rad) * radius;
                const y = 144 + Math.sin(rad) * radius;
                // Keep text readable: flip when in bottom half
                const flip = s.mid > 90 && s.mid < 270;
                const rotate = s.mid + (flip ? 180 : 0);

                return (
                  <g
                    key={s.label}
                    transform={`translate(${x} ${y}) rotate(${rotate})`}
                  >
                    {s.lines.map((line, li) => (
                      <text
                        key={`${s.label}-${li}`}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        y={(li - (s.lines.length - 1) / 2) * 12}
                        fill={s.ink}
                        style={{
                          fontSize: s.lines.some((l) => l.length > 8) ? 10 : 11,
                          fontWeight: 700,
                          letterSpacing: "0.01em",
                        }}
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </svg>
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
