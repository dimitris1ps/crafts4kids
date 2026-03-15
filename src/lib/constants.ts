import type { Category, CraftPreview } from "@/types";

// Unsplash stock images for categories and crafts
export const CATEGORIES: Category[] = [
  {
    id: "paper",
    slug: "paper-crafts",
    name: "Paper Crafts",
    description:
      "Fold, cut, and create amazing paper projects. From origami animals to greeting cards, paper crafts are perfect for rainy days!",
    color: "#4D96FF",
    colorDark: "#3A6FD8",
    tint: "#EBF2FF",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    icon: "scissors",
    craftCount: 24,
    ageRange: "3–10",
    difficultyRange: "Easy–Medium",
    hasPrintables: true,
    featuredCrafts: [],
  },
  {
    id: "recycled",
    slug: "recycled-crafts",
    name: "Recycled Crafts",
    description:
      "Turn everyday items into extraordinary art! Toilet rolls, egg cartons, and boxes become amazing creations.",
    color: "#6BCB77",
    colorDark: "#4CA85A",
    tint: "#E8F8EA",
    image:
      "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800&q=80",
    icon: "recycle",
    craftCount: 18,
    ageRange: "4–10",
    difficultyRange: "Easy–Advanced",
    hasPrintables: false,
    featuredCrafts: [],
  },
  {
    id: "holiday",
    slug: "holiday-crafts",
    name: "Holiday Crafts",
    description:
      "Celebrate every holiday with handmade decorations, cards, and gifts. From Christmas to Halloween and everything in between!",
    color: "#FF6B6B",
    colorDark: "#D94848",
    tint: "#FFEDED",
    image:
      "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80",
    icon: "party",
    craftCount: 32,
    ageRange: "3–10",
    difficultyRange: "Easy–Medium",
    hasPrintables: true,
    featuredCrafts: [],
  },
  {
    id: "animal",
    slug: "animal-crafts",
    name: "Animal Crafts",
    description:
      "Create your favorite animals from paper plates, popsicle sticks, and more. Lions, butterflies, dinosaurs — the zoo never ends!",
    color: "#FFD93D",
    colorDark: "#D4A800",
    tint: "#FFF8E0",
    image:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80",
    icon: "paw",
    craftCount: 21,
    ageRange: "3–8",
    difficultyRange: "Easy",
    hasPrintables: true,
    featuredCrafts: [],
  },
  {
    id: "seasonal",
    slug: "seasonal-crafts",
    name: "Seasonal Crafts",
    description:
      "Spring flowers, summer suns, autumn leaves, and winter snowflakes. Crafts that celebrate every time of year!",
    color: "#FFB4A2",
    colorDark: "#E08A74",
    tint: "#FFF0EC",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=800&q=80",
    icon: "sun",
    craftCount: 16,
    ageRange: "3–10",
    difficultyRange: "Easy–Medium",
    hasPrintables: false,
    featuredCrafts: [],
  },
  {
    id: "printable",
    slug: "printable-crafts",
    name: "Printable Crafts",
    description:
      "Download, print, and create! Ready-to-use templates for coloring, cutting, and assembling. Quick setup, maximum fun!",
    color: "#CDB4DB",
    colorDark: "#A890B8",
    tint: "#F5EFF8",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
    icon: "printer",
    craftCount: 28,
    ageRange: "3–8",
    difficultyRange: "Easy",
    hasPrintables: true,
    featuredCrafts: [],
  },
];

export const SAMPLE_CRAFTS: CraftPreview[] = [
  {
    id: "1",
    slug: "paper-plate-rainbow",
    title: "Paper Plate Rainbow",
    image:
      "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=600&q=80",
    ageRange: "3–6",
    difficulty: "Easy",
    timeMinutes: 20,
    isPrintable: false,
    badges: ["Popular"],
    categorySlug: "paper-crafts",
  },
  {
    id: "2",
    slug: "toilet-roll-butterflies",
    title: "Toilet Roll Butterflies",
    image:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=80",
    ageRange: "4–8",
    difficulty: "Easy",
    timeMinutes: 25,
    isPrintable: false,
    badges: ["New"],
    categorySlug: "recycled-crafts",
  },
  {
    id: "3",
    slug: "easter-egg-template",
    title: "Easter Egg Template",
    image:
      "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80",
    ageRange: "3–7",
    difficulty: "Easy",
    timeMinutes: 15,
    isPrintable: true,
    badges: ["Printable", "Holiday"],
    categorySlug: "holiday-crafts",
  },
  {
    id: "4",
    slug: "handprint-lion",
    title: "Handprint Lion",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
    ageRange: "3–6",
    difficulty: "Easy",
    timeMinutes: 20,
    isPrintable: false,
    badges: ["Popular"],
    categorySlug: "animal-crafts",
  },
  {
    id: "5",
    slug: "popsicle-stick-flowers",
    title: "Popsicle Stick Flowers",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600&q=80",
    ageRange: "4–8",
    difficulty: "Medium",
    timeMinutes: 30,
    isPrintable: false,
    badges: ["New"],
    categorySlug: "seasonal-crafts",
  },
  {
    id: "6",
    slug: "origami-boat",
    title: "Origami Sailing Boat",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
    ageRange: "5–10",
    difficulty: "Medium",
    timeMinutes: 15,
    isPrintable: true,
    badges: ["Printable"],
    categorySlug: "paper-crafts",
  },
  {
    id: "7",
    slug: "egg-carton-caterpillar",
    title: "Egg Carton Caterpillar",
    image:
      "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=600&q=80",
    ageRange: "3–6",
    difficulty: "Easy",
    timeMinutes: 20,
    isPrintable: false,
    badges: ["Popular"],
    categorySlug: "recycled-crafts",
  },
  {
    id: "8",
    slug: "spring-flower-wreath",
    title: "Spring Flower Wreath",
    image:
      "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=600&q=80",
    ageRange: "5–10",
    difficulty: "Medium",
    timeMinutes: 40,
    isPrintable: false,
    badges: [],
    categorySlug: "seasonal-crafts",
  },
];

// Printable template images
export const PRINTABLE_ITEMS = [
  {
    title: "Easter Egg Coloring",
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&q=80",
    color: "#CDB4DB",
  },
  {
    title: "Butterfly Template",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&q=80",
    color: "#4D96FF",
  },
  {
    title: "Paper Airplane Fold",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80",
    color: "#FFD93D",
  },
  {
    title: "Animal Masks Set",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80",
    color: "#FF6B6B",
  },
  {
    title: "Flower Crown",
    image: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=400&q=80",
    color: "#FFB4A2",
  },
  {
    title: "Robot Builder",
    image: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=400&q=80",
    color: "#6BCB77",
  },
];

// Seasonal tile images
export const SEASONAL_ITEMS = [
  {
    title: "Spring Crafts",
    color: "#6BCB77",
    image: "https://images.unsplash.com/photo-1462275646964-a0e3c11f18a6?w=400&q=80",
  },
  {
    title: "Summer Crafts",
    color: "#FFD93D",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&q=80",
  },
  {
    title: "Autumn Crafts",
    color: "#FFB4A2",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    title: "Winter Crafts",
    color: "#4D96FF",
    image: "https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=400&q=80",
  },
];

export const SWIPE_THRESHOLDS = {
  minDragDistance: 10,
  completionPercent: 0.3,
  velocityThreshold: 500,
  verticalCancelRatio: 1.5,
  maxRotation: 15,
  maxLift: 8,
  maxScale: 1.03,
} as const;

export const CATEGORY_COLOR_MAP: Record<
  string,
  { color: string; dark: string; tint: string }
> = {
  "paper-crafts": { color: "#4D96FF", dark: "#3A6FD8", tint: "#EBF2FF" },
  "recycled-crafts": { color: "#6BCB77", dark: "#4CA85A", tint: "#E8F8EA" },
  "holiday-crafts": { color: "#FF6B6B", dark: "#D94848", tint: "#FFEDED" },
  "animal-crafts": { color: "#FFD93D", dark: "#D4A800", tint: "#FFF8E0" },
  "seasonal-crafts": { color: "#FFB4A2", dark: "#E08A74", tint: "#FFF0EC" },
  "printable-crafts": { color: "#CDB4DB", dark: "#A890B8", tint: "#F5EFF8" },
};
