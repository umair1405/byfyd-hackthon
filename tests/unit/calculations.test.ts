import { describe, it, expect } from "vitest";
import {
  calculateLineTotal,
  calculateOrderTotal,
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  setItemQuantity,
} from "@/lib/calculations";
import { PRODUCTS } from "@/data/products";
import type { CartItem } from "@/types/product";

const headphones = PRODUCTS[0]; // ₹1,499 → 149900 paise
const keyboard = PRODUCTS[1]; // ₹2,499 → 249900 paise

describe("calculateLineTotal", () => {
  it("calculates line total for a single item at qty 1", () => {
    const item: CartItem = { product: headphones, quantity: 1 };
    expect(calculateLineTotal(item)).toBe(149900);
  });

  it("calculates line total for qty 2 (₹2,998)", () => {
    const item: CartItem = { product: headphones, quantity: 2 };
    expect(calculateLineTotal(item)).toBe(299800);
  });

  it("calculates line total for keyboard at qty 3 (₹7,497)", () => {
    const item: CartItem = { product: keyboard, quantity: 3 };
    expect(calculateLineTotal(item)).toBe(749700);
  });

  it("calculates line total for keyboard at qty 1", () => {
    const item: CartItem = { product: keyboard, quantity: 1 };
    expect(calculateLineTotal(item)).toBe(249900);
  });

  it("calculates line total for large quantity", () => {
    const item: CartItem = { product: headphones, quantity: 100 };
    expect(calculateLineTotal(item)).toBe(14990000);
  });
});

describe("calculateOrderTotal", () => {
  it("returns 0 for empty cart", () => {
    expect(calculateOrderTotal([])).toBe(0);
  });

  it("calculates total for single item", () => {
    const items: CartItem[] = [{ product: headphones, quantity: 1 }];
    expect(calculateOrderTotal(items)).toBe(149900);
  });

  it("calculates total for headphones×2 + keyboard×3 = ₹10,495", () => {
    const items: CartItem[] = [
      { product: headphones, quantity: 2 },
      { product: keyboard, quantity: 3 },
    ];
    // 2×149900 + 3×249900 = 299800 + 749700 = 1049500 paise = ₹10,495
    expect(calculateOrderTotal(items)).toBe(1049500);
  });

  it("calculates total for headphones×4 + keyboard×3 = ₹13,493", () => {
    const items: CartItem[] = [
      { product: headphones, quantity: 4 },
      { product: keyboard, quantity: 3 },
    ];
    // 4×149900 + 3×249900 = 599600 + 749700 = 1349300 paise = ₹13,493
    expect(calculateOrderTotal(items)).toBe(1349300);
  });

  it("calculates total for two identical products", () => {
    const items: CartItem[] = [
      { product: headphones, quantity: 1 },
      { product: keyboard, quantity: 1 },
    ];
    // 149900 + 249900 = 399800 = ₹3,998
    expect(calculateOrderTotal(items)).toBe(399800);
  });
});

describe("addItem", () => {
  it("adds a new product with qty 1 to empty cart", () => {
    const result = addItem([], headphones);
    expect(result).toHaveLength(1);
    expect(result[0].product.id).toBe("wireless-headphones");
    expect(result[0].quantity).toBe(1);
  });

  it("increments quantity when adding an existing product", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 2 }];
    const result = addItem(cart, headphones);
    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(3);
  });

  it("adds a second distinct product without affecting first", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    const result = addItem(cart, keyboard);
    expect(result).toHaveLength(2);
    expect(result[1].product.id).toBe("mechanical-keyboard");
    expect(result[1].quantity).toBe(1);
  });
});

describe("removeItem", () => {
  it("removes a product from the cart", () => {
    const cart: CartItem[] = [
      { product: headphones, quantity: 1 },
      { product: keyboard, quantity: 2 },
    ];
    const result = removeItem(cart, "wireless-headphones");
    expect(result).toHaveLength(1);
    expect(result[0].product.id).toBe("mechanical-keyboard");
  });

  it("returns empty array when removing the only item", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    expect(removeItem(cart, "wireless-headphones")).toHaveLength(0);
  });

  it("returns unchanged array when product not found", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    const result = removeItem(cart, "non-existent");
    expect(result).toHaveLength(1);
  });
});

describe("incrementQuantity", () => {
  it("increments quantity by 1", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 2 }];
    const result = incrementQuantity(cart, "wireless-headphones");
    expect(result[0].quantity).toBe(3);
  });

  it("does not modify other items", () => {
    const cart: CartItem[] = [
      { product: headphones, quantity: 1 },
      { product: keyboard, quantity: 5 },
    ];
    const result = incrementQuantity(cart, "wireless-headphones");
    expect(result[0].quantity).toBe(2);
    expect(result[1].quantity).toBe(5);
  });
});

describe("decrementQuantity", () => {
  it("decrements quantity by 1", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 3 }];
    const result = decrementQuantity(cart, "wireless-headphones");
    expect(result[0].quantity).toBe(2);
  });

  it("does not go below 1", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    const result = decrementQuantity(cart, "wireless-headphones");
    expect(result[0].quantity).toBe(1);
  });

  it("clamps at 1 when quantity is already 1", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    const r1 = decrementQuantity(cart, "wireless-headphones");
    const r2 = decrementQuantity(r1, "wireless-headphones");
    expect(r2[0].quantity).toBe(1);
  });
});

describe("setItemQuantity", () => {
  it("sets the quantity exactly", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    const result = setItemQuantity(cart, "wireless-headphones", 5);
    expect(result[0].quantity).toBe(5);
  });

  it("clamps decimal to integer via truncation", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 1 }];
    const result = setItemQuantity(cart, "wireless-headphones", 2.9);
    expect(result[0].quantity).toBe(2);
  });

  it("clamps negative to 1", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 3 }];
    const result = setItemQuantity(cart, "wireless-headphones", -1);
    expect(result[0].quantity).toBe(1);
  });

  it("clamps zero to 1", () => {
    const cart: CartItem[] = [{ product: headphones, quantity: 3 }];
    const result = setItemQuantity(cart, "wireless-headphones", 0);
    expect(result[0].quantity).toBe(1);
  });
});

