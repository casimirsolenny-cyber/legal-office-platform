
"use client";

import { guideCategories } from "@/data/car-wash-medium/guides";

interface GuidesFiltersProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function GuidesFilters({
  selectedCategory,
  onSelectCategory,
}: GuidesFiltersProps) {
  return (
    <section className="guides-filters">
      <div className="guides-filters-heading">
        <span>EXPLORE BY CATEGORY</span>
        <p>Explora por categoría</p>
      </div>

      <div className="guides-filter-list">
        {guideCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              selectedCategory === category
                ? "guides-filter-button active"
                : "guides-filter-button"
            }
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
