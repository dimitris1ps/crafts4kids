"use client";

import { motion } from "framer-motion";

interface DotIndicatorProps {
  total: number;
  current: number;
  colors: string[];
}

export function DotIndicator({ total, current, colors }: DotIndicatorProps) {
  return (
    <div className="flex items-center gap-3" role="tablist" aria-label="Category indicators">
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === current;
        return (
          <motion.button
            key={index}
            className="rounded-full"
            style={{
              backgroundColor: isActive ? colors[index] : "#E5E7EB",
            }}
            animate={{
              width: isActive ? 24 : 8,
              height: 8,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to category ${index + 1}`}
          />
        );
      })}
    </div>
  );
}
