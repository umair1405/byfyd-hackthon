import type { CartItem } from "@/types/product";

/**
 * Calculates the line total for a single cart item in paise.
 * Uses integer arithmetic — no floating-point.
 */
export function calculateLineTotal(item: CartItem): number {
  return item.product.priceInPaise * item.quantity;
}

/**
 * Calculates the order total for all cart items in paise.
 */
export function calculateOrderTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), 0);
}

/**
 * Returns updated items array with quantity changed for a specific product.
 * Returns the same array if productId not found.
 * Clamps quantity to minimum of 1.
 */
export function setItemQuantity(
  items: CartItem[],
  productId: string,
  quantity: number
): CartItem[] {
  const safeQty = Math.max(1, Math.trunc(quantity));
  return items.map((item) =>
    item.product.id === productId ? { ...item, quantity: safeQty } : item
  );
}

/**
 * Increments quantity for a product in the cart.
 */
export function incrementQuantity(
  items: CartItem[],
  productId: string
): CartItem[] {
  return items.map((item) =>
    item.product.id === productId
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );
}

/**
 * Decrements quantity for a product, minimum 1.
 */
export function decrementQuantity(
  items: CartItem[],
  productId: string
): CartItem[] {
  return items.map((item) =>
    item.product.id === productId
      ? { ...item, quantity: Math.max(1, item.quantity - 1) }
      : item
  );
}

/**
 * Removes a product from the cart.
 */
export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

/**
 * Adds a product to the cart (quantity 1). If already in cart, increments.
 */
export function addItem(
  items: CartItem[],
  product: import("@/types/product").Product
): CartItem[] {
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return incrementQuantity(items, product.id);
  }
  return [...items, { product, quantity: 1 }];
}

