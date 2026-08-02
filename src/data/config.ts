export const CONFIG = {
  name: "Kashika",
  friendName: "Hardik",
  passcode: "231402",
  passcodeHint: "Use your phone passcode",
  videoSrc: "/videos/kashika.mp4",
  /** Soft ambient loop. Replace with /music/bg.mp3 for your own song. */
  musicSrc: "/music/bg.mp3",
} as const;

export type StepId =
  | "lock"
  | "loading"
  | "birthday"
  | "fakeChoice"
  | "golden"
  | "passport"
  | "memoryField"
  | "search"
  | "carousel"
  | "envelope"
  | "letter"
  | "roast"
  | "compliments"
  | "quiz"
  | "lucky"
  | "cake"
  | "wishes"
  | "wall"
  | "video"
  | "countdown"
  | "final";

export const STEP_ORDER: StepId[] = [
  "lock",
  "loading",
  "golden",
  "birthday",
  "fakeChoice",
  "passport",
  "memoryField",
  "search",
  "carousel",
  "envelope",
  "letter",
  "roast",
  "compliments",
  "quiz",
  "lucky",
  "cake",
  "wishes",
  "wall",
  "video",
  "countdown",
  "final",
];

/**
 * Full-screen steps that should NOT scroll (pin / loading).
 * Everything else is scrollable so mobile content below the fold stays reachable.
 */
export const LOCKED_OVERFLOW_STEPS: StepId[] = ["lock", "loading"];

/** @deprecated use LOCKED_OVERFLOW_STEPS — kept for clarity in older imports */
export const SCROLLABLE_STEPS: StepId[] = STEP_ORDER.filter(
  (s) => !LOCKED_OVERFLOW_STEPS.includes(s)
);
