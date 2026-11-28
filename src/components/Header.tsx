import { ShieldCheck, ShoppingBag } from "lucide-react";

interface HeaderProps {
  itemCount: number;
}

export function Header({ itemCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="w-7 h-7 text-sky-600"
              aria-hidden="true"
            />
            <div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                CheckoutGuard
              </span>
              <p className="text-xs text-gray-500 leading-none hidden sm:block">
                Every Checkout Verified. Every Order Protected.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            <span
              className="text-sm font-medium"
              aria-label={`${itemCount} item${itemCount !== 1 ? "s" : ""} in cart`}
            >
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

