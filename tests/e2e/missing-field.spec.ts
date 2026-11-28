import { test, expect } from "@playwright/test";

test.describe("Missing Required Field Validation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("blocks checkout and shows validation message when name is missing", async ({
    page,
  }) => {
    // Add a product
    await page.getByTestId("add-wireless-headphones").click();

    // Leave the name field blank and click Place Order
    await page.getByTestId("place-order-btn").click();

    // Verify the validation message appears
    const validationMsg = page.getByText(
      "Please enter your full name to continue."
    );
    await expect(validationMsg).toBeVisible();

    // Verify input is marked invalid for accessibility
    await expect(page.getByLabel("Full Name")).toHaveAttribute(
      "aria-invalid",
      "true"
    );

    // Verify no confirmation is displayed
    await expect(page.getByTestId("order-confirmation")).not.toBeVisible();

    // Verify cart contents remain unchanged
    await expect(
      page.getByTestId("cart-item-wireless-headphones")
    ).toBeVisible();
    await expect(page.getByTestId("order-total")).toContainText("1,499");

    await page.screenshot({
      path: "artifacts/screenshots/missing-field-validation.png",
      fullPage: true,
    });
  });

  test("blocks checkout when name is whitespace-only", async ({ page }) => {
    await page.getByTestId("add-wireless-headphones").click();
    await page.getByLabel("Full Name").fill("   ");
    await page.getByTestId("place-order-btn").click();

    await expect(
      page.getByText("Please enter your full name to continue.")
    ).toBeVisible();
    await expect(page.getByTestId("order-confirmation")).not.toBeVisible();
    await expect(
      page.getByTestId("cart-item-wireless-headphones")
    ).toBeVisible();
  });
});
