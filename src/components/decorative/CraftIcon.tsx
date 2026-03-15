"use client";

import { cn } from "@/lib/utils";

interface CraftIconProps {
  name: "scissors" | "star" | "heart" | "sun" | "paintbrush" | "glue";
  size?: number;
  color?: string;
  rotation?: number;
  opacity?: number;
  className?: string;
}

const ICONS: Record<string, React.ReactNode> = {
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
    </>
  ),
  star: (
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  ),
  heart: (
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  paintbrush: (
    <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3zM9 8l-5 5a2 2 0 0 0 0 2.83l.17.17c.78.78 2.05.78 2.83 0L12 11" />
  ),
  glue: (
    <>
      <rect x="7" y="10" width="10" height="12" rx="1" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
      <path d="M12 2v2" />
    </>
  ),
};

export function CraftIcon({
  name,
  size = 24,
  color = "#FF6B6B",
  rotation = 0,
  opacity = 0.2,
  className,
}: CraftIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: `rotate(${rotation}deg)`, opacity }}
      className={cn("pointer-events-none", className)}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
