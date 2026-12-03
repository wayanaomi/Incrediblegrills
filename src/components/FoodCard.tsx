"use client";

import { Minus, Plus } from "lucide-react";
import { FoodImage } from "@/components/FoodImage";
import { useCart } from "@/lib/cart-context";
import { formatNaira } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

export function FoodCard({ item }: { item: MenuItem }) {
  const { lines, addItem, increment, decrement } = useCart();
  const line = lines.find((entry) => entry.item.id === item.id);
  const quantity = line?.quantity ?? 0;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1a1817] shadow-lg shadow-black/20 transition duration-300 hover:border-orange-500/35 sm:hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="h-36 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-56"
        />
        <span className="absolute left-2 top-2 max-w-[90%] truncate rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-orange-200 sm:left-3 sm:top-3 sm:px-3 sm:text-[10px]">
          {item.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-3 sm:gap-4 sm:p-4">
        <div>
          <h3 className="text-sm font-extrabold leading-snug text-white sm:text-base">
            {item.name}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-xs leading-5 text-white/55 sm:text-sm">
            {item.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
          <span className="text-sm font-black text-orange-400 sm:text-base">
            {formatNaira(item.price)}
          </span>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="min-h-10 rounded-full bg-[#d92c1d] px-3 text-xs font-extrabold text-white transition hover:bg-[#f0442e] active:scale-95 sm:px-4"
            >
              + Add
            </button>
          ) : (
            <div className="flex min-h-10 items-center gap-2 rounded-full border border-orange-500/50 px-2">
              <button
                type="button"
                onClick={() => decrement(item.id)}
                aria-label={`Remove one ${item.name}`}
                className="flex h-9 w-8 items-center justify-center text-orange-300 hover:text-white"
              >
                <Minus size={16} />
              </button>
              <span className="min-w-4 text-center text-sm font-bold text-white">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => increment(item.id)}
                aria-label={`Add one more ${item.name}`}
                className="flex h-9 w-8 items-center justify-center text-orange-300 hover:text-white"
              >
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
