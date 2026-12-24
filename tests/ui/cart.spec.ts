import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test("user can add a product to the cart", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("standard_user", "secret_sauce");

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  await page.locator(".shopping_cart_link").click();
  await expect(page.locator(".cart_item")).toHaveCount(1);
  await expect(page.locator(".inventory_item_name")).toHaveText("Sauce Labs Backpack");
});