"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { FoodImage } from "@/components/FoodImage";
import { useCart } from "@/lib/cart-context";
import { formatNaira } from "@/lib/format";
import type { CartLine } from "@/lib/types";

export function CartLineItem({ line, variant = "light" }: { line: CartLine; variant?: "light" | "dark" }) {
  const { increment, decrement, removeItem } = useCart();
  const { item, quantity } = line;
  const isDark = variant === "dark";

  return (
    <div className="grid w-full min-w-0 grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-2 py-3 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:gap-3">
      <FoodImage
        src={item.image}
        alt={item.name}
        className="h-12 w-12 shrink-0 rounded-lg sm:h-16 sm:w-16"
      />

      <div className="min-w-0">
        <p className={`truncate text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
          {item.name}
        </p>
        <p className={`text-sm font-semibold ${isDark ? "text-orange-300" : "text-[#a91b14]"}`}>
          {formatNaira(item.price)}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <div className="flex items-center gap-1 rounded-full border border-black/10 px-1 py-1">
          <button
            type="button"
            onClick={() => decrement(item.id)}
            aria-label={`Remove one ${item.name}`}
            className={`flex h-7 w-7 items-center justify-center rounded-full ${isDark ? "text-gray-300 hover:bg-white/10" : "text-gray-700 hover:bg-brand-50"}`}
          >
            <Minus size={13} />
          </button>

          <span className={`min-w-5 text-center text-sm font-semibold tabular-nums ${isDark ? "text-white" : "text-gray-900"}`}>
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => increment(item.id)}
            aria-label={`Add one more ${item.name}`}
            className={`flex h-7 w-7 items-center justify-center rounded-full ${isDark ? "text-gray-300 hover:bg-white/10" : "text-gray-700 hover:bg-brand-50"}`}
          >
            <Plus size={13} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => removeItem(item.id)}
          aria-label={`Remove ${item.name} from cart`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
