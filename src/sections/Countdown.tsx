"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { SectionShell } from "@/components/ui/SectionShell";
import { Meteors } from "@/components/ui/meteors";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { useExperience } from "@/hooks/useExperience";

export function Countdown() {
  const { next } = useExperience();

  useEffect(() => {
    const t = window.setTimeout(() => next(0), 7200);
    return () => window.clearTimeout(t);
  }, [next]);

  return (
    <SectionShell className="overflow-x-hidden bg-[radial-gradient(circle_at_top,#1b2438,#07090f)] px-6 text-white">
      {[...Array(28)].map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-white"
          style={{
            left: `${(i * 17) % 100}%`,
            top: `${(i * 13) % 100}%`,
          }}
          animate={{ opacity: [0.15, 0.9, 0.15], scale: [1, 1.4, 1] }}
          transition={{ duration: 2 + (i % 4), repeat: Infinity, delay: i * 0.1 }}
        />
      ))}
      <Meteors number={18} />
      <motion.div
        className="pointer-events-none absolute right-[18%] top-[18%] h-20 w-20 rounded-full bg-[#f7f1d8]/80 blur-[1px]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-xl text-center">
        <TypingAnimation
          words={[
            "I don't really know how to make perfect gifts...",
            "So I made memories into a website.",
          ]}
          className="font-[family-name:var(--font-script)] text-3xl leading-relaxed text-white md:text-4xl"
          typeSpeed={36}
          deleteSpeed={18}
          pauseDelay={1200}
          loop={false}
          startOnView={false}
        />
      </div>
    </SectionShell>
  );
}
