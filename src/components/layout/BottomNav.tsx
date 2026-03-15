"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
    icon: (
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
    ),
  },
  {
    label: "Browse",
    href: "/categories",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
  },
  {
    label: "Search",
    href: "/search",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
    isCenter: true,
  },
  {
    label: "Print",
    href: "/printables",
    icon: (
      <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6v-8z" />
    ),
  },
  {
    label: "Saved",
    href: "/saved",
    icon: (
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    ),
  },
];

export function BottomNav() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border-gray bg-warm-white/95 backdrop-blur-sm safe-area-bottom md:hidden"
      style={{ boxShadow: "0 -4px 12px rgba(51,33,29,0.06)" }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2">
        {NAV_ITEMS.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveIndex(index);
              }}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors",
                isActive ? "text-coral" : "text-text-muted"
              )}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <motion.svg
                width={item.isCenter ? 28 : 24}
                height={item.isCenter ? 28 : 24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ scale: isActive ? 1.05 : 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {item.icon}
              </motion.svg>
              <span
                className={cn(
                  "text-[10px] tracking-wide",
                  isActive ? "font-bold" : "font-normal"
                )}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
