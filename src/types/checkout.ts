import type { CartItem } from "./product";

export type CheckoutStatus = "idle" | "processing" | "confirmed" | "error";

export interface OrderDetails {
  orderRef: string;
  customerName: string;
  items: CartItem[];
  /** Total in paise */
  totalInPaise: number;
  placedAt: string;
}

export interface ValidationErrors {
  customerName?: string;
  cart?: string;
}

export interface CheckoutState {
  status: CheckoutStatus;
  order: OrderDetails | null;
  validationErrors: ValidationErrors;
}

