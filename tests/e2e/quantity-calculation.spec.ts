import { test, expect } from "@playwright/test";

test.describe("Quantity Change and Exact Total Calculation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("calculates exact line totals and order total as quantities change", async ({
    page,
  }) => {
    // Add Wireless Headphones (₹1,499)
    await page.getByTestId("add-wireless-headphones").click();

    // Set quantity to 2: click increment once (starts at 1)
    await page.getByTestId("increment-wireless-headphones").click();

    // Add Mechanical Keyboard (₹2,499)
    await page.getByTestId("add-mechanical-keyboard").click();

    // Set keyboard quantity to 3: click increment twice (starts at 1)
    await page.getByTestId("increment-mechanical-keyboard").click();
    await page.getByTestId("increment-mechanical-keyboard").click();

    // Verify headphones line total: 2 × ₹1,499 = ₹2,998
    const headphonesLineTotal = page.getByTestId(
      "line-total-wireless-headphones"
    );
    await expect(headphonesLineTotal).toContainText("2,998");

    // Verify keyboard line total: 3 × ₹2,499 = ₹7,497
    const keyboardLineTotal = page.getByTestId("line-total-mechanical-keyboard");
    await expect(keyboardLineTotal).toContainText("7,497");

    // Verify order total: ₹10,495
    const orderTotal = page.getByTestId("order-total");
    await expect(orderTotal).toContainText("10,495");

    // Change headphone quantity to 4: click increment twice more
    await page.getByTestId("increment-wireless-headphones").click();
    await page.getByTestId("increment-wireless-headphones").click();

    // Verify updated order total: 4×₹1,499 + 3×₹2,499 = ₹5,996 + ₹7,497 = ₹13,493
    await expect(orderTotal).toContainText("13,493");

    await page.screenshot({
      path: "artifacts/screenshots/quantity-calculation.png",
      fullPage: true,
    });
  });

  test("enforces minimum quantity boundary of 1", async ({ page }) => {
    await page.getByTestId("add-wireless-headphones").click();

    const decrementBtn = page.getByTestId("decrement-wireless-headphones");
    await expect(decrementBtn).toBeDisabled();
    await expect(page.getByTestId("quantity-wireless-headphones")).toHaveText(
      "1"
    );
    await expect(page.getByTestId("order-total")).toContainText("1,499");
  });
});
