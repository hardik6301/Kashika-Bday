"use client";

import { motion } from "framer-motion";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { timeline } from "@/data/content";

export function Timeline() {
  return (
    <SectionShell
      center={false}
      className="bg-[linear-gradient(180deg,#fff8f2,#ffeef5)] px-4 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose)]">
            Chapter seven
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl tracking-tight md:text-5xl">
            Friendship Timeline
          </h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-6 pt-2 [scrollbar-width:thin]">
          {timeline.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              whileHover={{ y: -8, rotate: i % 2 === 0 ? -1 : 1 }}
              className="min-w-[260px] max-w-[280px] shrink-0 rounded-[1.5rem] border border-white/70 bg-white/80 p-5 shadow-[0_16px_40px_rgba(80,40,50,0.08)] backdrop-blur-md"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--rose)]">
                {item.year}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-script)] text-3xl text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.note}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <ContinueButton label="Search the archives" delay={400} />
        </div>
      </div>
    </SectionShell>
  );
}
