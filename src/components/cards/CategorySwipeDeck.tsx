"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { CategorySwipeCard } from "./CategorySwipeCard";
import { CategoryDetailOverlay } from "./CategoryDetailOverlay";
import { DotIndicator } from "@/components/feedback/DotIndicator";
import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CategorySwipeDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);

  const categories = CATEGORIES;
  const total = categories.length;

  const getPosition = (index: number) => {
    if (index === currentIndex) return "current" as const;
    if (index === (currentIndex + 1) % total) return "next" as const;
    return "previous" as const;
  };

  const handleSwipe = useCallback(
    (direction: "left" | "right") => {
      if (direction === "left") {
        setCurrentIndex((prev) => (prev + 1) % total);
      } else {
        setCurrentIndex((prev) => (prev - 1 + total) % total);
      }
    },
    [total]
  );

  const handleTap = useCallback(() => {
    setShowOverlay(true);
  }, []);

  const handleDoubleTap = useCallback(() => {
    const category = categories[currentIndex];
    window.location.href = `/categories/${category.slug}`;
  }, [categories, currentIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Only render current, next, and previous cards
  const visibleIndices = [
    (currentIndex - 1 + total) % total,
    currentIndex,
    (currentIndex + 1) % total,
  ];

  return (
    <div className="relative w-full">
      {/* Section header */}
      <div className="mb-4 px-6">
        <h2 className="text-xl font-bold text-text">Explore Categories</h2>
        <p className="text-sm text-text-secondary">
          Swipe to discover &middot; Tap for details
        </p>
      </div>

      {/* Card deck container */}
      <div
        className="relative mx-auto h-[calc((100vw-24px)*16/9)] max-h-[796px] w-full max-w-[472px]"
        role="region"
        aria-label="Category browser"
        aria-roledescription="carousel"
      >
        <AnimatePresence mode="popLayout">
          {visibleIndices.map((index) => (
            <CategorySwipeCard
              key={categories[index].id}
              category={categories[index]}
              position={getPosition(index)}
              onSwipe={handleSwipe}
              onTap={handleTap}
              onDoubleTap={handleDoubleTap}
              isTop={index === currentIndex}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Dot indicators */}
      <div className="mt-4 flex justify-center">
        <DotIndicator
          total={total}
          current={currentIndex}
          colors={categories.map((c) => c.color)}
        />
      </div>

      {/* Arrow buttons (accessibility) */}
      <div className="mt-3 flex items-center justify-center gap-[120px]">
        <button
          onClick={handlePrev}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-gray text-text transition-colors hover:bg-border-gray"
          aria-label="Previous category"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <button
          onClick={handleNext}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-gray text-text transition-colors hover:bg-border-gray"
          aria-label="Next category"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* View Details link (accessibility) */}
      <div className="mt-2 text-center">
        <button
          onClick={handleTap}
          className="text-sm font-semibold text-sky transition-colors hover:text-sky-dark"
          aria-label={`View details for ${categories[currentIndex].name}`}
        >
          View Details
        </button>
      </div>

      {/* Detail overlay */}
      <AnimatePresence>
        {showOverlay && (
          <CategoryDetailOverlay
            category={categories[currentIndex]}
            onClose={() => setShowOverlay(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
