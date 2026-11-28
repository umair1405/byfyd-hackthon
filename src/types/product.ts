// All monetary values stored as integer paise (1 INR = 100 paise)
// to avoid floating-point arithmetic errors.

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Price in paise (integer). e.g., ₹1,499 → 149900 */
  priceInPaise: number;
  emoji: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

