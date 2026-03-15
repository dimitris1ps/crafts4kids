"use client";

import { cn } from "@/lib/utils";
import type { Badge as BadgeType } from "@/types";

interface BadgeProps {
  variant: BadgeType;
  className?: string;
}

const BADGE_STYLES: Record<BadgeType, { bg: string; text: string }> = {
  New: { bg: "bg-mint/90", text: "text-white" },
  Popular: { bg: "bg-coral/90", text: "text-white" },
  Printable: { bg: "bg-lavender/90", text: "text-white" },
  Free: { bg: "bg-mint/90", text: "text-white" },
  Holiday: { bg: "bg-coral/90", text: "text-white" },
};

export function Badge({ variant, className }: BadgeProps) {
  const style = BADGE_STYLES[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm",
        style.bg,
        style.text,
        className
      )}
    >
      {variant}
    </span>
  );
}
