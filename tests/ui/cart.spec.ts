
import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { CartPage } from "../../pages/CartPage";

test("user can add a product to the cart", async ({ page }) => {
  const login = new LoginPage(page);
  const cart = new CartPage(page);

  await login.open();
  await login.login("standard_user", "secret_sauce");

  await cart.addProduct("sauce-labs-backpack");

  await expect(cart.cartBadge).toHaveText("1");

  await cart.openCart();

  await expect(cart.cartItems).toHaveCount(1);
  await expect(cart.productNames).toHaveText("Sauce Labs Backpack");
});
