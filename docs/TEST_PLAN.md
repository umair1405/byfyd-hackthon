# CheckoutGuard — Test Plan

## Risk Priority Matrix

| Priority | Risk Area | Test Approach |
|---|---|---|
| **Critical** | Incorrect order total | Unit + E2E with exact value assertions |
| **Critical** | Duplicate order submission | E2E rapid double-click + useRef guard |
| **Critical** | Checkout without customer info | E2E validation + unit validation tests |
| **Critical** | Checkout with empty cart | E2E disabled button + unit validation |
| **High** | Quantity update errors | Unit arithmetic + E2E quantity flow |
| **High** | Product removal errors | E2E removal + cart state check |
| **High** | Incorrect line totals | Unit + E2E exact total assertions |
| **High** | Cart state lost after validation | E2E: verify cart intact after name error |
| **Medium** | Accessibility issues | E2E: form field labels, ARIA attributes |
| **Medium** | Responsive layout | Manual browser testing |
| **Medium** | Incorrect currency formatting | Unit formatCurrency tests |

---

## Test Cases

### Unit Tests (Vitest)

---

#### UT-001
- **Objective**: Calculate line total for single item at qty 1
- **Preconditions**: PRODUCTS data loaded
- **Steps**: Call `calculateLineTotal({ product: headphones, quantity: 1 })`
- **Expected**: `149900` (₹1,499 in paise)

---

#### UT-002
- **Objective**: Calculate line total for Wireless Headphones × 2 = ₹2,998
- **Preconditions**: PRODUCTS data loaded
- **Steps**: Call `calculateLineTotal({ product: headphones, quantity: 2 })`
- **Expected**: `299800` paise

---

#### UT-003
- **Objective**: Calculate line total for Mechanical Keyboard × 3 = ₹7,497
- **Preconditions**: PRODUCTS data loaded
- **Steps**: Call `calculateLineTotal({ product: keyboard, quantity: 3 })`
- **Expected**: `749700` paise

---

#### UT-004
- **Objective**: Calculate order total for empty cart
- **Preconditions**: None
- **Steps**: Call `calculateOrderTotal([])`
- **Expected**: `0`

---

#### UT-005
- **Objective**: Calculate order total — headphones×2 + keyboard×3 = ₹10,495
- **Preconditions**: PRODUCTS data loaded
- **Steps**: Call `calculateOrderTotal([headphones×2, keyboard×3])`
- **Expected**: `1049500` paise

---

#### UT-006
- **Objective**: Calculate order total — headphones×4 + keyboard×3 = ₹13,493
- **Preconditions**: PRODUCTS data loaded
- **Steps**: Call `calculateOrderTotal([headphones×4, keyboard×3])`
- **Expected**: `1349300` paise

---

#### UT-007
- **Objective**: Adding existing product increments quantity
- **Preconditions**: Cart with headphones qty 2
- **Steps**: Call `addItem(cart, headphones)`
- **Expected**: Single item with qty 3

---

#### UT-008
- **Objective**: Adding new product appends to cart
- **Preconditions**: Cart with headphones
- **Steps**: Call `addItem(cart, keyboard)`
- **Expected**: Two items; keyboard qty 1

---

#### UT-009
- **Objective**: Removing a product leaves correct remaining items
- **Preconditions**: Cart with headphones and keyboard
- **Steps**: Call `removeItem(cart, "wireless-headphones")`
- **Expected**: One item — keyboard only

---

#### UT-010
- **Objective**: Quantity decrement does not go below 1
- **Preconditions**: Cart with headphones qty 1
- **Steps**: Call `decrementQuantity(cart, "wireless-headphones")` twice
- **Expected**: Quantity remains 1

---

#### UT-011
- **Objective**: setItemQuantity clamps decimals to integer
- **Preconditions**: Cart with headphones
- **Steps**: Call `setItemQuantity(cart, id, 2.9)`
- **Expected**: Quantity 2

---

#### UT-012
- **Objective**: setItemQuantity clamps negative values to 1
- **Preconditions**: Cart with headphones qty 3
- **Steps**: Call `setItemQuantity(cart, id, -1)`
- **Expected**: Quantity 1

---

#### UT-013
- **Objective**: validateCustomerName returns error for empty string
- **Steps**: Call `validateCustomerName("")`
- **Expected**: Defined error string containing "name"

---

#### UT-014
- **Objective**: validateCustomerName returns error for whitespace-only
- **Steps**: Call `validateCustomerName("   ")`
- **Expected**: Defined error string

---

#### UT-015
- **Objective**: validateCustomerName returns undefined for valid name
- **Steps**: Call `validateCustomerName("Jane Doe")`
- **Expected**: `undefined`

---

#### UT-016
- **Objective**: validateCart returns error for empty cart
- **Steps**: Call `validateCart([])`
- **Expected**: Defined error string containing "empty"

---

#### UT-017
- **Objective**: validateCheckout returns both errors when both inputs invalid
- **Steps**: Call `validateCheckout("", [])`
- **Expected**: `{ customerName: string, cart: string }`

---

#### UT-018
- **Objective**: formatCurrency formats 149900 paise as ₹1,499
- **Steps**: Call `formatCurrency(149900)`
- **Expected**: Result contains "₹" and "1,499"

---

#### UT-019
- **Objective**: formatCurrency formats 1049500 paise as ₹10,495
- **Steps**: Call `formatCurrency(1049500)`
- **Expected**: Result contains "10,495"

---

#### UT-020
- **Objective**: formatCurrency throws for non-integer input
- **Steps**: Call `formatCurrency(1499.5)`
- **Expected**: Throws Error

---

### E2E Tests (Playwright)

---

#### E2E-001 — Successful Checkout (Mandatory)
- **Objective**: Full happy-path checkout flow
- **Preconditions**: Clean application state; dev server running
- **Steps**:
  1. Navigate to `/`
  2. Click Add to Cart for Wireless Headphones
  3. Fill Full Name field with "Jane Doe"
  4. Click Place Order
  5. Assert `order-confirmation` visible
  6. Assert `confirmation-customer-name` contains "Jane Doe"
  7. Assert `order-ref` matches `CG-YYYYMMDD-XXXXXXXX` pattern
  8. Assert exactly 1 `order-confirmation` element
- **Expected**: One confirmation visible with correct name and ref

---

#### E2E-002 — Missing Required Field (Mandatory)
- **Objective**: Validate that blank name blocks checkout
- **Preconditions**: Clean state; product in cart
- **Steps**:
  1. Navigate to `/`
  2. Add Wireless Headphones
  3. Leave name blank; click Place Order
  4. Assert validation message visible
  5. Assert no `order-confirmation`
  6. Assert cart item still present
- **Expected**: Validation error shown; cart preserved; no confirmation

---

#### E2E-003 — Quantity Change and Exact Total (Mandatory)
- **Objective**: Exact line totals and order total through quantity changes
- **Preconditions**: Clean state
- **Steps**:
  1. Navigate to `/`
  2. Add Wireless Headphones; increment to qty 2
  3. Add Mechanical Keyboard; increment to qty 3
  4. Assert headphones line total contains "2,998"
  5. Assert keyboard line total contains "7,497"
  6. Assert order total contains "10,495"
  7. Increment headphones twice more (qty 4)
  8. Assert order total contains "13,493"
- **Expected**: All exact values correct at every step

---

#### E2E-004 — Empty Cart Checkout Blocked
- **Objective**: Checkout button disabled with empty cart
- **Preconditions**: Clean state; no products added
- **Steps**:
  1. Navigate to `/`
  2. Fill name; assert Place Order button disabled
  3. Assert `empty-cart-message` visible
- **Expected**: Button disabled; empty state shown; no confirmation

---

#### E2E-005 — Product Removal Updates Cart
- **Objective**: Removing a product correctly updates cart and total
- **Preconditions**: Product in cart
- **Steps**:
  1. Add Wireless Headphones
  2. Click Remove
  3. Assert cart is empty (empty-cart-message visible)
  4. Assert Place Order button disabled
- **Expected**: Cart empty; button disabled

---

#### E2E-006 — Rapid Double-Click Prevention
- **Objective**: Only one confirmation produced on rapid double-click
- **Preconditions**: Product and name filled
- **Steps**:
  1. Add product; fill name
  2. Click Place Order twice rapidly (Promise.all)
  3. Assert exactly 1 `order-confirmation`
  4. Assert exactly 1 `order-ref`
- **Expected**: Single confirmation; single unique order reference

---

#### E2E-007 — Whitespace Name Validation
- **Objective**: Whitespace-only name is rejected
- **Preconditions**: Product in cart
- **Steps**:
  1. Add product; type "   " in name field; click Place Order
  2. Assert validation message visible
- **Expected**: Error shown; no confirmation

---

#### E2E-008 — Accessibility: Form Labels
- **Objective**: Essential form fields have accessible names
- **Preconditions**: None
- **Steps**: Assert `getByLabel("Full Name")` locates the input field
- **Expected**: Input found by accessible label

---

### Manual Test Scenarios

---

#### MT-001 — Empty Cart Manual Verification
- **Objective**: Browser-observed empty cart checkout block
- **Environment**: Local Chrome browser; `npm run dev`
- **Steps**: Open app; click Place Order without adding products

---

#### MT-002 — Rapid Double-Click Manual Verification
- **Objective**: Browser-observed duplicate protection
- **Environment**: Local Chrome browser
- **Steps**: Add product; fill name; rapidly double-click Place Order

