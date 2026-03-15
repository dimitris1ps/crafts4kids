"use client";

import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: "warm-white" | "soft-gray" | "lavender";
  tornPaperTop?: boolean;
  id?: string;
}

export function Section({
  children,
  className,
  background = "warm-white",
  tornPaperTop = false,
  id,
}: SectionProps) {
  const bgClasses = {
    "warm-white": "bg-warm-white",
    "soft-gray": "bg-soft-gray",
    lavender: "bg-lavender/10",
  };

  return (
    <section
      id={id}
      className={cn("relative py-8 md:py-16", bgClasses[background], className)}
    >
      {tornPaperTop && (
        <div className="absolute -top-4 left-0 right-0 h-8 overflow-hidden">
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M0 40V20c30-8 60 4 90 2s60-14 90-6 60 12 90 4 60-18 90-8 60 10 90 6 60-12 90-4 60 14 90 6 60-8 90-2 60 10 90 4 60-12 90-6 60 8 90 2 60-6 90-4 60 14 90 8V40H0z"
              fill={
                background === "warm-white"
                  ? "#FFFDF8"
                  : background === "soft-gray"
                    ? "#F3F4F6"
                    : "#F5EFF8"
              }
            />
          </svg>
        </div>
      )}
      {children}
    </section>
  );
}
