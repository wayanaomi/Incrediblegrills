import type { MenuItem } from "@/lib/types";
import { FoodCard } from "@/components/FoodCard";

export function FoodMenu({ items }: { items: MenuItem[] }) {
  if (items.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-foreground/50">
        No meals match your search. Try a different name or category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <FoodCard key={item.id} item={item} />
      ))}
    </div>
  );
}
