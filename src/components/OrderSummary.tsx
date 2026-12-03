import { formatNaira } from "@/lib/format";

interface OrderSummaryProps {
  subtotal: number;
  deliveryFee?: number;
  variant?: "light" | "dark";
}

export function OrderSummary({ subtotal, deliveryFee, variant = "light" }: OrderSummaryProps) {
  const isDark = variant === "dark";
  const mutedText = isDark ? "text-gray-300" : "text-gray-700";
  const strongText = isDark ? "text-white" : "text-gray-900";
  return (
    <div className={`w-full min-w-0 space-y-3 border-t pt-3 text-sm ${isDark ? "border-white/15" : "border-gray-200"}`}>
      <div className={`flex min-w-0 items-center justify-between gap-3 ${mutedText}`}>
        <span>Meal subtotal</span>
        <span className="shrink-0 font-medium tabular-nums">
          {formatNaira(subtotal)}
        </span>
      </div>

      <div className={`flex min-w-0 items-center justify-between gap-3 ${mutedText}`}>
        <span>Delivery fee</span>
        <span className="shrink-0 text-right">
          {deliveryFee !== undefined
            ? formatNaira(deliveryFee)
            : "To be confirmed"}
        </span>
      </div>

      {deliveryFee === undefined ? (
        <p className={`border-t pt-3 text-xs leading-relaxed ${isDark ? "border-white/15 text-gray-300" : "border-gray-200 text-gray-600"}`}>
          Your final amount will be confirmed by Incrediblegrills after your delivery
          details are reviewed.
        </p>
      ) : (
        <div className={`flex items-center justify-between gap-3 border-t pt-3 text-base font-bold ${isDark ? "border-white/15 text-white" : "border-gray-200 text-gray-900"}`}>
          <span>Total</span>
          <span className="shrink-0 tabular-nums">
            {formatNaira(subtotal + deliveryFee)}
          </span>
        </div>
      )}
    </div>
  );
}
