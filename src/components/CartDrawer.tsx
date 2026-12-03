"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { CartLineItem } from "@/components/CartLineItem";
import { OrderSummary } from "@/components/OrderSummary";
import { useCart } from "@/lib/cart-context";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { lines, subtotal } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white shadow-xl transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
          <h2 className="text-lg font-bold">Your cart</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4">
          {lines.length === 0 ? (
            <p className="py-16 text-center text-sm text-foreground/50">
              Your cart is empty. Add a meal to get started.
            </p>
          ) : (
            <div className="divide-y divide-black/5">
              {lines.map((line) => (
                <CartLineItem key={line.item.id} line={line} />
              ))}
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-black/10 p-4">
            <OrderSummary subtotal={subtotal} />
            <Link
              href="/checkout"
              onClick={onClose}
              className="mt-4 block w-full rounded-full bg-brand-600 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Proceed to checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
