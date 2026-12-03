"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart-context";
import { DELIVERY_FEE } from "@/lib/config";
import { OrderSummary } from "@/components/OrderSummary";
import { CartLineItem } from "@/components/CartLineItem";
import { formatNaira } from "@/lib/format";

interface FormState {
  fullName: string;
  phone: string;
  address: string;
  instructions: string;
}

interface OrderResponse {
  success?: boolean;
  error?: string;
  orderNumber?: string;
  whatsappUrl?: string;
  order?: {
    orderNumber: string;
    subtotal: number;
  };
}

const initialForm: FormState = {
  fullName: "",
  phone: "",
  address: "",
  instructions: "",
};

export function CheckoutForm() {
  const { lines, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successOrder, setSuccessOrder] = useState<OrderResponse["order"]>();

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setErrorMessage("");
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";

    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (!/^[0-9+\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    if (!form.address.trim()) {
      nextErrors.address = "Delivery address is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitOrder = async (channel: "WEBSITE" | "WHATSAPP") => {
    setErrorMessage("");
    setSuccessOrder(undefined);

    if (!validate() || lines.length === 0) return;

    setLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.fullName,
          phone: form.phone,
          deliveryAddress: form.address,
          instructions: form.instructions,
          channel,
          items: lines.map((line) => ({
            productId: line.item.id,
            quantity: line.quantity,
          })),
        }),
      });

      const data = (await response.json()) as OrderResponse;

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.orderNumber
            ? `${data.error ?? "There was a problem."} Your saved order reference is ${data.orderNumber}. Please contact Incrediblegrills.`
            : data.error ?? "We couldn't submit your order. Please try again.",
        );
        return;
      }

      if (channel === "WHATSAPP") {
        if (!data.whatsappUrl) {
          setErrorMessage(
            `Your order ${data.order?.orderNumber ?? ""} was saved, but WhatsApp could not be opened. Please contact Incrediblegrills.`,
          );
          return;
        }

        clearCart();
        window.location.assign(data.whatsappUrl);
        return;
      }

      setSuccessOrder(data.order);
      clearCart();
      setForm(initialForm);
    } catch {
      setErrorMessage(
        "We couldn't reach the order service. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleWebsiteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitOrder("WEBSITE");
  };

  if (successOrder) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-brand-600/20 bg-[#1a1817] p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600/10 text-2xl text-brand-700">
          ✓
        </div>
        <h2 className="text-xl font-bold">Order received!</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Your order has been saved successfully. Incrediblegrills will contact you to
          confirm your delivery details and charges.
        </p>
        <p className="mt-5 text-xs font-medium uppercase tracking-wide text-foreground/50">
          Your order reference
        </p>
        <p className="mt-1 text-lg font-bold text-brand-700">
          {successOrder.orderNumber}
        </p>
        <p className="mt-3 text-sm">
          Meal subtotal: <strong>{formatNaira(successOrder.subtotal)}</strong>
        </p>
        <p className="mt-1 text-xs text-foreground/60">
          Delivery fee will be calculated separately and confirmed before fulfilment. Payment has not been collected.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Back to menu
        </a>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <p className="rounded-xl border border-black/10 bg-[#1a1817] p-6 text-center text-sm text-foreground/60">
        Your cart is empty. Add meals from the menu before checking out.
      </p>
    );
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6">
      <form onSubmit={handleWebsiteSubmit} noValidate className="w-full min-w-0 space-y-4">
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-medium">
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            maxLength={120}
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="address" className="mb-1 block text-sm font-medium">
            Delivery address
          </label>
          <textarea
            id="address"
            rows={3}
            maxLength={500}
            autoComplete="street-address"
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
        </div>

        <div>
          <label htmlFor="instructions" className="mb-1 block text-sm font-medium">
            Delivery instructions <span className="text-foreground/40">(optional)</span>
          </label>
          <textarea
            id="instructions"
            rows={2}
            maxLength={1000}
            value={form.instructions}
            onChange={(e) => updateField("instructions", e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        {errorMessage && (
          <div role="alert" className="rounded-xl border border-red-500/20 bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-brand-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Saving your order..." : "Place website order"}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => void submitOrder("WHATSAPP")}
            className="w-full rounded-full border border-brand-600 py-3 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-600/5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Saving your order..." : "Order via WhatsApp"}
          </button>
        </div>

        <p className="text-xs leading-relaxed text-foreground/55">
          Website orders are saved directly. WhatsApp orders are saved first,
          then opened in WhatsApp for you to send. Incrediblegrills will confirm delivery
          charges separately. No online payment is collected at this stage.
        </p>
      </form>

      <div className="h-fit w-full min-w-0 max-w-full rounded-xl border border-black/10 bg-[#1a1817] p-3 sm:p-4">
        <h2 className="mb-2 text-base font-bold">Order summary</h2>
        <div className="divide-y divide-black/5">
          {lines.map((line) => (
            <CartLineItem key={line.item.id} line={line} variant="dark" />
          ))}
        </div>
        <OrderSummary subtotal={subtotal} deliveryFee={DELIVERY_FEE} variant="dark" />
      </div>
    </div>
  );
}
