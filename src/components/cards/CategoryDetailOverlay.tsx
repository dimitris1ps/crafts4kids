"use client";

import { motion } from "framer-motion";
import { overlaySlideUp, overlayBackdrop } from "@/lib/animations";
import type { Category } from "@/types";

interface CategoryDetailOverlayProps {
  category: Category;
  onClose: () => void;
}

export function CategoryDetailOverlay({
  category,
  onClose,
}: CategoryDetailOverlayProps) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-40 bg-warm-white/60 backdrop-blur-[12px]"
        variants={overlayBackdrop}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="fixed inset-x-0 bottom-0 z-50 max-h-[60vh] overflow-y-auto rounded-t-[var(--radius-2xl)] bg-warm-white p-6 pb-8"
        style={{ boxShadow: "var(--shadow-4)" }}
        variants={overlaySlideUp}
        initial="hidden"
        animate="visible"
        exit="exit"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 100 || info.velocity.y > 300) {
            onClose();
          }
        }}
        role="dialog"
        aria-modal="true"
        aria-label={`${category.name} details`}
      >
        {/* Drag handle */}
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border-gray" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-soft-gray text-text-secondary transition-colors hover:bg-border-gray"
          aria-label="Close details"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {/* Category icon + name */}
        <div className="mb-3 flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)]"
            style={{ backgroundColor: `${category.color}20` }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke={category.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m15 9-6 6" />
              <path d="m9 9 6 6" />
            </svg>
          </div>
          <h3 className="text-[22px] font-bold text-text">{category.name}</h3>
        </div>

        {/* Description */}
        <p className="mb-4 text-[15px] leading-relaxed text-text-secondary line-clamp-3">
          {category.description}
        </p>

        {/* Info chips */}
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-soft-gray px-3 py-1.5 text-xs font-semibold text-text">
            Ages {category.ageRange}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-soft-gray px-3 py-1.5 text-xs font-semibold text-text">
            {category.difficultyRange}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-soft-gray px-3 py-1.5 text-xs font-semibold text-text">
            {category.craftCount} crafts
          </span>
          {category.hasPrintables && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white"
              style={{ backgroundColor: category.color }}
            >
              Printables available
            </span>
          )}
        </div>

        {/* CTA */}
        <a
          href={`/categories/${category.slug}`}
          className="mt-2 flex h-14 w-full items-center justify-center rounded-[var(--radius-md)] text-base font-bold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: category.colorDark }}
        >
          Explore {category.name}
        </a>
      </motion.div>
    </>
  );
}
