"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FilterChipProps {
  label: string;
  isActive: boolean;
  accentColor: string;
  onClick: () => void;
}

export function FilterChip({
  label,
  isActive,
  accentColor,
  onClick,
}: FilterChipProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "flex-shrink-0 snap-start rounded-full px-4 py-2 text-sm font-semibold transition-colors",
        isActive
          ? "border-2 text-text"
          : "border border-border-gray bg-soft-gray text-text-secondary hover:bg-border-gray"
      )}
      style={
        isActive
          ? {
              backgroundColor: `${accentColor}15`,
              borderColor: accentColor,
              color: accentColor,
            }
          : undefined
      }
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.1 }}
    >
      {label}
    </motion.button>
  );
}
