"use client";

import { useState, useCallback } from "react";
import type { CartItem, Product } from "@/types/product";
import {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  setItemQuantity,
} from "@/lib/calculations";

export interface UseCartReturn {
  items: CartItem[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  incrementProductQty: (productId: string) => void;
  decrementProductQty: (productId: string) => void;
  setProductQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([]);

  const addProduct = useCallback((product: Product) => {
    setItems((prev) => addItem(prev, product));
  }, []);

  const removeProduct = useCallback((productId: string) => {
    setItems((prev) => removeItem(prev, productId));
  }, []);

  const incrementProductQty = useCallback((productId: string) => {
    setItems((prev) => incrementQuantity(prev, productId));
  }, []);

  const decrementProductQty = useCallback((productId: string) => {
    setItems((prev) => decrementQuantity(prev, productId));
  }, []);

  const setProductQty = useCallback(
    (productId: string, quantity: number) => {
      setItems((prev) => setItemQuantity(prev, productId, quantity));
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    addProduct,
    removeProduct,
    incrementProductQty,
    decrementProductQty,
    setProductQty,
    clearCart,
    itemCount,
  };
}

