import { ShoppingCart } from "lucide-react";

export function EmptyCart() {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 text-center"
      data-testid="empty-cart-message"
    >
      <ShoppingCart
        className="w-16 h-16 text-gray-300 mb-4"
        aria-hidden="true"
      />
      <h3 className="text-lg font-semibold text-gray-700 mb-1">
        Your cart is empty
      </h3>
      <p className="text-gray-500 text-sm max-w-xs">
        Add at least one product from the catalogue above to place an order.
      </p>
    </div>
  );
}

