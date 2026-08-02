"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/hooks/useExperience";

export function Toast() {
  const { toast } = useExperience();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-6 z-40 flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ y: -24, opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            className="rounded-full border border-white/50 bg-white/80 px-5 py-2.5 text-sm font-medium text-[var(--ink)] shadow-[0_12px_40px_rgba(60,40,50,0.12)] backdrop-blur-xl"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
