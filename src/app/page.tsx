"use client";

import { useCallback } from "react";
import { Header } from "@/components/Header";
import { ProductList } from "@/components/ProductList";
import { CartSummary } from "@/components/CartSummary";
import { CheckoutForm } from "@/components/CheckoutForm";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useCheckout";
import { PRODUCTS } from "@/data/products";

export default function CheckoutPage() {
  const cart = useCart();
  const checkout = useCheckout();

  const handlePlaceOrder = useCallback(
    (customerName: string) => {
      checkout.placeOrder(customerName, cart.items);
    },
    [checkout, cart.items]
  );

  const handleNewOrder = useCallback(() => {
    checkout.resetCheckout();
    cart.clearCart();
  }, [checkout, cart]);

  // Order confirmed: show confirmation screen
  if (checkout.status === "confirmed" && checkout.order) {
    return (
      <OrderConfirmation
        order={checkout.order}
        onNewOrder={handleNewOrder}
      />
    );
  }

  return (
    <>
      <Header itemCount={cart.itemCount} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-500 text-sm mt-1">
            Select your products, review your cart, and place your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Products */}
          <div className="lg:col-span-3 space-y-6">
            <ProductList
              products={PRODUCTS}
              cartItems={cart.items}
              onAddProduct={cart.addProduct}
            />

            <CartSummary
              items={cart.items}
              onIncrement={cart.incrementProductQty}
              onDecrement={cart.decrementProductQty}
              onRemove={cart.removeProduct}
              cartError={checkout.validationErrors.cart}
            />
          </div>

          {/* Right: Checkout form */}
          <div className="lg:col-span-2">
            <div className="sticky top-20">
              <CheckoutForm
                items={cart.items}
                validationErrors={checkout.validationErrors}
                isProcessing={checkout.status === "processing"}
                onPlaceOrder={handlePlaceOrder}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

