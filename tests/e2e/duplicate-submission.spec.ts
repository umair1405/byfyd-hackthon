import { test, expect } from "@playwright/test";

test.describe("Duplicate Submission Protection", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("produces exactly one confirmation for rapid double-click", async ({
    page,
  }) => {
    // Add a product and enter a valid name
    await page.getByTestId("add-wireless-headphones").click();
    await page.getByLabel("Full Name").fill("John Smith");

    const placeOrderBtn = page.getByTestId("place-order-btn");

    // Rapidly double-click — the second click must not create a second order
    await placeOrderBtn.dblclick();

    // Verify exactly one confirmation appears
    await expect(page.getByTestId("order-confirmation")).toHaveCount(1);
    await expect(page.getByTestId("order-confirmation")).toBeVisible();

    // Verify exactly one order reference is shown
    await expect(page.getByTestId("order-ref")).toHaveCount(1);

    // Verify the order reference follows expected format
    const refText = await page.getByTestId("order-ref").textContent();
    expect(refText).toMatch(/^CG-\d{8}-[0-9A-F]{8}$/);

    await page.screenshot({
      path: "artifacts/screenshots/duplicate-submission.png",
      fullPage: true,
    });
  });

  test("disables Place Order button after submission to prevent re-clicks", async ({
    page,
  }) => {
    await page.getByTestId("add-mechanical-keyboard").click();
    await page.getByLabel("Full Name").fill("John Smith");

    // Click once
    await page.getByTestId("place-order-btn").click();

    // After confirmation, the place-order-btn should no longer be accessible
    // (page switches to confirmation view)
    await expect(page.getByTestId("order-confirmation")).toBeVisible();
    await expect(page.getByTestId("place-order-btn")).not.toBeVisible();
  });
});
