"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";
import { SWIPE_THRESHOLDS } from "@/lib/constants";

interface CategorySwipeCardProps {
  category: Category;
  position: "current" | "next" | "previous";
  onSwipe: (direction: "left" | "right") => void;
  onTap: () => void;
  onDoubleTap: () => void;
  isTop: boolean;
}

export function CategorySwipeCard({
  category,
  position,
  onSwipe,
  onTap,
  onDoubleTap,
  isTop,
}: CategorySwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(
    x,
    [-300, 0, 300],
    [
      -SWIPE_THRESHOLDS.maxRotation,
      0,
      SWIPE_THRESHOLDS.maxRotation,
    ]
  );
  const y = useTransform(x, [-300, 0, 300], [-SWIPE_THRESHOLDS.maxLift, 0, -SWIPE_THRESHOLDS.maxLift]);
  const scale = useTransform(
    x,
    [-300, 0, 300],
    [SWIPE_THRESHOLDS.maxScale, 1, SWIPE_THRESHOLDS.maxScale]
  );

  const positionStyles = {
    current: { scale: 1, y: 0, opacity: 1, zIndex: 3 },
    next: { scale: 0.95, y: 8, opacity: 0.6, zIndex: 2 },
    previous: { scale: 0.95, y: 8, opacity: 0, zIndex: 1 },
  };

  let lastTap = 0;

  const handleTap = () => {
    const now = Date.now();
    if (now - lastTap < 300) {
      onDoubleTap();
    } else {
      setTimeout(() => {
        if (Date.now() - lastTap >= 300) {
          onTap();
        }
      }, 300);
    }
    lastTap = now;
  };

  return (
    <motion.div
      className={cn(
        "absolute left-1/2 top-0 aspect-[9/16] w-[calc(100vw-24px)] max-w-[448px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing",
        "rounded-[var(--radius-2xl)]"
      )}
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        translateY: isTop ? y : 0,
        translateX: "-50%",
        boxShadow: "var(--shadow-clay)",
      }}
      initial={positionStyles[position]}
      animate={positionStyles[position]}
      transition={{ type: "spring", stiffness: 250, damping: 25 }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={(_, info) => {
        const threshold =
          Math.abs(info.offset.x) > 100 ||
          Math.abs(info.velocity.x) > SWIPE_THRESHOLDS.velocityThreshold;
        if (threshold) {
          onSwipe(info.offset.x > 0 ? "right" : "left");
        }
      }}
      onTap={isTop ? handleTap : undefined}
      whileTap={isTop ? { scale: 0.98 } : undefined}
      role="group"
      aria-roledescription="slide"
      aria-label={`${category.name}, ${category.craftCount} crafts, ages ${category.ageRange}`}
    >
      {/* Background image */}
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover"
        sizes="(max-width: 472px) calc(100vw - 24px), 448px"
        priority
      />

      {/* Gradient overlay from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-5 paper-texture" />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3
          className="mb-1 text-[28px] font-normal text-white drop-shadow-lg"
          style={{ fontFamily: "var(--font-accent)" }}
        >
          {category.name}
        </h3>
        <p className="text-sm text-white/80">
          {category.craftCount} crafts &middot; Ages {category.ageRange}
        </p>
      </div>

      {/* Category color accent bar */}
      <div
        className="absolute inset-x-0 bottom-0 h-2 rounded-b-[var(--radius-2xl)]"
        style={{ backgroundColor: category.color }}
      />
    </motion.div>
  );
}
