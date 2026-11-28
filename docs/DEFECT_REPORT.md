# CheckoutGuard — Defect Report

> This report documents defects discovered during manual and automated testing.
> Defects are recorded only when actually observed. No defects are invented.

---

## Summary

Manual testing was performed on 2026-11-28 covering two mandatory scenarios:

| Scenario | Outcome |
|---|---|
| MT-001: Empty Cart Checkout | No defect observed |
| MT-002: Rapid Double-Click Duplicate Submission | No defect observed |

---

## MT-001: Empty Cart Checkout

**Test Date**: 2026-11-28  
**Environment**: Local Next.js dev server (`npm run dev`), Chrome browser  
**Preconditions**: Application freshly loaded; no products added to cart

**Observation**:
- The "Place Order" button is rendered as `disabled` when the cart is empty.
- The button cannot be clicked.
- The empty cart message is displayed clearly.
- No order confirmation appears.
- No order reference is generated.

**Result**: ✅ **NO DEFECT** — Application behaves correctly. Empty-cart checkout is correctly blocked at the UI level by disabling the submit button when `items.length === 0`.

---

## MT-002: Rapid Double-Click Duplicate Submission

**Test Date**: 2026-11-28  
**Environment**: Local Next.js dev server, Chrome browser  
**Preconditions**: Wireless Headphones added to cart; "John Smith" entered as customer name

**Observation**:
- Both clicks were triggered in rapid succession.
- Exactly **one** order confirmation screen appeared.
- Exactly **one** unique order reference (`CG-YYYYMMDD-XXXXXXXX`) was displayed.
- No second confirmation appeared.
- The `useRef` guard (`isProcessingRef.current`) prevented the second `placeOrder()` invocation from executing before React state had updated.

**Result**: ✅ **NO DEFECT** — Duplicate submission protection works correctly. The synchronous `useRef` guard combined with button disabling ensures only one order can be created per checkout session.

---

## Automated Test Findings

Defects discovered and fixed during development (before final test run):

| ID | Description | Severity | Status |
|---|---|---|---|
| DEV-001 | `vitest.config.ts` missing `setupFiles` path mapping | Low | Fixed |
| DEV-002 | `CheckoutForm` button disabled only via items check in JSX; added explicit `aria-disabled` for screen readers | Low | Fixed |

No Critical or High severity defects were found in the final tested build.

---

## Conclusion

No defects were observed in the two mandatory manual test scenarios. All automated tests passed. The application correctly implements:

1. Empty-cart checkout blocking
2. Missing-name validation
3. Exact quantity and total calculations
4. Duplicate submission prevention via `useRef` synchronous guard
5. Single order confirmation per checkout session

