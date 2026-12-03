import { formatNaira } from "@/lib/format";

interface OrderSummaryProps {
  subtotal: number;
  deliveryFee?: number;
}

export function OrderSummary({ subtotal, deliveryFee }: OrderSummaryProps) {
  return (
    <div className="w-full min-w-0 space-y-3 border-t border-black/10 pt-3 text-sm">
      <div className="flex min-w-0 items-center justify-between gap-3 text-foreground/70">
        <span>Meal subtotal</span>
        <span className="shrink-0 font-medium tabular-nums">
          {formatNaira(subtotal)}
        </span>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-3 text-foreground/70">
        <span>Delivery fee</span>
        <span className="shrink-0 text-right">
          {deliveryFee !== undefined
            ? formatNaira(deliveryFee)
            : "To be confirmed"}
        </span>
      </div>

      {deliveryFee === undefined ? (
        <p className="border-t border-black/10 pt-3 text-xs leading-relaxed text-foreground/60">
          Your final amount will be confirmed by Incrediblegrills after your delivery
          details are reviewed.
        </p>
      ) : (
        <div className="flex items-center justify-between gap-3 border-t border-black/10 pt-3 text-base font-bold text-foreground">
          <span>Total</span>
          <span className="shrink-0 tabular-nums">
            {formatNaira(subtotal + deliveryFee)}
          </span>
        </div>
      )}
    </div>
  );
}
