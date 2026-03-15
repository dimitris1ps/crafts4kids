"use client";

import { cn } from "@/lib/utils";

interface TornPaperDividerProps {
  color?: string;
  flip?: boolean;
  className?: string;
}

export function TornPaperDivider({
  color = "#FFFDF8",
  flip = false,
  className,
}: TornPaperDividerProps) {
  return (
    <div
      className={cn(
        "pointer-events-none h-8 w-full overflow-hidden",
        flip && "rotate-180",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0 40V18c20-6 40 4 60 2s40-10 60-4 40 8 60 2 40-12 60-6 40 10 60 4 40-8 60-2 40 6 60 4 40-10 60-6 40 8 60 2 40-6 60-2 40 10 60 6 40-8 60-4 40 12 60 8 40-6 60-2 40 4 60 2 40-8 60-6 40 10 60 4 40-4 60-2 40 8 60 6V40H0z"
          fill={color}
        />
      </svg>
    </div>
  );
}
