import type { CartItem } from "@/types/product";
import { CartItemRow } from "./CartItem";
import { EmptyCart } from "./EmptyCart";
import { formatCurrency } from "@/lib/currency";
import { calculateOrderTotal } from "@/lib/calculations";

interface CartSummaryProps {
  items: CartItem[];
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  cartError?: string;
}

export function CartSummary({
  items,
  onIncrement,
  onDecrement,
  onRemove,
  cartError,
}: CartSummaryProps) {
  const orderTotal = calculateOrderTotal(items);

  return (
    <section
      aria-labelledby="cart-heading"
      className="bg-white rounded-xl border border-gray-200 shadow-sm"
    >
      <div className="px-5 pt-5 pb-3 border-b border-gray-100">
        <h2 id="cart-heading" className="text-lg font-bold text-gray-900">
          Your Cart
        </h2>
      </div>

      {cartError && (
        <div
          role="alert"
          aria-live="polite"
          className="mx-5 mt-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-start gap-2"
          data-testid="cart-error-message"
        >
          <span aria-hidden="true">⚠</span>
          <span>{cartError}</span>
        </div>
      )}

      <div className="px-5">
        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <ul aria-label="Cart items" className="divide-y divide-gray-100">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onIncrement={onIncrement}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
              ))}
            </ul>

            <div className="pt-4 pb-5 border-t border-gray-200 mt-2">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-gray-700">
                  Order Total
                </span>
                <span
                  className="text-xl font-bold text-sky-700"
                  aria-label={`Order total: ${formatCurrency(orderTotal)}`}
                  data-testid="order-total"
                >
                  {formatCurrency(orderTotal)}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

