import type { ValidationErrors } from "@/types/checkout";
import type { CartItem } from "@/types/product";

/**
 * Validates the customer name field.
 * Returns an error message string or undefined if valid.
 */
export function validateCustomerName(name: string): string | undefined {
  if (!name || name.trim().length === 0) {
    return "Please enter your full name to continue.";
  }
  return undefined;
}

/**
 * Validates the cart is not empty.
 * Returns an error message string or undefined if valid.
 */
export function validateCart(items: CartItem[]): string | undefined {
  if (items.length === 0) {
    return "Your cart is empty. Please add at least one product before placing an order.";
  }
  return undefined;
}

/**
 * Runs all checkout validations and returns a ValidationErrors object.
 * An empty object means validation passed.
 */
export function validateCheckout(
  customerName: string,
  items: CartItem[]
): ValidationErrors {
  const errors: ValidationErrors = {};

  const nameError = validateCustomerName(customerName);
  if (nameError) errors.customerName = nameError;

  const cartError = validateCart(items);
  if (cartError) errors.cart = cartError;

  return errors;
}

/**
 * Returns true if validation errors object has no errors.
 */
export function isValid(errors: ValidationErrors): boolean {
  return Object.keys(errors).length === 0;
}

