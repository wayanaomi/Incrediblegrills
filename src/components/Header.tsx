"use client";

import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart-context";

export function Header({ onCartClick }: { onCartClick: () => void }) {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101010]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-1 sm:px-6 lg:px-8">
        <a href="/" aria-label="Incrediblegrills home" onClick={closeMenu}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-white/70 md:flex">
          <a href="#menu" className="transition hover:text-orange-400">Menu</a>
          <a href="#about" className="transition hover:text-orange-400">About</a>
          <a href="https://wa.me/2349123004703" target="_blank" rel="noreferrer" className="transition hover:text-orange-400">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCartClick}
            aria-label={`Open cart${totalItems > 0 ? `, ${totalItems} items` : ""}`}
            className="relative flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#d92c1d] px-4 text-sm font-bold text-white transition hover:bg-[#f0442e] active:scale-95"
          >
            <ShoppingBag size={19} />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-400 px-1 text-xs font-black text-black">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange-400 hover:text-orange-400 active:scale-95 md:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#151211] px-4 py-3 shadow-xl md:hidden"
        >
          <a
            href="#menu"
            onClick={closeMenu}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            Explore menu
          </a>
          <a
            href="#about"
            onClick={closeMenu}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            About us
          </a>
          <a
            href="https://wa.me/2349123004703"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-orange-300 transition hover:bg-white/5"
          >
            Contact on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
