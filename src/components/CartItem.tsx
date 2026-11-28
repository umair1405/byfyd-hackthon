import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem } from "@/types/product";
import { formatCurrency } from "@/lib/currency";
import { calculateLineTotal } from "@/lib/calculations";

interface CartItemRowProps {
  item: CartItem;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
}

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const lineTotal = calculateLineTotal(item);

  return (
    <li
      className="flex items-start gap-4 py-4 border-b border-gray-100 last:border-0"
      data-testid={`cart-item-${item.product.id}`}
    >
      {/* Product emoji */}
      <div
        className="flex items-center justify-center w-12 h-12 rounded-lg bg-sky-50 text-2xl flex-shrink-0"
        aria-hidden="true"
      >
        {item.product.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 text-sm truncate">
          {item.product.name}
        </h4>
        <p className="text-xs text-gray-500 mb-2">
          Unit price:{" "}
          <span
            aria-label={`Unit price ${formatCurrency(item.product.priceInPaise)}`}
          >
            {formatCurrency(item.product.priceInPaise)}
          </span>
        </p>

        {/* Quantity controls */}
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label={`Quantity controls for ${item.product.name}`}
        >
          <button
            type="button"
            onClick={() => onDecrement(item.product.id)}
            disabled={item.quantity <= 1}
            className="w-7 h-7 flex items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-label={`Decrease quantity of ${item.product.name}`}
            data-testid={`decrement-${item.product.id}`}
          >
            <Minus className="w-3 h-3" aria-hidden="true" />
          </button>

          <span
            className="w-8 text-center text-sm font-semibold text-gray-900"
            aria-label={`Quantity: ${item.quantity}`}
            data-testid={`quantity-${item.product.id}`}
          >
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() => onIncrement(item.product.id)}
            className="w-7 h-7 flex items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-label={`Increase quantity of ${item.product.name}`}
            data-testid={`increment-${item.product.id}`}
          >
            <Plus className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Line total and remove */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span
          className="font-bold text-gray-900 text-sm"
          aria-label={`Line total for ${item.product.name}: ${formatCurrency(lineTotal)}`}
          data-testid={`line-total-${item.product.id}`}
        >
          {formatCurrency(lineTotal)}
        </span>
        <button
          type="button"
          onClick={() => onRemove(item.product.id)}
          className="text-red-500 hover:text-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 rounded"
          aria-label={`Remove ${item.product.name} from cart`}
          data-testid={`remove-${item.product.id}`}
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

