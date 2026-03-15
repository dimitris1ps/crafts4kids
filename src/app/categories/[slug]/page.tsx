"use client";

import { use } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { Container } from "@/components/layout/Container";
import { CraftCard } from "@/components/cards/CraftCard";
import { FilterBar } from "@/components/interactive/FilterBar";
import { CATEGORIES, SAMPLE_CRAFTS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];

  const crafts = SAMPLE_CRAFTS.filter(
    (c) => c.categorySlug === category.slug
  );
  // If no crafts match, show all as fallback for demo
  const displayCrafts = crafts.length > 0 ? crafts : SAMPLE_CRAFTS;

  return (
    <div className="min-h-screen bg-warm-white pb-20 md:pb-0">
      <StickyHeader />

      {/* ====== CATEGORY HERO ====== */}
      <section
        className="relative flex h-[280px] items-end overflow-hidden pt-[56px]"
      >
        {/* Hero background image */}
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent"
        />

        {/* Back button */}
        <a
          href="/"
          className="absolute left-4 top-[68px] flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          aria-label="Back to home"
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
            <path d="m15 18-6-6 6-6" />
          </svg>
        </a>

        {/* Hero content */}
        <div className="relative z-10 w-full p-6">
          <motion.h1
            className="mb-1 text-[28px] text-white drop-shadow-lg"
            style={{ fontFamily: "var(--font-accent)" }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {category.name}
          </motion.h1>
          <motion.p
            className="mb-2 max-w-md text-sm leading-relaxed text-white/85 line-clamp-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {category.description}
          </motion.p>
          <motion.div
            className="flex items-center gap-2 text-xs text-white/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span>{category.craftCount} Crafts</span>
            <span>&middot;</span>
            <span>Ages {category.ageRange}</span>
            <span>&middot;</span>
            <span>{category.difficultyRange}</span>
          </motion.div>
        </div>
      </section>

      {/* ====== FILTER BAR ====== */}
      <FilterBar accentColor={category.color} />

      {/* ====== CRAFT CARD FEED ====== */}
      <Container className="py-6">
        <motion.div
          className="grid grid-cols-1 gap-5 min-[375px]:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {displayCrafts.map((craft) => (
            <motion.div key={craft.id} variants={staggerItem}>
              <CraftCard craft={craft} />
            </motion.div>
          ))}
        </motion.div>
      </Container>

      <BottomNav />
    </div>
  );
}
