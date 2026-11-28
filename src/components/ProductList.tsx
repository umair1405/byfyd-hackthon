import type { Product } from "@/types/product";
import type { CartItem } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductListProps {
  products: Product[];
  cartItems: CartItem[];
  onAddProduct: (product: Product) => void;
}

export function ProductList({
  products,
  cartItems,
  onAddProduct,
}: ProductListProps) {
  const cartProductIds = new Set(cartItems.map((item) => item.product.id));

  return (
    <section aria-labelledby="products-heading">
      <h2
        id="products-heading"
        className="text-xl font-bold text-gray-900 mb-4"
      >
        Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isInCart={cartProductIds.has(product.id)}
            onAdd={onAddProduct}
          />
        ))}
      </div>
    </section>
  );
}

