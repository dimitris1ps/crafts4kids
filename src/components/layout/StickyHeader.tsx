"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";

export function StickyHeader() {
  const [isCompact, setIsCompact] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsCompact(latest > 100);
  });

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-warm-white/95 backdrop-blur-sm transition-shadow duration-200",
        isCompact ? "shadow-[var(--shadow-1)]" : ""
      )}
      animate={{ height: isCompact ? 48 : 56 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6">
        {/* Logo */}
        <motion.a
          href="/"
          className="flex items-center gap-1"
          animate={{ scale: isCompact ? 0.9 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <span
            className="font-[var(--font-accent)] text-xl font-normal tracking-tight"
            style={{
              fontFamily: "var(--font-accent)",
              background: "linear-gradient(135deg, #FF6B6B, #4D96FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Crafts4Kids
          </span>
        </motion.a>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Search button */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-text transition-colors hover:bg-soft-gray"
            aria-label="Search crafts"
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
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>

          {/* Menu button */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-text transition-colors hover:bg-soft-gray md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {isMenuOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {["Categories", "Printables", "About"].map((item) => (
              <a
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-sm font-semibold text-text-secondary transition-colors hover:text-text"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </motion.header>
  );
}
