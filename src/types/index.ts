export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  color: string;
  colorDark: string;
  tint: string;
  image: string;
  icon: string;
  craftCount: number;
  ageRange: string;
  difficultyRange: string;
  hasPrintables: boolean;
  featuredCrafts: CraftPreview[];
}

export interface CraftPreview {
  id: string;
  slug: string;
  title: string;
  image: string;
  ageRange: string;
  difficulty: Difficulty;
  timeMinutes: number;
  isPrintable: boolean;
  badges: Badge[];
  categorySlug: string;
}

export type Difficulty = "Easy" | "Medium" | "Advanced";

export type Badge = "New" | "Popular" | "Printable" | "Free" | "Holiday";

export interface FilterState {
  age: string | null;
  difficulty: Difficulty | null;
  printable: boolean;
  time: string | null;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
