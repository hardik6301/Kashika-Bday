"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn, pickRandom, randomBetween } from "@/lib/utils";
import { sounds } from "@/lib/sounds";

const TAUNTS = ["Nice try", "Not allowed", "You HAVE to continue", "Nope", "Catch me"];

type Props = {
  onGiveUp?: () => void;
  label?: string;
  className?: string;
  maxEscapes?: number;
};

export function RunawayButton({
  onGiveUp,
  label = "No",
  className,
  maxEscapes = 6,
}: Props) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [text, setText] = useState(label);
  const [escapes, setEscapes] = useState(0);
  const [gone, setGone] = useState(false);

  if (gone) return null;

  const flee = () => {
    sounds.whoosh();
    const next = escapes + 1;
    setEscapes(next);
    setText(pickRandom(TAUNTS));
    setPos({
      x: randomBetween(-140, 140),
      y: randomBetween(-90, 90),
    });
    if (next >= maxEscapes) {
      setGone(true);
      onGiveUp?.();
    }
  };

  return (
    <motion.button
      type="button"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      onMouseEnter={flee}
      onTouchStart={(e) => {
        e.preventDefault();
        flee();
      }}
      onClick={(e) => {
        e.preventDefault();
        flee();
      }}
      className={cn(
        "rounded-full border border-[var(--rose)] bg-white px-8 py-3.5 text-sm font-semibold text-[var(--rose)] shadow-[0_8px_20px_rgba(214,69,80,0.12)]",
        className
      )}
    >
      {text}
    </motion.button>
  );
}
