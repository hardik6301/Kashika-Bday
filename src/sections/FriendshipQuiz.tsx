"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { quiz } from "@/data/content";
import { sounds } from "@/lib/sounds";

export function FriendshipQuiz() {
  const [index, setIndex] = useState(0);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const q = quiz[index];

  const answer = (option: string) => {
    if (option === q.correct) {
      sounds.success();
      setMsg("Correct.");
      if (index >= quiz.length - 1) {
        setDone(true);
      } else {
        window.setTimeout(() => {
          setIndex((i) => i + 1);
          setMsg("");
        }, 700);
      }
    } else {
      sounds.whoosh();
      setMsg(q.wrongMsg);
    }
  };

  return (
    <SectionShell className="bg-[#fff9f4] px-4 py-16">
      <div className="mx-auto w-full max-w-lg text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose)]">
          Friendship Quiz
        </p>
        <AnimatePresence mode="wait">
          <motion.div
            key={q.q}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-4xl">
              {q.q}
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {q.options.map((opt) => (
                <MagneticButton
                  key={opt}
                  variant={opt === "Both" ? "soft" : "outline"}
                  onClick={() => answer(opt)}
                >
                  {opt}
                </MagneticButton>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <p className="mt-6 min-h-6 text-sm font-medium text-[var(--rose)]">
          {msg}
        </p>
        {done && (
          <div className="mt-8">
            <ContinueButton label="Spin your luck" delay={350} />
          </div>
        )}
      </div>
    </SectionShell>
  );
}
