"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionShell } from "@/components/ui/SectionShell";
import { useExperience } from "@/hooks/useExperience";
import { sounds } from "@/lib/sounds";

export function BirthdayCake() {
  const { easterEgg } = useExperience();
  const [lit, setLit] = useState(true);
  const [cut, setCut] = useState(false);
  const [taps, setTaps] = useState(0);
  const [micMsg, setMicMsg] = useState("Allow mic to blow, or just tap.");
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const blowOut = () => {
    if (!lit) return;
    setLit(false);
    sounds.success();
    window.setTimeout(() => setCut(true), 700);
  };

  const enableMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicMsg("Blow into the mic...");

      const loop = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 42) {
          blowOut();
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      setMicMsg("Mic blocked — tap the candles instead.");
    }
  };

  return (
    <SectionShell className="bg-[radial-gradient(circle_at_top,#ffe9f1,#fff8f2)] px-4 py-16">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl">
          Birthday Cake
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">{micMsg}</p>

        <motion.button
          type="button"
          onClick={() => {
            const nextTaps = taps + 1;
            setTaps(nextTaps);
            if (nextTaps >= 8) easterEgg("cake");
            if (lit) blowOut();
          }}
          className="relative mt-10"
          aria-label="Birthday cake"
        >
          <div className="relative mx-auto flex w-48 justify-center gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="relative flex flex-col items-center">
                {lit && (
                  <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="mb-1 h-4 w-3 rounded-full bg-[radial-gradient(circle,#ffd54f,#ff8a65)]"
                  />
                )}
                <div className="h-10 w-1.5 rounded-full bg-[#f5e6a8]" />
              </div>
            ))}
          </div>
          <div className="mx-auto mt-1 h-8 w-44 rounded-t-2xl bg-[#f8b4c4]" />
          <div className="mx-auto h-16 w-48 rounded-b-3xl bg-[#e85a6b]" />
          <div className="mx-auto mt-1 h-4 w-52 rounded-full bg-[#f0d9c4]" />
        </motion.button>

        {!cut && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <MagneticButton variant="outline" onClick={enableMic}>
              Use microphone
            </MagneticButton>
            <MagneticButton onClick={blowOut}>Tap to blow</MagneticButton>
          </div>
        )}

        {cut && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl bg-white/80 px-6 py-5 shadow-[0_12px_40px_rgba(80,40,50,0.08)]"
          >
            <p className="font-[family-name:var(--font-script)] text-2xl text-[var(--rose)]">
              Hidden message
            </p>
            <p className="mt-2 text-sm text-[var(--ink)]">
              May this year be softer, louder with laughter, and full of people
              who choose you back.
            </p>
            <div className="mt-6 flex justify-center">
              <ContinueButton label="Open the wish jar" delay={400} />
            </div>
          </motion.div>
        )}
      </div>
    </SectionShell>
  );
}
