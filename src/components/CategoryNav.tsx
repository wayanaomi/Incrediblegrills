"use client";

interface CategoryNavProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export function CategoryNav({
  categories,
  activeCategory,
  onSelect,
}: CategoryNavProps) {
  return (
    <div
      className="scrollbar-hide -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
      aria-label="Filter menu by category"
    >
      {categories.map((category) => {
        const active = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            aria-pressed={active}
            className={`min-h-11 shrink-0 snap-start rounded-full border px-4 text-xs font-bold transition active:scale-95 ${
              active
                ? "border-[#d92c1d] bg-[#d92c1d] text-white"
                : "border-white/15 bg-white/[.04] text-white/70 hover:border-orange-400/50 hover:text-orange-300"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
