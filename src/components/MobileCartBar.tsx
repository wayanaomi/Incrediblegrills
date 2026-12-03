"use client";

import { useCart } from "@/lib/cart-context";
import { formatNaira } from "@/lib/format";

export function MobileCartBar({ onOpenCart }: { onOpenCart: () => void }) {
  const { totalItems, subtotal } = useCart();

  if (totalItems === 0) return null;

  return (
    <button
      type="button"
      onClick={onOpenCart}
      className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-full bg-brand-600 px-5 py-3 text-white shadow-lg transition-colors hover:bg-brand-700 md:hidden"
    >
      <span className="text-sm font-semibold">
        {totalItems} {totalItems === 1 ? "item" : "items"} in cart
      </span>
      <span className="text-sm font-bold">{formatNaira(subtotal)}</span>
    </button>
  );
}
