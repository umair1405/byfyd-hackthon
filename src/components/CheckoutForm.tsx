"use client";

import { useState } from "react";
import type { CartItem } from "@/types/product";
import type { ValidationErrors } from "@/types/checkout";
import { ValidationMessage } from "./ValidationMessage";
import { ShieldCheck, Loader2 } from "lucide-react";

interface CheckoutFormProps {
  items: CartItem[];
  validationErrors: ValidationErrors;
  isProcessing: boolean;
  onPlaceOrder: (customerName: string) => void;
}

export function CheckoutForm({
  items,
  validationErrors,
  isProcessing,
  onPlaceOrder,
}: CheckoutFormProps) {
  const [customerName, setCustomerName] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onPlaceOrder(customerName);
  }

  const isDisabled = isProcessing || items.length === 0;

  return (
    <section
      aria-labelledby="checkout-heading"
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
    >
      <h2 id="checkout-heading" className="text-lg font-bold text-gray-900 mb-4">
        Customer Information
      </h2>

      <form onSubmit={handleSubmit} noValidate aria-label="Checkout form">
        <div className="mb-5">
          <label
            htmlFor="customer-name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="customer-name"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!validationErrors.customerName}
            aria-describedby={
              validationErrors.customerName
                ? "customer-name-error"
                : undefined
            }
            className={`w-full px-4 py-2.5 rounded-lg border text-gray-900 placeholder-gray-400 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 ${
              validationErrors.customerName
                ? "border-red-400 bg-red-50"
                : "border-gray-300 bg-white"
            }`}
          />
          {validationErrors.customerName && (
            <ValidationMessage
              id="customer-name-error"
              message={validationErrors.customerName}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          aria-disabled={isDisabled}
          data-testid="place-order-btn"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-sky-600 text-white rounded-lg font-semibold text-sm hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
        >
          {isProcessing ? (
            <>
              <Loader2
                className="w-4 h-4 animate-spin"
                aria-hidden="true"
              />
              Processing...
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Place Order
            </>
          )}
        </button>
      </form>
    </section>
  );
}

