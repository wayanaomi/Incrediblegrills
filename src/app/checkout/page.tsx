import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = {
  title: "Checkout | Incrediblegrills",
};

export default function CheckoutPage() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-black/5 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
          <Link
            href="/"
            className="flex items-center gap-1 text-sm font-medium text-foreground/70 hover:text-brand-600"
          >
            <ArrowLeft size={16} />
            Back to menu
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 overflow-x-clip px-4 py-5 sm:px-6 sm:py-8">
        <h1 className="mb-6 text-xl font-bold">Checkout</h1>
        <CheckoutForm />
      </main>
    </>
  );
}
