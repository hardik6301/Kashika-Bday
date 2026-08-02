"use client";

import { useEffect, useRef } from "react";
import { useExperience } from "@/hooks/useExperience";
import { CONFIG } from "@/data/config";

function clampVolume(v: number) {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

/**
 * Loops soft background music after first interaction.
 * File: public/music/bg.mp3
 */
export function SoftMusic() {
  const { musicOn, step } = useExperience();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(CONFIG.musicSrc);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      audio.pause();
      try {
        audio.src = "";
        audio.load();
      } catch {
        /* ignore */
      }
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const target = clampVolume(
      !musicOn
        ? 0
        : step === "final" || step === "countdown"
          ? 0.18
          : step === "loading"
            ? 0.08
            : step === "lock"
              ? 0.1
              : 0.14
    );

    let raf = 0;
    const startVol = clampVolume(audio.volume);
    const t0 = performance.now();
    const fadeMs = musicOn ? 800 : 350;

    const fade = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / fadeMs));
      audio.volume = clampVolume(startVol + (target - startVol) * p);
      if (p < 1) {
        raf = requestAnimationFrame(fade);
      } else if (!musicOn) {
        audio.volume = 0;
        audio.pause();
      }
    };

    if (musicOn) {
      void audio.play().catch(() => {
        /* still blocked until a real user gesture in some browsers */
      });
    }
    raf = requestAnimationFrame(fade);

    return () => cancelAnimationFrame(raf);
  }, [musicOn, step]);

  return null;
}
