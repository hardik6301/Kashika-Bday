"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function GridPaper({
  children,
  className,
  withBlobs = true,
}: {
  children: ReactNode;
  className?: string;
  withBlobs?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative min-h-[100dvh] w-full overflow-x-hidden bg-[var(--cream)]",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(214,69,80,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(214,69,80,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {withBlobs && (
        <>
          <div className="pointer-events-none absolute -left-24 top-0 h-[120%] w-[38%] rounded-[60%_40%_55%_45%/50%_60%_40%_50%] bg-[var(--rose)] opacity-90" />
          <div className="pointer-events-none absolute -right-28 bottom-[-10%] h-[110%] w-[36%] rounded-[45%_55%_40%_60%/55%_45%_55%_45%] bg-[var(--rose)] opacity-90" />
        </>
      )}
      <div className="relative z-10 min-h-[100dvh]">{children}</div>
    </div>
  );
}
