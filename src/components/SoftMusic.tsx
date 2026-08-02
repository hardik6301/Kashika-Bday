"use client";

import { useEffect, useRef } from "react";
import { useExperience } from "@/hooks/useExperience";
import { CONFIG } from "@/data/config";

/**
 * Loops soft background music after first interaction.
 * Drop your own file at public/music/bg.mp3 to replace the gentle ambient loop.
 * (Copyrighted tracks like Uff Yeh Noor should be added by you locally.)
 */
export function SoftMusic() {
  const { musicOn, step } = useExperience();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio(CONFIG.musicSrc);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audioRef.current = audio;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const shouldPlay = musicOn && step !== "lock";
    const target =
      step === "final" || step === "countdown"
        ? 0.38
        : step === "loading"
          ? 0.18
          : 0.28;

    try {
      if (shouldPlay) {
        void audio.play().catch(() => {
          /* autoplay may still be blocked until gesture — markInteracted handles that */
        });
        const start = audio.volume;
        const t0 = performance.now();
        const fade = (now: number) => {
          const p = Math.min(1, (now - t0) / 700);
          audio.volume = start + (target - start) * p;
          if (p < 1) requestAnimationFrame(fade);
        };
        requestAnimationFrame(fade);
      } else {
        const start = audio.volume;
        const t0 = performance.now();
        const fade = (now: number) => {
          const p = Math.min(1, (now - t0) / 400);
          audio.volume = start * (1 - p);
          if (p < 1) requestAnimationFrame(fade);
          else audio.pause();
        };
        requestAnimationFrame(fade);
      }
    } catch {
      /* never crash for audio */
    }
  }, [musicOn, step]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      audioSrcCleanup(audio);
      audioRef.current = null;
    };
  }, []);

  return null;
}

function audioSrcCleanup(audio: HTMLAudioElement) {
  try {
    audio.src = "";
    audio.load();
  } catch {
    /* ignore */
  }
}
