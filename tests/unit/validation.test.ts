import { describe, it, expect } from "vitest";
import {
  validateCustomerName,
  validateCart,
  validateCheckout,
  isValid,
} from "@/lib/validation";
import type { CartItem } from "@/types/product";
import { PRODUCTS } from "@/data/products";

const headphones = PRODUCTS[0];
const sampleCart: CartItem[] = [{ product: headphones, quantity: 1 }];

describe("validateCustomerName", () => {
  it("returns undefined for a valid name", () => {
    expect(validateCustomerName("Jane Doe")).toBeUndefined();
  });

  it("returns error for empty string", () => {
    const result = validateCustomerName("");
    expect(result).toBeDefined();
    expect(result).toContain("name");
  });

  it("returns error for whitespace-only string", () => {
    const result = validateCustomerName("   ");
    expect(result).toBeDefined();
  });

  it("returns error for tab-only string", () => {
    const result = validateCustomerName("\t\n ");
    expect(result).toBeDefined();
  });

  it("accepts name with single character", () => {
    expect(validateCustomerName("A")).toBeUndefined();
  });

  it("accepts name with extra surrounding spaces (non-empty)", () => {
    expect(validateCustomerName("  Jane  ")).toBeUndefined();
  });
});

describe("validateCart", () => {
  it("returns undefined for a non-empty cart", () => {
    expect(validateCart(sampleCart)).toBeUndefined();
  });

  it("returns error for empty cart", () => {
    const result = validateCart([]);
    expect(result).toBeDefined();
    expect(result).toContain("empty");
  });
});

describe("validateCheckout", () => {
  it("returns empty errors object when both name and cart are valid", () => {
    const errors = validateCheckout("Jane Doe", sampleCart);
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it("returns customerName error when name is missing", () => {
    const errors = validateCheckout("", sampleCart);
    expect(errors.customerName).toBeDefined();
    expect(errors.cart).toBeUndefined();
  });

  it("returns cart error when cart is empty", () => {
    const errors = validateCheckout("Jane Doe", []);
    expect(errors.cart).toBeDefined();
    expect(errors.customerName).toBeUndefined();
  });

  it("returns both errors when both name and cart are invalid", () => {
    const errors = validateCheckout("", []);
    expect(errors.customerName).toBeDefined();
    expect(errors.cart).toBeDefined();
  });
});

describe("isValid", () => {
  it("returns true for empty errors object", () => {
    expect(isValid({})).toBe(true);
  });

  it("returns false when errors contain customerName", () => {
    expect(isValid({ customerName: "Required" })).toBe(false);
  });

  it("returns false when errors contain cart", () => {
    expect(isValid({ cart: "Empty" })).toBe(false);
  });
});

