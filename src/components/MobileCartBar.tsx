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
      className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex min-h-14 items-center justify-between rounded-full border border-white/10 bg-brand-600 px-5 py-3 text-white shadow-2xl shadow-black/40 transition-colors hover:bg-brand-700 active:scale-[0.99] md:hidden"
    >
      <span className="text-sm font-semibold">
        {totalItems} {totalItems === 1 ? "item" : "items"} in cart
      </span>
      <span className="text-sm font-bold">{formatNaira(subtotal)}</span>
    </button>
  );
}
