# CheckoutGuard — Test Results

**Execution Date**: 2026-11-28  
**Environment**: Windows, Node.js v22.16.0, npm 10.9.2, Next.js 15.1.0, Chromium (Playwright v1.49.1)

---

## Summary

| Check | Command | Result | Details |
|---|---|---|---|
| ESLint | `npm run lint` | ✅ Passed | No ESLint warnings or errors |
| TypeScript | `npm run typecheck` | ✅ Passed | `tsc --noEmit` exited with code 0 |
| Unit Tests (Vitest) | `npm run test:unit` | ✅ Passed | 3 test files, 48 tests passed |
| Production Build | `npm run build` | ✅ Passed | Static prerendered `/` route (5.67 kB) |
| E2E Tests (Playwright) | `npm run test:e2e` | ✅ Passed | 10 tests passed in 15.0s (Chromium) |

---

## Unit Test Results (`npm run test:unit`)

| Test File | Tests | Status | Duration |
|---|---|---|---|
| `tests/unit/validation.test.ts` | 15 | ✅ Passed | 9 ms |
| `tests/unit/calculations.test.ts` | 25 | ✅ Passed | 11 ms |
| `tests/unit/cart.test.ts` | 8 | ✅ Passed | 31 ms |
| **Total** | **48** | **✅ All Passed** | **4.90s** |

---

## Playwright E2E Test Results (`npm run test:e2e`)

| Test | File | Status | Duration | Evidence |
|---|---|---|---|---|
| Produces exactly one confirmation for rapid double-click | `tests/e2e/duplicate-submission.spec.ts` | ✅ Passed | 1.1s | `artifacts/screenshots/duplicate-submission.png` |
| Disables Place Order button after submission to prevent re-clicks | `tests/e2e/duplicate-submission.spec.ts` | ✅ Passed | 799ms | `artifacts/reports/playwright/index.html` |
| Blocks checkout with empty cart and shows empty cart message | `tests/e2e/empty-cart.spec.ts` | ✅ Passed | 674ms | `artifacts/screenshots/empty-cart.png` |
| Updates cart and order total when removing products | `tests/e2e/empty-cart.spec.ts` | ✅ Passed | 848ms | `artifacts/reports/playwright/index.html` |
| Blocks checkout and shows validation message when name is missing | `tests/e2e/missing-field.spec.ts` | ✅ Passed | 867ms | `artifacts/screenshots/missing-field-validation.png` |
| Blocks checkout when name is whitespace-only | `tests/e2e/missing-field.spec.ts` | ✅ Passed | 726ms | `artifacts/reports/playwright/index.html` |
| Calculates exact line totals and order total as quantities change | `tests/e2e/quantity-calculation.spec.ts` | ✅ Passed | 1.2s | `artifacts/screenshots/quantity-calculation.png` |
| Enforces minimum quantity boundary of 1 | `tests/e2e/quantity-calculation.spec.ts` | ✅ Passed | 649ms | `artifacts/reports/playwright/index.html` |
| Completes a full checkout and shows one order confirmation | `tests/e2e/successful-checkout.spec.ts` | ✅ Passed | 976ms | `artifacts/screenshots/successful-checkout.png` |
| Supports accessible form labels and keyboard submission | `tests/e2e/successful-checkout.spec.ts` | ✅ Passed | 760ms | `artifacts/reports/playwright/index.html` |

**Total**: 10 passed, 0 failed (15.0s).

---

## Manual Testing Observations

### MT-001: Empty Cart Checkout
- **Actual Result**: When the cart is empty, `EmptyCart` displays *"Your cart is empty"* and the **Place Order** button has `disabled` and `aria-disabled="true"`. Clicking has no effect; no order reference or confirmation is generated.
- **Status**: ✅ Passed (No defect)
- **Evidence**: `artifacts/screenshots/empty-cart.png`

### MT-002: Rapid Double-Click Duplicate Submission
- **Actual Result**: With Wireless Headphones in the cart and customer name entered, triggering a rapid double-click on **Place Order** produces exactly one `OrderConfirmation` view with one unique `CG-YYYYMMDD-XXXXXXXX` order reference. The `useRef` synchronous guard (`isProcessingRef`) prevents a second order from being created before React re-renders.
- **Status**: ✅ Passed (No defect)
- **Evidence**: `artifacts/screenshots/duplicate-submission.png`

---

## HTML Report

Generated at `artifacts/reports/playwright/index.html`. View locally with:

```bash
npm run test:report
```

