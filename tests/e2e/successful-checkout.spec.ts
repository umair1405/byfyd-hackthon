import { test, expect } from "@playwright/test";

test.describe("Successful Checkout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("completes a full checkout and shows one order confirmation", async ({
    page,
  }) => {
    // Add Wireless Headphones to cart
    await page.getByTestId("add-wireless-headphones").click();

    // Enter a valid customer name
    await page.getByLabel("Full Name").fill("Jane Doe");

    // Click Place Order
    await page.getByTestId("place-order-btn").click();

    // Verify success confirmation is visible
    await expect(page.getByTestId("order-confirmation")).toBeVisible();

    // Verify the customer name is displayed
    await expect(
      page.getByTestId("confirmation-customer-name")
    ).toContainText("Jane Doe");

    // Verify an order reference is displayed
    const orderRef = page.getByTestId("order-ref");
    await expect(orderRef).toBeVisible();
    const refText = await orderRef.textContent();
    expect(refText).toMatch(/^CG-\d{8}-[0-9A-F]{8}$/);

    // Verify exactly one confirmation exists
    await expect(page.getByTestId("order-confirmation")).toHaveCount(1);

    await page.screenshot({
      path: "artifacts/screenshots/successful-checkout.png",
      fullPage: true,
    });
  });

  test("supports accessible form labels and keyboard submission", async ({
    page,
  }) => {
    await page.getByTestId("add-wireless-headphones").click();

    const nameInput = page.getByRole("textbox", { name: /Full Name/i });
    await expect(nameInput).toBeVisible();
    await nameInput.focus();
    await nameInput.fill("Aarav Sharma");
    await nameInput.press("Enter");

    await expect(page.getByTestId("order-confirmation")).toBeVisible();
    await expect(
      page.getByTestId("confirmation-customer-name")
    ).toContainText("Aarav Sharma");
  });
});
