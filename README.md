# CheckoutGuard

**Every Checkout Verified. Every Order Protected.**

A reliable, single-page e-commerce checkout application built with Next.js, React, TypeScript (strict mode), and Tailwind CSS, backed by deterministic integer-paise monetary calculations, synchronous duplicate-submission protection, Vitest unit tests, and Playwright end-to-end browser tests.

---

## Problem Statement

Build a reliable single-page checkout experience for a small online store with two fixed-price products and demonstrate its correctness through automated browser testing. Customers must be able to add/remove products, update quantities, view accurate line and order totals, enter required customer information, and receive **exactly one** order confirmation after a successful checkout.

---

## Features

- **Centralized Product Catalogue** (`src/data/products.ts`):
  - **Wireless Headphones** — ₹1,499 (`149900` paise)
  - **Mechanical Keyboard** — ₹2,499 (`249900` paise)
- **Deterministic Monetary Arithmetic**: All prices and totals are calculated using integer paise (`1 INR = 100 paise`) with zero floating-point arithmetic, formatted via `Intl.NumberFormat("en-IN")`.
- **Cart Management**: Add, remove, increment, and decrement quantities (minimum quantity clamped at `1`).
- **Validation & State Preservation**:
  - Blocks checkout when cart is empty.
  - Blocks checkout when customer name is blank or whitespace-only, associating `aria-invalid` and `aria-describedby` with the input field while preserving cart contents.
- **Synchronous Duplicate-Submission Protection**: Uses a synchronous `useRef` guard (`isProcessingRef`) alongside UI state and button disabling so rapid double-clicks cannot create multiple orders or confirmations.
- **Single Order Confirmation**: Displays customer name, unique `CG-YYYYMMDD-XXXXXXXX` order reference, ordered items, final total, and a safe option to start a new order.
- **Accessible & Responsive UI**: Semantic HTML, ARIA alerts/labels, keyboard navigation, and visible focus indicators.

---

## Technology Stack

- **Frontend**: Next.js 15.1.0 (App Router), React 19, TypeScript (strict mode), Tailwind CSS, Lucide React
- **Unit Testing**: Vitest 2.1.x, jsdom, Testing Library
- **E2E Browser Testing**: Playwright 1.49.x (Chromium)
- **Code Quality**: ESLint (`eslint-config-next`), TypeScript (`tsc --noEmit`)
- **CI/CD**: GitHub Actions (`.github/workflows/ci.yml`)

---

## Architecture Overview

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full architectural breakdown.

- **Data Layer**: `src/data/products.ts`
- **Pure Business Logic**: `src/lib/calculations.ts`, `src/lib/currency.ts`, `src/lib/validation.ts`, `src/lib/order-reference.ts`
- **State & Lifecycle Hooks**: `src/hooks/useCart.ts`, `src/hooks/useCheckout.ts`
- **UI Components**: `src/components/` (`Header`, `ProductList`, `ProductCard`, `CartSummary`, `CartItem`, `CheckoutForm`, `ValidationMessage`, `OrderConfirmation`, `EmptyCart`)
- **App Shell**: `src/app/layout.tsx`, `src/app/page.tsx`

---

## Prerequisites

- **Node.js**: v20+ (verified on v22.16.0)
- **npm**: v10+ (verified on v10.9.2)

---

## Exact Installation & Run Commands

### 1. Install Dependencies

```bash
npm install
npx playwright install chromium
```

### 2. Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Start

```bash
npm run build
npm run start
```

### 4. Code Quality Checks

```bash
npm run lint
npm run typecheck
```

### 5. Unit Tests (Vitest)

```bash
npm run test:unit
```

### 6. End-to-End Browser Tests (Playwright)

```bash
npm run test:e2e
```

Playwright automatically starts the production server (`npm run start`) via `playwright.config.ts` `webServer` if not already running.

### 7. View Playwright HTML Report

```bash
npm run test:report
```

---

## Test Coverage Summary

- **Unit Tests (`npm run test:unit`)**: 3 files, **48 tests passed**
  - `tests/unit/calculations.test.ts` (25 tests): line totals, multi-product totals, add/remove, increment/decrement, boundary clamping
  - `tests/unit/validation.test.ts` (15 tests): empty/whitespace name validation, empty cart validation, combined checkout validation
  - `tests/unit/cart.test.ts` (8 tests): INR currency formatting and non-integer guard
- **Playwright E2E Tests (`npm run test:e2e`)**: 5 spec files, **10 tests passed**
  - Mandatory Test 1: Successful Checkout + keyboard accessibility
  - Mandatory Test 2: Missing Required Field + whitespace-only validation
  - Mandatory Test 3: Quantity Change & Exact Totals (`₹2,998`, `₹7,497`, `₹10,495`, `₹13,493`) + minimum boundary `1`
  - Additional: Empty Cart blocking & product removal total updates
  - Additional: Rapid double-click duplicate submission protection

See [docs/TEST_PLAN.md](docs/TEST_PLAN.md), [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md), and [docs/DEFECT_REPORT.md](docs/DEFECT_REPORT.md) for full details.

---

## Manual Testing Instructions

1. Start the app (`npm run dev`) and open `http://localhost:3000`.
2. **Scenario 1 — Empty Cart**: Leave the cart empty, optionally type a name, and observe that **Place Order** is disabled and *"Your cart is empty"* is displayed with no confirmation generated.
3. **Scenario 2 — Rapid Double-Click**: Add **Wireless Headphones**, enter a valid name, and rapidly double-click **Place Order**. Verify only one confirmation screen and one `CG-YYYYMMDD-XXXXXXXX` order reference appear.

---

## Evidence Directory

- `artifacts/screenshots/`:
  - `successful-checkout.png`
  - `missing-field-validation.png`
  - `quantity-calculation.png`
  - `empty-cart.png`
  - `duplicate-submission.png`
- `artifacts/reports/playwright/index.html`: Playwright HTML report
- `artifacts/traces/`: Playwright failure traces/test outputs

---

## Assumptions, Limitations & What Was Not Tested

### Assumptions
- Frontend-only demonstration with synthetic product and customer data; no backend persistence, authentication, or payment gateway is required.
- All prices are whole Indian Rupees stored as integer paise.

### Known Limitations
- Cart and order state are held in React memory only and reset on full page reload.
- `order-reference.ts` uses `crypto.getRandomValues` in the browser/Node runtime rather than a server-issued sequential ID.

### What Was Not Tested
- Cross-browser execution on Firefox and WebKit (Playwright project configured for Chromium).
- Multi-currency localization outside `en-IN` / `INR`.
- Load/stress testing or backend API integration (out of scope).

---

## Reproduction Instructions

```bash
git clone <repository-url>
cd checkoutguard
npm install
npx playwright install chromium
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
npm run test:report
```

