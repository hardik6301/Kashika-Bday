"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CONFIG,
  LOCKED_OVERFLOW_STEPS,
  STEP_ORDER,
  type StepId,
} from "@/data/config";
import { sounds } from "@/lib/sounds";

type Toast = { id: number; message: string } | null;

type ExperienceContextValue = {
  step: StepId;
  unlocked: boolean;
  musicOn: boolean;
  toast: Toast;
  canScroll: boolean;
  next: (delayMs?: number) => void;
  goTo: (step: StepId) => void;
  unlock: () => void;
  markInteracted: () => void;
  showToast: (message: string) => void;
  toggleMusic: () => void;
  easterEgg: (key: string) => void;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<StepId>("lock");
  const [unlocked, setUnlocked] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [eggs, setEggs] = useState<Record<string, boolean>>({});

  const canScroll = !LOCKED_OVERFLOW_STEPS.includes(step);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((t) => (t?.id === id ? null : t));
    }, 2800);
  }, []);

  const goTo = useCallback((nextStep: StepId) => {
    setStep(nextStep);
  }, []);

  const next = useCallback((delayMs = 0) => {
    const advance = () => {
      setStep((current) => {
        const idx = STEP_ORDER.indexOf(current);
        const upcoming = STEP_ORDER[idx + 1];
        if (!upcoming) return current;
        if (upcoming === "passport") {
          showToast("Achievement Unlocked: Best Friend");
        }
        if (upcoming === "letter") {
          showToast("Achievement Unlocked: Soft Launch");
        }
        if (upcoming === "final") {
          showToast("Achievement Unlocked: Favorite Person");
        }
        return upcoming;
      });
    };
    if (delayMs > 0) window.setTimeout(advance, delayMs);
    else advance();
  }, [showToast]);

  const unlock = useCallback(() => {
    setUnlocked(true);
    sounds.unlock();
    showToast("Welcome in, " + CONFIG.name);
    setStep("loading");
  }, [showToast]);

  const markInteracted = useCallback(() => {
    if (!interacted) {
      setInteracted(true);
      setMusicOn(true);
    }
  }, [interacted]);

  const toggleMusic = useCallback(() => {
    setMusicOn((v) => !v);
  }, []);

  const easterEgg = useCallback(
    (key: string) => {
      if (eggs[key]) return;
      setEggs((e) => ({ ...e, [key]: true }));
      sounds.success();
      showToast(
        key === "puppy"
          ? "Easter egg: Double-tap puppy discovered"
          : key === "cake"
            ? "Easter egg: Cake tapped too many times"
            : "Easter egg: Secret heart found"
      );
    },
    [eggs, showToast]
  );

  const value = useMemo(
    () => ({
      step,
      unlocked,
      musicOn,
      toast,
      canScroll,
      next,
      goTo,
      unlock,
      markInteracted,
      showToast,
      toggleMusic,
      easterEgg,
    }),
    [
      step,
      unlocked,
      musicOn,
      toast,
      canScroll,
      next,
      goTo,
      unlock,
      markInteracted,
      showToast,
      toggleMusic,
      easterEgg,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used within provider");
  return ctx;
}
