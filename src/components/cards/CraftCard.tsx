"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cardHover } from "@/lib/animations";
import { Badge } from "@/components/feedback/Badge";
import { cn } from "@/lib/utils";
import type { CraftPreview } from "@/types";
import { CATEGORY_COLOR_MAP } from "@/lib/constants";

interface CraftCardProps {
  craft: CraftPreview;
  className?: string;
}

export function CraftCard({ craft, className }: CraftCardProps) {
  const categoryColors = CATEGORY_COLOR_MAP[craft.categorySlug] || {
    color: "#FF6B6B",
    dark: "#D94848",
    tint: "#FFEDED",
  };

  return (
    <motion.article
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-xl)] bg-warm-white",
        className
      )}
      style={{ boxShadow: "var(--shadow-clay)" }}
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      role="article"
      aria-label={`${craft.title}. Age ${craft.ageRange}, ${craft.difficulty} difficulty, ${craft.timeMinutes} minutes.`}
    >
      {/* Image area */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={craft.image}
          alt={craft.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 375px) 100vw, (max-width: 768px) 50vw, 33vw"
        />

        {/* Badges */}
        {craft.badges.length > 0 && (
          <div className="absolute right-3 top-3 flex flex-col gap-1.5">
            {craft.badges.map((badge) => (
              <Badge key={badge} variant={badge} />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="mb-1 text-lg font-semibold leading-tight text-text">
          {craft.title}
        </h3>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-secondary">
          <span className="inline-flex items-center gap-1">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {craft.timeMinutes}min
          </span>
          <span>Ages {craft.ageRange}</span>
          <span
            className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold"
            style={{
              backgroundColor: categoryColors.tint,
              color: categoryColors.dark,
            }}
          >
            {craft.difficulty}
          </span>
        </div>

        {/* Printable indicator */}
        {craft.isPrintable && (
          <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-lavender">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6v-8z" />
            </svg>
            Printable included
          </div>
        )}
      </div>
    </motion.article>
  );
}
