import { CheckCircle2, Package } from "lucide-react";
import type { OrderDetails } from "@/types/checkout";
import { formatCurrency } from "@/lib/currency";
import { calculateLineTotal } from "@/lib/calculations";

interface OrderConfirmationProps {
  order: OrderDetails;
  onNewOrder: () => void;
}

export function OrderConfirmation({ order, onNewOrder }: OrderConfirmationProps) {
  return (
    <main
      className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 flex items-center justify-center p-4"
      data-testid="order-confirmation"
      aria-labelledby="confirmation-heading"
    >
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 max-w-lg w-full overflow-hidden">
        {/* Success header */}
        <div className="bg-gradient-to-r from-sky-600 to-indigo-600 px-8 py-8 text-center">
          <CheckCircle2
            className="w-16 h-16 text-white mx-auto mb-3"
            aria-hidden="true"
          />
          <h1
            id="confirmation-heading"
            className="text-2xl font-bold text-white"
          >
            Order Confirmed!
          </h1>
          <p className="text-sky-100 text-sm mt-1">
            Thank you for your order, {order.customerName}.
          </p>
        </div>

        <div className="px-8 py-6">
          {/* Order reference */}
          <div className="bg-gray-50 rounded-lg px-4 py-3 mb-5 border border-gray-200">
            <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">
              Order Reference
            </p>
            <p
              className="font-mono font-bold text-gray-900 text-base"
              data-testid="order-ref"
              aria-label={`Order reference: ${order.orderRef}`}
            >
              {order.orderRef}
            </p>
          </div>

          {/* Customer name */}
          <div className="mb-5">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
              Customer
            </p>
            <p
              className="font-semibold text-gray-900"
              data-testid="confirmation-customer-name"
            >
              {order.customerName}
            </p>
          </div>

          {/* Items summary */}
          <div className="mb-5">
            <h2 className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">
              Items Ordered
            </h2>
            <ul className="space-y-2">
              {order.items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true">{item.product.emoji}</span>
                    <span className="text-gray-700">
                      {item.product.name}
                      <span className="text-gray-500 ml-1">
                        × {item.quantity}
                      </span>
                    </span>
                  </div>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(calculateLineTotal(item))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Total */}
          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700">Total Paid</span>
              <span
                className="text-xl font-bold text-sky-700"
                data-testid="confirmation-total"
              >
                {formatCurrency(order.totalInPaise)}
              </span>
            </div>
          </div>

          {/* New order button */}
          <button
            type="button"
            onClick={onNewOrder}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-sky-600 text-white rounded-lg font-semibold text-sm hover:bg-sky-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            data-testid="new-order-btn"
          >
            <Package className="w-4 h-4" aria-hidden="true" />
            Start New Order
          </button>
        </div>
      </div>
    </main>
  );
}

