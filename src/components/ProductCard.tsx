import { Plus } from "lucide-react";
import type { Product } from "@/types/product";
import { formatCurrency } from "@/lib/currency";

interface ProductCardProps {
  product: Product;
  isInCart: boolean;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, isInCart, onAdd }: ProductCardProps) {
  return (
    <article
      className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
      aria-label={`${product.name} product card`}
    >
      {/* Product visual */}
      <div className="flex items-center justify-center h-40 bg-gradient-to-br from-sky-50 to-indigo-50">
        <span className="text-7xl" role="img" aria-label={product.name}>
          {product.emoji}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 text-base mb-1">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-3">{product.description}</p>

        <div className="flex items-center justify-between">
          <span
            className="text-lg font-bold text-sky-700"
            aria-label={`Price: ${formatCurrency(product.priceInPaise)}`}
          >
            {formatCurrency(product.priceInPaise)}
          </span>

          <button
            type="button"
            onClick={() => onAdd(product)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 ${
              isInCart
                ? "bg-green-100 text-green-700 hover:bg-green-200"
                : "bg-sky-600 text-white hover:bg-sky-700"
            }`}
            aria-label={
              isInCart
                ? `Add another ${product.name} to cart`
                : `Add ${product.name} to cart`
            }
            data-testid={`add-${product.id}`}
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {isInCart ? "Add Again" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

