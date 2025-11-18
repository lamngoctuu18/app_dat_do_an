import BasePage from './BasePage';

class CartPage extends BasePage {
  // Selectors
  private get cartTitle() {
    return '//*[contains(@text, "Giỏ hàng")]';
  }

  private get homeButton() {
    return '//android.view.ViewGroup[@content-desc="home-button"]';
  }

  private get emptyCartIcon() {
    return '//android.view.ViewGroup[@content-desc="empty-cart"]';
  }

  private get emptyCartMessage() {
    return '//*[@text="Giỏ hàng trống"]';
  }

  private get exploreButton() {
    return '//*[@text="Khám phá món ăn"]';
  }

  // Cart item selectors
  private cartItem(itemName: string) {
    return `//*[contains(@text, "${itemName}")]`;
  }

  private get allCartItems() {
    return '//android.view.ViewGroup[@content-desc="cart-item"]';
  }

  private deleteButton(itemName: string) {
    return `${this.cartItem(itemName)}/following-sibling::*[@content-desc="delete-button"]`;
  }

  private increaseButton(itemName: string) {
    return `${this.cartItem(itemName)}/following-sibling::*[@content-desc="increase-button"]`;
  }

  private decreaseButton(itemName: string) {
    return `${this.cartItem(itemName)}/following-sibling::*[@content-desc="decrease-button"]`;
  }

  // Order summary selectors
  private get subtotal() {
    return '//*[contains(@text, "Tạm tính")]/following-sibling::*';
  }

  private get tax() {
    return '//*[contains(@text, "Thuế")]/following-sibling::*';
  }

  private get deliveryFee() {
    return '//*[contains(@text, "Phí giao hàng")]/following-sibling::*';
  }

  private get discount() {
    return '//*[contains(@text, "Giảm giá")]/following-sibling::*';
  }

  private get total() {
    return '//*[contains(@text, "Tổng cộng")]/following-sibling::*';
  }

  private get checkoutButton() {
    return '//*[@text="Thanh toán"]';
  }

  // Actions
  async waitForCartPage(): Promise<void> {
    await this.waitForElement(this.cartTitle, 10000);
  }

  async verifyCartPageDisplayed(): Promise<boolean> {
    return await this.isDisplayed(this.cartTitle);
  }

  async isCartEmpty(): Promise<boolean> {
    return await this.isDisplayed(this.emptyCartMessage);
  }

  async clickHomeButton(): Promise<void> {
    await this.click(this.homeButton);
  }

  async clickExploreButton(): Promise<void> {
    await this.click(this.exploreButton);
  }

  async isItemInCart(itemName: string): Promise<boolean> {
    return await this.isDisplayed(this.cartItem(itemName));
  }

  async deleteItem(itemName: string): Promise<void> {
    await this.click(this.deleteButton(itemName));
    await this.waitForPageLoad(500);
    // Confirm deletion
    await this.clickByText('Xóa');
  }

  async increaseItemQuantity(itemName: string): Promise<void> {
    await this.click(this.increaseButton(itemName));
  }

  async decreaseItemQuantity(itemName: string): Promise<void> {
    await this.click(this.decreaseButton(itemName));
  }

  async getCartItemCount(): Promise<number> {
    const items = await this.findElements(this.allCartItems);
    return items.length;
  }

  async getSubtotal(): Promise<string> {
    return await this.getText(this.subtotal);
  }

  async getTax(): Promise<string> {
    return await this.getText(this.tax);
  }

  async getDeliveryFee(): Promise<string> {
    return await this.getText(this.deliveryFee);
  }

  async getTotal(): Promise<string> {
    return await this.getText(this.total);
  }

  async clickCheckoutButton(): Promise<void> {
    await this.scrollToElement(this.checkoutButton);
    await this.click(this.checkoutButton);
  }

  async clearCart(): Promise<void> {
    const itemCount = await this.getCartItemCount();
    
    for (let i = 0; i < itemCount; i++) {
      const items = await this.findElements(this.allCartItems);
      if (items.length > 0) {
        const deleteButtons = await this.findElements('//android.view.ViewGroup[@content-desc="delete-button"]');
        if (deleteButtons.length > 0) {
          await deleteButtons[0].click();
          await this.waitForPageLoad(500);
          await this.clickByText('Xóa');
          await this.waitForPageLoad(500);
        }
      }
    }
  }
}

export default new CartPage();