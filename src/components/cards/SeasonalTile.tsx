"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SeasonalTileProps {
  title: string;
  color: string;
  image: string;
  className?: string;
}

export function SeasonalTile({ title, color, image, className }: SeasonalTileProps) {
  return (
    <motion.a
      href="/categories/seasonal-crafts"
      className={cn(
        "relative aspect-square overflow-hidden rounded-[var(--radius-xl)]",
        className
      )}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Background image */}
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 50vw, 25vw"
      />

      {/* Color overlay for tint */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ backgroundColor: color }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-base font-bold text-white drop-shadow-md">
          {title}
        </span>
      </div>
    </motion.a>
  );
}
