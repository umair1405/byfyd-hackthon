import type { Product } from "@/types/product";

/** Prices stored as paise (integer) for deterministic arithmetic */
export const PRODUCTS: Product[] = [
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    description: "Premium wireless audio experience",
    priceInPaise: 149900, // ₹1,499
    emoji: "🎧",
  },
  {
    id: "mechanical-keyboard",
    name: "Mechanical Keyboard",
    description: "Mechanical keyboard for everyday productivity",
    priceInPaise: 249900, // ₹2,499
    emoji: "⌨️",
  },
];

