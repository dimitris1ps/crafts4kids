# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build (Turbopack)
npm run start    # Serve production build
npm run lint     # ESLint with Next.js rules
```

No test framework is configured yet. Plan calls for Vitest (unit) and Playwright (E2E).

## Architecture

**Mobile-first kids craft discovery site** built on Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion 12. The core UX is a swipeable category card deck (Tinder-style), not a traditional blog.

### Design System — "Handmade Digital"

All design tokens live in `src/app/globals.css` via Tailwind v4 `@theme inline` blocks:
- **Colors**: 6 categories each own a color (mapped in `CATEGORY_COLOR_MAP` in `src/lib/constants.ts`). Primary actions use darkened color variants (e.g. `coral-dark: #D94848`) for WCAG AA contrast on white text.
- **Shadows**: Warm-toned (rgba(51,33,29,...)), 5 levels (0-4) + a `--shadow-clay` claymorphism preset with inner highlights.
- **Spacing**: 8pt grid. **Radius**: sm(8)→full(9999). Both as CSS custom properties.
- **Fonts**: Nunito (primary, variable 400-800) + Patrick Hand (accent, 400 only), self-hosted via `next/font/google` in `src/styles/fonts.ts`. Applied through CSS variables `--font-nunito` and `--font-patrick-hand`.

### Component Organization

Components are in `src/components/` grouped by purpose:
- `cards/` — CategorySwipeDeck (orchestrator), CategorySwipeCard (draggable), CategoryDetailOverlay (bottom sheet), CraftCard, PrintableCard, SeasonalTile
- `layout/` — StickyHeader (scroll-aware compact), BottomNav (mobile-only), Section (torn-paper dividers), Container
- `interactive/` — Button (3 variants × 3 sizes), FilterBar, FilterChip
- `feedback/` — Badge (5 types), DotIndicator, SkeletonCard
- `decorative/` — TornPaperDivider, DoodleUnderline, CraftIcon (6 SVG icons)

All client components use `"use client"` directive. The `cn()` utility (`src/lib/utils.ts`) wraps clsx + tailwind-merge for class composition.

### Signature Interaction: Category Swipe Deck

The swipe deck in `src/components/cards/` is the most complex subsystem:
- **CategorySwipeDeck** manages a 3-card visible stack (current + next + previous), dot indicators, arrow buttons, and the detail overlay lifecycle.
- **CategorySwipeCard** uses Framer Motion's `drag`, `useMotionValue`, and `useTransform` for physics-based swiping with rotation, lift, and scale transforms. Swipe thresholds are defined in `SWIPE_THRESHOLDS` in constants.
- **CategoryDetailOverlay** is a bottom-sheet dialog triggered by single-tap, dismissible by swipe-down or tap-outside.
- Double-tap navigates to `/categories/[slug]`.

### Animation Patterns

Shared animation presets live in `src/lib/animations.ts` — spring configs (snappy/gentle/rubber/bounce), Framer Motion `Variants` for overlays, buttons, cards, page transitions, and stagger effects. Components import these rather than defining inline animations.

### Data Model

All category and craft data is in `src/lib/constants.ts` (static, no CMS yet). Types are in `src/types/index.ts`. Key types: `Category`, `CraftPreview`, `Difficulty`, `Badge`. Each category has a `color`, `colorDark`, and `tint` used throughout the UI for theming.

### Image Handling

Images are from Unsplash via `next/image` with remote patterns configured in `next.config.ts`. All image components use `fill` layout with `object-cover` and appropriate `sizes` attributes.

### Routes

- `/` — Homepage (hero, swipe deck, trending crafts, printables carousel, seasonal grid, newsletter)
- `/categories/[slug]` — Category page (hero with image, filter bar, craft card grid)

### Key Conventions

- Tailwind color classes use the custom token names: `bg-warm-white`, `text-coral`, `border-border-gray`, etc.
- CSS custom properties for shadows: use `style={{ boxShadow: "var(--shadow-clay)" }}` — these are not Tailwind utilities.
- Patrick Hand font is applied via inline `style={{ fontFamily: "var(--font-accent)" }}` since it's used sparingly.
- Accessibility: all interactive elements have 44px+ touch targets, `aria-label`s, keyboard support, and `prefers-reduced-motion` is respected globally.
- The `Section` component handles torn-paper SVG dividers between page sections — use `tornPaperTop` prop and `background` prop for theming.
