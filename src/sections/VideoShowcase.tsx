"use client";

import { motion } from "framer-motion";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { CONFIG } from "@/data/config";

export function VideoShowcase() {
  return (
    <SectionShell
      center={false}
      className="bg-[linear-gradient(180deg,#1a1420,#2a1f2e)] px-4 py-16 text-white"
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">
            For showcasing her
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
            This is {CONFIG.name}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
            A little clip, because photos alone could never keep up.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="mx-auto mt-10 overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/40 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
        >
          <div className="overflow-hidden rounded-[1.35rem]">
            <video
              src={CONFIG.videoSrc}
              controls
              playsInline
              className="aspect-[9/16] max-h-[70vh] w-full object-cover md:aspect-video md:max-h-[520px]"
            />
          </div>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <ContinueButton label="Almost there" delay={600} />
        </div>
      </div>
    </SectionShell>
  );
}
