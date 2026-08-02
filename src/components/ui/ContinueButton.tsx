"use client";

import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { useExperience } from "@/hooks/useExperience";

export function ContinueButton({
  label = "Continue",
  delay = 0,
}: {
  label?: string;
  delay?: number;
}) {
  const { next, markInteracted } = useExperience();
  return (
    <MagneticButton
      onClick={() => {
        markInteracted();
        next(delay);
      }}
      className="gap-2"
    >
      <span>{label}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
        <ArrowRight size={16} strokeWidth={1.75} />
      </span>
    </MagneticButton>
  );
}
