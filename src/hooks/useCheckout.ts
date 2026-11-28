"use client";

import { useState, useRef, useCallback } from "react";
import type { CartItem } from "@/types/product";
import type { CheckoutStatus, OrderDetails, ValidationErrors } from "@/types/checkout";
import { validateCheckout, isValid } from "@/lib/validation";
import { calculateOrderTotal } from "@/lib/calculations";
import { generateOrderRef } from "@/lib/order-reference";

export interface UseCheckoutReturn {
  status: CheckoutStatus;
  order: OrderDetails | null;
  validationErrors: ValidationErrors;
  placeOrder: (customerName: string, items: CartItem[]) => void;
  resetCheckout: () => void;
}

export function useCheckout(): UseCheckoutReturn {
  const [status, setStatus] = useState<CheckoutStatus>("idle");
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  // Synchronous guard — prevents duplicate submissions even before React re-renders
  const isProcessingRef = useRef(false);

  const placeOrder = useCallback(
    (customerName: string, items: CartItem[]) => {
      // Synchronous duplicate-submission guard
      if (isProcessingRef.current) return;

      const errors = validateCheckout(customerName, items);
      if (!isValid(errors)) {
        setValidationErrors(errors);
        return;
      }

      // Set the guard before any async or state updates
      isProcessingRef.current = true;
      setStatus("processing");
      setValidationErrors({});

      // Deterministic synchronous order creation — no fake async delay
      const orderDetails: OrderDetails = {
        orderRef: generateOrderRef(),
        customerName: customerName.trim(),
        items: [...items],
        totalInPaise: calculateOrderTotal(items),
        placedAt: new Date().toISOString(),
      };

      setOrder(orderDetails);
      setStatus("confirmed");
      // Guard remains true — no further submissions possible until reset
    },
    []
  );

  const resetCheckout = useCallback(() => {
    isProcessingRef.current = false;
    setStatus("idle");
    setOrder(null);
    setValidationErrors({});
  }, []);

  return { status, order, validationErrors, placeOrder, resetCheckout };
}

