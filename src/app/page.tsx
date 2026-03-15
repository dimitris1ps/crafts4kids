"use client";

import { motion } from "framer-motion";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { CategorySwipeDeck } from "@/components/cards/CategorySwipeDeck";
import { CraftCard } from "@/components/cards/CraftCard";
import { PrintableCard } from "@/components/cards/PrintableCard";
import { SeasonalTile } from "@/components/cards/SeasonalTile";
import { Button } from "@/components/interactive/Button";
import { CraftIcon } from "@/components/decorative/CraftIcon";
import { DoodleUnderline } from "@/components/decorative/DoodleUnderline";
import { TornPaperDivider } from "@/components/decorative/TornPaperDivider";
import { SAMPLE_CRAFTS, PRINTABLE_ITEMS, SEASONAL_ITEMS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white pb-20 md:pb-0">
      <StickyHeader />

      {/* ====== HERO SECTION ====== */}
      <section className="relative overflow-hidden pt-[56px]">
        {/* Decorative gradient blobs */}
        <div
          className="absolute -right-20 -top-10 h-64 w-64 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #FFB4A2, transparent)" }}
          aria-hidden="true"
        />
        <div
          className="absolute -left-16 bottom-0 h-48 w-48 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #CDB4DB, transparent)" }}
          aria-hidden="true"
        />

        {/* Decorative craft icons */}
        <CraftIcon
          name="scissors"
          size={20}
          color="#6BCB77"
          rotation={15}
          opacity={0.2}
          className="absolute left-6 top-24"
        />
        <CraftIcon
          name="star"
          size={16}
          color="#FFD93D"
          rotation={-10}
          opacity={0.3}
          className="absolute right-12 top-36"
        />

        <Container className="relative flex min-h-[45vh] flex-col items-center justify-center py-12 text-center">
          <motion.p
            className="mb-2 text-sm font-semibold uppercase tracking-[0.05em] text-text-secondary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Welcome to
          </motion.p>

          <motion.h1
            className="relative mb-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span
              className="text-[32px] leading-tight text-text md:text-[48px]"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              Crafts4Kids
            </span>
            <DoodleUnderline
              color="#FF6B6B"
              width={180}
              className="mx-auto mt-1 block md:w-[260px]"
            />
          </motion.h1>

          <motion.p
            className="mb-8 max-w-[300px] text-base leading-relaxed text-text-secondary md:max-w-md md:text-lg"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Discover fun, easy craft ideas for creative kids of all ages
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button variant="primary" size="lg" href="#categories">
              Start Exploring
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </Button>
          </motion.div>
        </Container>
      </section>

      {/* ====== CATEGORY SWIPE DECK ====== */}
      <Section id="categories" className="py-8">
        <CategorySwipeDeck />
      </Section>

      {/* ====== TRENDING CRAFTS ====== */}
      <Section className="py-8">
        <Container>
          {/* Section header */}
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-text">
              Trending Now
            </h2>
            <a
              href="/crafts"
              className="min-h-[48px] flex items-center text-sm font-semibold text-sky transition-colors hover:text-sky-dark"
            >
              See All
            </a>
          </div>

          {/* Craft cards feed */}
          <motion.div
            className="flex flex-col gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {SAMPLE_CRAFTS.slice(0, 4).map((craft) => (
              <motion.div key={craft.id} variants={staggerItem}>
                <CraftCard craft={craft} />
              </motion.div>
            ))}
          </motion.div>

          {/* Load more */}
          <div className="mt-6 text-center">
            <Button variant="ghost" className="text-sky hover:bg-sky/10">
              Show More Crafts
            </Button>
          </div>
        </Container>
      </Section>

      {/* ====== PRINTABLE TEMPLATES ====== */}
      <TornPaperDivider color="#F3F4F6" />
      <Section background="soft-gray" className="py-8">
        <Container>
          <div className="mb-5">
            <h2 className="flex items-center gap-2 text-xl font-bold text-text">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6v-8z" />
              </svg>
              Free Printables
            </h2>
            <p className="text-sm text-text-secondary">
              Download and print at home
            </p>
          </div>

          {/* Horizontal scroll */}
          <div className="snap-x-mandatory -mx-6 flex gap-4 overflow-x-auto px-6 pb-2">
            {PRINTABLE_ITEMS.map((item, i) => (
              <PrintableCard
                key={i}
                title={item.title}
                image={item.image}
                color={item.color}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* ====== SEASONAL HIGHLIGHTS ====== */}
      <TornPaperDivider color="#FFFDF8" />
      <Section className="py-8">
        <Container>
          <div className="mb-5">
            <h2 className="flex items-center gap-2 text-xl font-bold text-text">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              Seasonal Crafts
            </h2>
            <p className="text-sm text-text-secondary">
              Perfect crafts for the season
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {SEASONAL_ITEMS.map((item, i) => (
              <SeasonalTile
                key={i}
                title={item.title}
                color={item.color}
                image={item.image}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* ====== NEWSLETTER ====== */}
      <TornPaperDivider color="#F5EFF8" />
      <Section background="lavender" className="py-10">
        <Container className="text-center">
          {/* Envelope icon */}
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FF6B6B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>

          <h2 className="mb-2 text-xl font-bold text-text">
            Never Miss a Craft
          </h2>
          <p className="mx-auto mb-6 max-w-sm text-[15px] text-text-secondary">
            Get weekly craft ideas and free printables delivered to your inbox
          </p>

          <form
            className="mx-auto flex max-w-sm flex-col gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="h-12 w-full rounded-[var(--radius-md)] border border-border-gray bg-warm-white px-4 text-base text-text placeholder:text-text-muted focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/20"
              style={{ boxShadow: "var(--shadow-1)" }}
            />
            <Button variant="primary" size="lg" fullWidth>
              Subscribe
            </Button>
          </form>
        </Container>
      </Section>

      {/* ====== FOOTER ====== */}
      <footer className="bg-text py-8 pb-24 md:pb-8">
        <Container className="text-center">
          <span
            className="mb-4 inline-block text-xl text-white/90"
            style={{ fontFamily: "var(--font-accent)" }}
          >
            Crafts4Kids
          </span>

          <nav className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {["Home", "Categories", "Printables", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="min-h-[48px] flex items-center text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          {/* Social icons */}
          <div className="mb-6 flex justify-center gap-4">
            {["Instagram", "Pinterest", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                aria-label={social}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" opacity="0.5" />
                </svg>
              </a>
            ))}
          </div>

          <p className="text-xs text-white/40">
            &copy; 2026 Crafts4Kids. Made with love.
          </p>
        </Container>
      </footer>

      {/* Bottom nav (mobile) */}
      <BottomNav />
    </div>
  );
}
