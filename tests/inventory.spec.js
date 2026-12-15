const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

const DEMO_USERNAME = process.env.DEMO_USERNAME || 'standard_user';
const DEMO_PASSWORD = process.env.DEMO_PASSWORD || 'secret_sauce';

test.describe('Inventory', () => {
  test('adding an item updates the cart badge', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(DEMO_USERNAME, DEMO_PASSWORD);

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.title).toHaveText('Products');
    expect(await inventoryPage.cartCount()).toBe(0);

    await inventoryPage.addItemToCart('sauce-labs-backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
    expect(await inventoryPage.cartCount()).toBe(1);
  });
});
