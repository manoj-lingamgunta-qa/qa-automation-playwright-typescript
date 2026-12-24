import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test.describe("SauceDemo login", () => {
  test("valid user can sign in and view inventory", async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator(".title")).toHaveText("Products");
    await expect(page.locator(".inventory_item")).toHaveCount(6);
  });

  test("locked-out user sees a meaningful error", async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login("locked_out_user", "secret_sauce");

    await expect(login.errorMessage).toContainText("locked out");
  });

  test("empty credentials are rejected", async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login("", "");

    await expect(login.errorMessage).toBeVisible();
    await expect(login.errorMessage).toContainText("Username is required");
  });
});