"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Delete, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { CONFIG } from "@/data/config";
import { useExperience } from "@/hooks/useExperience";
import { sounds } from "@/lib/sounds";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { StickerScatter } from "@/components/ui/StickerScatter";
import { SparklesText } from "@/components/ui/sparkles-text";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

export function LockScreen() {
  const { unlock, markInteracted } = useExperience();
  const [phase, setPhase] = useState<"swipe" | "pin">("swipe");
  const [pin, setPin] = useState("");
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (pin.length !== CONFIG.passcode.length) return;
    if (pin === CONFIG.passcode) {
      setSuccess(true);
      markInteracted();
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(40);
      }
      window.setTimeout(() => unlock(), 700);
    } else {
      sounds.whoosh();
      setShake(true);
      window.setTimeout(() => {
        setShake(false);
        setPin("");
      }, 450);
    }
  }, [pin, unlock, markInteracted]);

  const press = (key: string) => {
    if (success) return;
    if (key === "del") {
      setPin((p) => p.slice(0, -1));
      return;
    }
    if (!key || pin.length >= CONFIG.passcode.length) return;
    sounds.click();
    setPin((p) => p + key);
  };

  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-between overflow-hidden bg-[linear-gradient(180deg,#d9ecff_0%,#f7fbff_40%,#ffe8f1_100%)]">
      <StickerScatter set="lock" density="rich" />
      <FloatingHearts />

      {/* Top photo strip — Magic UI Marquee */}
      <div className="relative z-[6] w-full pt-4 md:pt-6">
        <PhotoStrip size="md" />
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 py-6">
        <AnimatePresence mode="wait">
          {phase === "swipe" ? (
            <motion.div
              key="swipe"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex w-full max-w-md flex-col items-center text-center"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="mb-5 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-[1.6rem] border-[3px] border-white/80 bg-white/75 p-4 shadow-[0_16px_40px_rgba(50,80,120,0.14)] backdrop-blur-xl"
              >
                <Smartphone className="text-[var(--sky)]" size={32} strokeWidth={1.5} />
              </motion.div>

              <SparklesText
                className="font-[family-name:var(--font-script)] text-4xl text-[var(--ink)] md:text-5xl"
                colors={{ first: "#E85A6B", second: "#6EA8D9" }}
                sparklesCount={12}
              >
                Someone left you something...
              </SparklesText>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--ink-muted)]">
                A tiny secret adventure, wrapped like a gift.
              </p>

              <motion.button
                type="button"
                onClick={() => {
                  markInteracted();
                  sounds.click();
                  setPhase("pin");
                }}
                className="mt-10 flex cursor-pointer flex-col items-center gap-3 text-[var(--ink-muted)]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <div className="h-10 w-[2px] rounded-full bg-[var(--sky)]/50" />
                <span className="rounded-full border border-white/70 bg-white/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] shadow-sm backdrop-blur-md">
                  Swipe up
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="pin"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: 1,
                scale: success ? 1.02 : 1,
                x: shake ? [0, -10, 10, -8, 8, 0] : 0,
              }}
              className="relative z-10 w-full max-w-[340px] rounded-[2rem] border-[3px] border-white/70 bg-white/80 p-6 shadow-[0_30px_80px_rgba(40,60,90,0.14)] backdrop-blur-2xl"
            >
              <p className="text-center text-lg font-semibold tracking-tight text-[var(--ink)]">
                Only {CONFIG.name} can unlock this
              </p>
              <p className="mt-2 text-center text-xs uppercase tracking-[0.18em] text-[var(--sky)]">
                A little surprise awaits
              </p>
              <p className="mt-5 text-center font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
                For {CONFIG.name}
              </p>
              <p className="mt-2 text-center text-sm text-[var(--ink-muted)]">
                {CONFIG.passcodeHint}
              </p>

              <div className="mt-6 flex justify-center gap-3">
                {Array.from({ length: CONFIG.passcode.length }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-full border border-[var(--sky)] transition-colors duration-300 ${
                      i < pin.length ? "bg-[var(--sky)]" : "bg-transparent"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {KEYS.map((key, i) =>
                  key === "" ? (
                    <span key={i} />
                  ) : (
                    <button
                      key={i}
                      type="button"
                      onClick={() => press(key)}
                      className="flex h-14 cursor-pointer items-center justify-center rounded-full text-xl font-medium text-[var(--ink)] transition hover:bg-black/5 active:scale-95"
                    >
                      {key === "del" ? (
                        <Delete size={20} strokeWidth={1.5} />
                      ) : (
                        key
                      )}
                    </button>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom photo strip — reverse marquee */}
      <div className="relative z-[6] w-full pb-4 md:pb-6">
        <PhotoStrip reverse size="sm" />
      </div>
    </section>
  );
}
