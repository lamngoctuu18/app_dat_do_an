import BasePage from './BasePage';

class FoodDetailPage extends BasePage {
  // Selectors
  private get backButton() {
    return '//android.view.ViewGroup[@content-desc="back-button"]';
  }

  private get favoriteButton() {
    return '//android.view.ViewGroup[@content-desc="favorite-button"]';
  }

  private get foodName() {
    return '//android.widget.TextView[@content-desc="food-name"]';
  }

  private get foodDescription() {
    return '//android.widget.TextView[@content-desc="food-description"]';
  }

  private get foodPrice() {
    return '//android.widget.TextView[@content-desc="food-price"]';
  }

  // Size selectors
  private sizeOption(sizeName: string) {
    return `//*[contains(@text, "${sizeName}")]`;
  }

  // Topping selectors
  private toppingOption(toppingName: string) {
    return `//*[contains(@text, "${toppingName}")]`;
  }

  // Quantity selectors
  private get decreaseQuantityButton() {
    return '//android.view.ViewGroup[@content-desc="decrease-quantity"]';
  }

  private get increaseQuantityButton() {
    return '//android.view.ViewGroup[@content-desc="increase-quantity"]';
  }

  private get quantityText() {
    return '//android.widget.TextView[@content-desc="quantity"]';
  }

  // Add to cart
  private get addToCartButton() {
    return '//*[@text="Thêm vào giỏ hàng"]';
  }

  private get totalPrice() {
    return '//android.widget.TextView[@content-desc="total-price"]';
  }

  // Actions
  async waitForFoodDetailPage(): Promise<void> {
    await this.waitForElement(this.addToCartButton, 10000);
  }

  async verifyFoodDetailPageDisplayed(): Promise<boolean> {
    return await this.isDisplayed(this.addToCartButton);
  }

  async clickBackButton(): Promise<void> {
    await this.click(this.backButton);
  }

  async clickFavoriteButton(): Promise<void> {
    await this.click(this.favoriteButton);
  }

  async selectSize(sizeName: string): Promise<void> {
    await this.scrollToElement(this.sizeOption(sizeName));
    await this.click(this.sizeOption(sizeName));
  }

  async selectTopping(toppingName: string): Promise<void> {
    await this.scrollToElement(this.toppingOption(toppingName));
    await this.click(this.toppingOption(toppingName));
  }

  // Alias method for compatibility
  async clickTopping(toppingName: string): Promise<void> {
    await this.selectTopping(toppingName);
  }

  async increaseQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.click(this.increaseQuantityButton);
    }
  }

  async decreaseQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.click(this.decreaseQuantityButton);
    }
  }

  async getQuantity(): Promise<string> {
    return await this.getText(this.quantityText);
  }

  async getTotalPrice(): Promise<string> {
    return await this.getText(this.totalPrice);
  }

  async clickAddToCart(): Promise<void> {
    await this.click(this.addToCartButton);
  }

  async addToCartWithCustomization(
    size?: string,
    toppings?: string[],
    quantity?: number
  ): Promise<void> {
    await this.waitForFoodDetailPage();

    if (size) {
      await this.selectSize(size);
    }

    if (toppings && toppings.length > 0) {
      for (const topping of toppings) {
        await this.selectTopping(topping);
      }
    }

    if (quantity && quantity > 1) {
      await this.increaseQuantity(quantity - 1);
    }

    await this.clickAddToCart();
  }

  async getFoodName(): Promise<string> {
    return await this.getText(this.foodName);
  }

  async handleAddToCartAlert(action: 'continue' | 'viewCart'): Promise<void> {
    await this.waitForPageLoad(1000);
    
    if (action === 'continue') {
      await this.clickByText('Tiếp tục mua');
    } else {
      await this.clickByText('Xem giỏ hàng');
    }
  }
}

export default new FoodDetailPage();