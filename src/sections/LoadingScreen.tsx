"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { loadingCompliments, loadingLines } from "@/data/content";
import { useExperience } from "@/hooks/useExperience";
import { pickRandom } from "@/lib/utils";

export function LoadingScreen() {
  const { next } = useExperience();
  const [lineIdx, setLineIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [compliment] = useState(() => pickRandom(loadingCompliments));

  useEffect(() => {
    const lineTimer = window.setInterval(() => {
      setLineIdx((i) => Math.min(i + 1, loadingLines.length - 1));
    }, 650);
    const progTimer = window.setInterval(() => {
      setProgress((p) => Math.min(p + 3, 100));
    }, 90);
    const done = window.setTimeout(() => next(300), 3600);
    return () => {
      window.clearInterval(lineTimer);
      window.clearInterval(progTimer);
      window.clearTimeout(done);
    };
  }, [next]);

  return (
    <section className="flex min-h-[100dvh] items-center justify-center bg-[#0b0b0c] px-6 text-white">
      <div className="w-full max-w-md">
        <p className="mb-8 text-xs uppercase tracking-[0.28em] text-white/40">
          {compliment}
        </p>
        <div className="space-y-3 font-mono text-sm text-white/85">
          {loadingLines.slice(0, lineIdx + 1).map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className={i === lineIdx ? "text-white" : "text-white/45"}
            >
              {line}
            </motion.p>
          ))}
        </div>
        <div className="mt-10 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-[linear-gradient(90deg,#f8a5b8,#e85a6b,#f5d76e)]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: [0.32, 0.72, 0, 1] }}
          />
        </div>
        <p className="mt-3 text-right text-xs text-white/40">{progress}%</p>
      </div>
    </section>
  );
}
