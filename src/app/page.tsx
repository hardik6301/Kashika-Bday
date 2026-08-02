"use client";

import { ExperienceApp } from "@/components/ExperienceApp";
import { ExperienceProvider } from "@/hooks/useExperience";

export default function Home() {
  return (
    <ExperienceProvider>
      <ExperienceApp />
    </ExperienceProvider>
  );
}
