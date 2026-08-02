"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Mic, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { ContinueButton } from "@/components/ui/ContinueButton";
import { BlurFade } from "@/components/ui/blur-fade";
import { Marquee } from "@/components/ui/marquee";
import { SectionShell } from "@/components/ui/SectionShell";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { featuredPhotos, marqueePhotos } from "@/data/photos";

export function MemorySearch() {
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setShowResults(true), 2200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <SectionShell center={false} className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-4xl">
        <div className="text-center">
          <h2 className="text-4xl font-medium tracking-tight md:text-5xl">
            <span className="text-[#4285F4]">M</span>
            <span className="text-[#EA4335]">e</span>
            <span className="text-[#FBBC05]">m</span>
            <span className="text-[#4285F4]">o</span>
            <span className="text-[#34A853]">r</span>
            <span className="text-[#EA4335]">i</span>
            <span className="text-[#FBBC05]">e</span>
            <span className="text-[#4285F4]">s</span>
          </h2>
        </div>

        <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full border border-black/10 px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <Search size={18} className="text-black/45" strokeWidth={1.5} />
          <div className="min-h-6 flex-1 text-sm text-black/80 md:text-base">
            <TypingAnimation
              words={["Moments with Kashika"]}
              typeSpeed={55}
              className="text-sm md:text-base"
              loop={false}
              startOnView={false}
            />
          </div>
          <Mic size={18} className="text-[#EA4335]" strokeWidth={1.5} />
          <Camera size={18} className="text-[#4285F4]" strokeWidth={1.5} />
        </div>

        <div className="mx-auto mt-5 flex max-w-xl gap-5 overflow-x-auto text-sm text-black/55">
          {["All", "Images", "Videos", "News", "Maps", "Memories"].map(
            (tab) => (
              <span
                key={tab}
                className={
                  tab === "Memories"
                    ? "border-b-2 border-[#1a73e8] pb-1 font-medium text-[#1a73e8]"
                    : "pb-1"
                }
              >
                {tab}
              </span>
            )
          )}
        </div>

        <div className="relative mt-6 overflow-hidden">
          <Marquee pauseOnHover className="[--duration:40s]">
            {marqueePhotos.map((photo) => (
              <div
                key={photo.src}
                className="relative mx-2 h-24 w-24 overflow-hidden rounded-2xl"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
            ))}
          </Marquee>
        </div>

        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3"
          >
            {featuredPhotos.slice(0, 9).map((item, i) => (
              <BlurFade key={item.src} delay={0.05 * i} inView>
                <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 50vw, 280px"
                    />
                  </div>
                  <p className="px-3 py-2 text-xs text-black/55">{item.note}</p>
                </div>
              </BlurFade>
            ))}
          </motion.div>
        )}

        <div className="mt-10 flex justify-center">
          <ContinueButton label="Open carousel" delay={400} />
        </div>
      </div>
    </SectionShell>
  );
}
