const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

// SauceDemo publishes these demo credentials on its login page.
const DEMO_USERNAME = process.env.DEMO_USERNAME || 'standard_user';
const DEMO_PASSWORD = process.env.DEMO_PASSWORD || 'secret_sauce';

test.describe('Login', () => {
  test('valid login reaches the inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(DEMO_USERNAME, DEMO_PASSWORD);

    await expect(page).toHaveURL(/.*\/inventory\.html/);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  });

  test('invalid login shows an error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('invalid_user', 'invalid_password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });
});
