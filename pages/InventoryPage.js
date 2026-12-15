// Page Object for the SauceDemo inventory page.
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator("[data-test='title']");
    this.cartBadge = page.locator("[data-test='shopping-cart-badge']");
    this.inventoryItems = page.locator("[data-test='inventory-item']");
  }

  async addItemToCart(itemSlug) {
    // Example slug: 'sauce-labs-backpack'
    await this.page.locator(`[data-test='add-to-cart-${itemSlug}']`).click();
  }

  async cartCount() {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }
    return Number(await this.cartBadge.innerText());
  }
}

module.exports = { InventoryPage };
