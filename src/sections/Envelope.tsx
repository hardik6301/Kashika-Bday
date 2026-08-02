"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GridPaper } from "@/components/ui/GridPaper";
import { SectionShell } from "@/components/ui/SectionShell";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { useExperience } from "@/hooks/useExperience";
import { sounds } from "@/lib/sounds";

export function Envelope() {
  const { next, markInteracted } = useExperience();
  const [open, setOpen] = useState(false);

  const openEnvelope = () => {
    if (open) return;
    markInteracted();
    sounds.envelope();
    setOpen(true);
    window.setTimeout(() => next(0), 1800);
  };

  return (
    <GridPaper withBlobs>
      <StickerScatter set="letter" density="light" />
      <SectionShell className="relative z-10 px-6">
        <div className="mx-auto flex w-full max-w-md flex-col items-center">
          <motion.button
            type="button"
            onClick={openEnvelope}
            className="relative h-56 w-72 focus:outline-none"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 rounded-2xl bg-[#f7c9d4] shadow-[0_20px_50px_rgba(214,69,80,0.2)]" />
            <motion.div
              className="absolute inset-x-0 top-0 h-28 origin-top rounded-t-2xl bg-[#f3b4c4]"
              animate={open ? { rotateX: 180, opacity: 0.35 } : { rotateX: 0 }}
              transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
              style={{ transformStyle: "preserve-3d" }}
            />
            <motion.div
              className="absolute left-1/2 top-20 h-36 w-56 -translate-x-1/2 rounded-xl bg-white px-4 py-5 text-left shadow-lg"
              animate={
                open
                  ? { y: -70, opacity: 1 }
                  : { y: 20, opacity: 0.85 }
              }
              transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            >
              <p className="font-[family-name:var(--font-script)] text-2xl text-[var(--rose)]">
                For Kashika
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                A little note is waiting inside...
              </p>
              <div className="absolute -left-2 -top-2 h-8 w-10 rotate-[-18deg] rounded-sm bg-[#c7b6e8]" />
            </motion.div>
            <div className="absolute bottom-10 left-1/2 h-5 w-28 -translate-x-1/2 rounded-full bg-[#c9a27a]/30 blur-[1px]" />
          </motion.button>

          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="mt-8 font-[family-name:var(--font-script)] text-2xl text-[var(--rose)]"
          >
            Tap here to open
          </motion.p>
        </div>
      </SectionShell>
    </GridPaper>
  );
}
