import { test, expect } from "@playwright/test";

test.describe("Empty Cart Checkout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("blocks checkout with empty cart and shows empty cart message", async ({
    page,
  }) => {
    // Fill in a valid name but leave cart empty
    await page.getByLabel("Full Name").fill("Jane Doe");

    // The Place Order button is disabled when items.length === 0
    const placeOrderBtn = page.getByTestId("place-order-btn");
    await expect(placeOrderBtn).toBeDisabled();

    // Verify no confirmation is displayed
    await expect(page.getByTestId("order-confirmation")).not.toBeVisible();

    // Verify empty cart message is visible
    await expect(page.getByTestId("empty-cart-message")).toBeVisible();

    await page.screenshot({
      path: "artifacts/screenshots/empty-cart.png",
      fullPage: true,
    });
  });

  test("updates cart and order total when removing products", async ({
    page,
  }) => {
    // Add both products
    await page.getByTestId("add-wireless-headphones").click();
    await page.getByTestId("add-mechanical-keyboard").click();
    await expect(page.getByTestId("order-total")).toContainText("3,998");

    // Remove headphones
    await page.getByTestId("remove-wireless-headphones").click();
    await expect(
      page.getByTestId("cart-item-wireless-headphones")
    ).not.toBeVisible();
    await expect(page.getByTestId("order-total")).toContainText("2,499");

    // Remove keyboard
    await page.getByTestId("remove-mechanical-keyboard").click();

    // Now cart is empty, button should be disabled
    const placeOrderBtn = page.getByTestId("place-order-btn");
    await expect(placeOrderBtn).toBeDisabled();
    await expect(page.getByTestId("empty-cart-message")).toBeVisible();
  });
});
