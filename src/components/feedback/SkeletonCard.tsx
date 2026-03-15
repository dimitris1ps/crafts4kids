"use client";

import { cn } from "@/lib/utils";

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-xl)] bg-warm-white",
        className
      )}
      style={{ boxShadow: "var(--shadow-1)" }}
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-soft-gray" />
      <div className="p-4 space-y-3">
        <div className="h-5 w-3/4 animate-pulse rounded bg-soft-gray" />
        <div className="flex gap-3">
          <div className="h-4 w-16 animate-pulse rounded bg-soft-gray" />
          <div className="h-4 w-20 animate-pulse rounded bg-soft-gray" />
          <div className="h-4 w-12 animate-pulse rounded bg-soft-gray" />
        </div>
      </div>
    </div>
  );
}
