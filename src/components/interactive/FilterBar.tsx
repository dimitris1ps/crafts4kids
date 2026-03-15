"use client";

import { useState } from "react";
import { FilterChip } from "./FilterChip";

interface FilterBarProps {
  accentColor: string;
}

const FILTERS = {
  age: ["All", "Ages 3-5", "Ages 6-8", "Ages 9-12"],
  difficulty: ["Easy", "Medium", "Advanced"],
  extras: ["Printable", "Under 30min", "30-60min"],
};

export function FilterBar({ accentColor }: FilterBarProps) {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(
    new Set(["All"])
  );

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (filter === "All") {
        return new Set(["All"]);
      }
      next.delete("All");
      if (next.has(filter)) {
        next.delete(filter);
        if (next.size === 0) next.add("All");
      } else {
        next.add(filter);
      }
      return next;
    });
  };

  const allFilters = [...FILTERS.age, ...FILTERS.difficulty, ...FILTERS.extras];

  return (
    <div
      className="snap-x-mandatory sticky top-[48px] z-30 -mx-6 flex gap-2 overflow-x-auto bg-warm-white/95 px-6 py-3 backdrop-blur-sm md:top-[56px]"
      style={{ boxShadow: "var(--shadow-1)" }}
    >
      {allFilters.map((filter) => (
        <FilterChip
          key={filter}
          label={filter}
          isActive={activeFilters.has(filter)}
          accentColor={accentColor}
          onClick={() => toggleFilter(filter)}
        />
      ))}
    </div>
  );
}
