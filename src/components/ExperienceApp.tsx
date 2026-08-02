"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SoftMusic } from "@/components/SoftMusic";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Toast } from "@/components/ui/Toast";
import { useExperience } from "@/hooks/useExperience";
import type { StepId } from "@/data/config";
import { BirthdayCake } from "@/sections/BirthdayCake";
import { BirthdayScreen } from "@/sections/BirthdayScreen";
import { ComplimentGenerator } from "@/sections/ComplimentGenerator";
import { Countdown } from "@/sections/Countdown";
import { Envelope } from "@/sections/Envelope";
import { FakeChoice } from "@/sections/FakeChoice";
import { FinalScreen } from "@/sections/FinalScreen";
import { FriendshipQuiz } from "@/sections/FriendshipQuiz";
import { GoldenRetriever } from "@/sections/GoldenRetriever";
import { Letter } from "@/sections/Letter";
import { LoadingScreen } from "@/sections/LoadingScreen";
import { LockScreen } from "@/sections/LockScreen";
import { LuckyDraw } from "@/sections/LuckyDraw";
import { MemoryCarousel } from "@/sections/MemoryCarousel";
import { MemoryField } from "@/sections/MemoryField";
import { MemorySearch } from "@/sections/MemorySearch";
import { MemoryWall } from "@/sections/MemoryWall";
import { Passport } from "@/sections/Passport";
import { RoastMeter } from "@/sections/RoastMeter";
import { VideoShowcase } from "@/sections/VideoShowcase";
import { WishJar } from "@/sections/WishJar";

const STEPS: Record<StepId, React.ComponentType> = {
  lock: LockScreen,
  loading: LoadingScreen,
  birthday: BirthdayScreen,
  fakeChoice: FakeChoice,
  golden: GoldenRetriever,
  passport: Passport,
  memoryField: MemoryField,
  search: MemorySearch,
  carousel: MemoryCarousel,
  envelope: Envelope,
  letter: Letter,
  roast: RoastMeter,
  compliments: ComplimentGenerator,
  quiz: FriendshipQuiz,
  lucky: LuckyDraw,
  cake: BirthdayCake,
  wishes: WishJar,
  wall: MemoryWall,
  video: VideoShowcase,
  countdown: Countdown,
  final: FinalScreen,
};

export function ExperienceApp() {
  const { step, canScroll, musicOn, toggleMusic } = useExperience();
  const Active = STEPS[step];

  // Always start each step at the top so lower content isn't already scrolled away
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" in window ? "instant" : "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [step]);

  return (
    <ErrorBoundary>
      <SmoothScroll enabled={canScroll}>
        <div
          className={
            canScroll
              ? "min-h-[100dvh] overflow-x-hidden overflow-y-visible"
              : "h-[100dvh] overflow-hidden"
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={
                canScroll
                  ? "min-h-[100dvh] pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))]"
                  : "min-h-[100dvh]"
              }
            >
              <Active />
            </motion.div>
          </AnimatePresence>
          <Toast />
          <SoftMusic />
          <button
            type="button"
            onClick={toggleMusic}
            className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/70 text-[var(--ink)] shadow-[0_10px_30px_rgba(60,40,50,0.12)] backdrop-blur-xl"
            aria-label={musicOn ? "Mute music" : "Unmute music"}
          >
            {musicOn ? (
              <Volume2 size={18} strokeWidth={1.5} />
            ) : (
              <VolumeX size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </SmoothScroll>
    </ErrorBoundary>
  );
}
