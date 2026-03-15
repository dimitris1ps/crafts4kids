"use client";

interface DoodleUnderlineProps {
  color?: string;
  width?: number;
  className?: string;
}

export function DoodleUnderline({
  color = "#FF6B6B",
  width = 200,
  className,
}: DoodleUnderlineProps) {
  return (
    <svg
      width={width}
      height="12"
      viewBox={`0 0 ${width} 12`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d={`M2 8c${width * 0.1}-4 ${width * 0.2} 2 ${width * 0.3}-2s${width * 0.15} 4 ${width * 0.25}-1 ${width * 0.15} 3 ${width * 0.15} 1`}
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
