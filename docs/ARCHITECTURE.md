# CheckoutGuard — Architecture Documentation

## Overview

CheckoutGuard is a single-page checkout application built with Next.js 15 (App Router), React 19, TypeScript (strict mode), and Tailwind CSS. The architecture follows clean separation of concerns with dedicated layers for data, business logic, state management, and presentation.

## Architectural Layers

```
Data Layer          → src/data/products.ts
Business Logic      → src/lib/ (calculations, currency, validation, order-reference)
State Management    → src/hooks/ (useCart, useCheckout)
Presentation        → src/components/
Application Shell   → src/app/ (layout.tsx, page.tsx)
```

## Module Responsibility Map

### `src/data/products.ts`
Single source of truth for product catalogue. Prices stored as integer **paise** (1 INR = 100 paise) to avoid floating-point arithmetic errors. All price-dependent calculations must derive from this module.

### `src/lib/calculations.ts`
Pure functions for cart arithmetic. No side effects, no component dependencies. Functions:
- `calculateLineTotal(item)` — unit price × quantity in paise
- `calculateOrderTotal(items)` — sum of all line totals
- `addItem`, `removeItem`, `incrementQuantity`, `decrementQuantity`, `setItemQuantity`

### `src/lib/currency.ts`
Single `formatCurrency(paise: number)` function. Uses `Intl.NumberFormat("en-IN", ...)` for correct Indian Rupee grouping. Throws if input is not an integer.

### `src/lib/validation.ts`
Pure validation functions returning error strings or `undefined`. No React imports. Validates: customer name (required, non-whitespace), cart (non-empty), combined checkout state.

### `src/lib/order-reference.ts`
Generates unique `CG-YYYYMMDD-XXXXXXXX` format order references using `crypto.getRandomValues` for cryptographic randomness.

### `src/hooks/useCart.ts`
React hook encapsulating cart state. Delegates all mutations to `src/lib/calculations.ts`. Exposes: `items`, `addProduct`, `removeProduct`, `incrementProductQty`, `decrementProductQty`, `setProductQty`, `clearCart`, `itemCount`.

### `src/hooks/useCheckout.ts`
React hook managing checkout lifecycle. Key implementation detail: uses `useRef` as a **synchronous guard** (`isProcessingRef`) in addition to React state to prevent duplicate submissions, because multiple click events can fire before React state updates propagate. Guard is set synchronously before any state mutation.

### `src/app/page.tsx`
Root page component. Composes `useCart` and `useCheckout` hooks. Conditionally renders either the checkout layout or the `OrderConfirmation` component based on `checkout.status`.

## Application State Machine

```
         ┌─────────────────────────────┐
         │           idle              │◄──── resetCheckout()
         └──────────────┬──────────────┘
                        │ placeOrder() — validation passes
                        ▼
         ┌─────────────────────────────┐
         │         processing          │  (synchronous — no async delay)
         └──────────────┬──────────────┘
                        │ order created
                        ▼
         ┌─────────────────────────────┐
         │          confirmed          │  → shows OrderConfirmation
         └─────────────────────────────┘
```

**Validation failure path**: `placeOrder()` with invalid inputs sets `validationErrors` state and returns without changing `status` from `idle`. The `isProcessingRef` guard is **not** set on validation failure, allowing the user to retry.

## Duplicate Submission Protection

The `useRef` guard (`isProcessingRef.current`) is set **synchronously** at the start of `placeOrder()` after validation passes. This prevents any subsequent call to `placeOrder()` — including calls triggered by rapid double-clicks before React state updates — from proceeding. The guard is only cleared by `resetCheckout()`.

## Monetary Arithmetic

All prices are stored and computed as **integer paise** (smallest currency unit):
- ₹1,499 → `149900` paise
- ₹2,499 → `249900` paise
- Line total: `priceInPaise × quantity` (integer multiplication, no floating-point)
- Order total: `sum(lineTotals)` (integer addition)
- Display: `paise / 100` → formatted via `Intl.NumberFormat`

## Testing Architecture

### Unit Tests (Vitest + jsdom)
Isolated tests for pure business logic. No React components. Located in `tests/unit/`.

### E2E Tests (Playwright)
Customer-visible behaviour assertions. Tests run against the built Next.js production server (`npm run start`). Located in `tests/e2e/`. 5 test files covering all mandatory and additional scenarios.

### Test Isolation
Each Playwright test navigates to a fresh page (`page.goto("/")`), ensuring clean application state independent of other tests.

## Directory Structure

```
checkoutguard/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # HTML shell, metadata
│   │   ├── page.tsx            # Root checkout page
│   │   └── globals.css         # Tailwind base styles
│   ├── components/
│   │   ├── Header.tsx          # Branding + cart count
│   │   ├── ProductCard.tsx     # Individual product display + add button
│   │   ├── ProductList.tsx     # Grid of ProductCards
│   │   ├── CartItem.tsx        # Cart row with quantity controls
│   │   ├── CartSummary.tsx     # Cart list + order total
│   │   ├── CheckoutForm.tsx    # Customer name + Place Order button
│   │   ├── ValidationMessage.tsx # Accessible error message
│   │   ├── OrderConfirmation.tsx # Success screen
│   │   └── EmptyCart.tsx       # Empty state display
│   ├── hooks/
│   │   ├── useCart.ts          # Cart state management
│   │   └── useCheckout.ts      # Checkout lifecycle + duplicate guard
│   ├── data/
│   │   └── products.ts         # Product catalogue (source of truth)
│   ├── lib/
│   │   ├── calculations.ts     # Pure cart arithmetic functions
│   │   ├── currency.ts         # INR formatting
│   │   ├── validation.ts       # Checkout validation
│   │   └── order-reference.ts  # Unique order ref generation
│   ├── types/
│   │   ├── product.ts          # Product, CartItem types
│   │   └── checkout.ts         # CheckoutStatus, OrderDetails, ValidationErrors
│   └── tests/
│       └── setup.ts            # Vitest + Testing Library setup
├── tests/
│   ├── e2e/
│   │   ├── successful-checkout.spec.ts
│   │   ├── missing-field.spec.ts
│   │   ├── quantity-calculation.spec.ts
│   │   ├── empty-cart.spec.ts
│   │   └── duplicate-submission.spec.ts
│   └── unit/
│       ├── calculations.test.ts
│       ├── validation.test.ts
│       └── cart.test.ts
├── docs/
│   ├── ARCHITECTURE.md         # This file
│   ├── TEST_PLAN.md
│   ├── TEST_RESULTS.md
│   └── DEFECT_REPORT.md
├── artifacts/
│   ├── screenshots/
│   ├── reports/
│   └── traces/
└── .github/
    └── workflows/
        └── ci.yml
```

## Technology Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Monetary representation | Integer paise | Eliminates floating-point rounding errors |
| Duplicate submission guard | `useRef` + state | `useRef` is synchronous; state alone may allow race conditions |
| Currency formatting | `Intl.NumberFormat("en-IN")` | Native API, correct Indian grouping, no extra dependency |
| State management | React hooks | Sufficient for this scope; no Redux/Zustand overhead needed |
| Test runner | Vitest | Native ESM, fast, compatible with Vite-style imports |
| E2E testing | Playwright | Reliable, auto-waits, semantic locators |
| Styling | Tailwind CSS | Utility-first, no runtime CSS-in-JS overhead |

