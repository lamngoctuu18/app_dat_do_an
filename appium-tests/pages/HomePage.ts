import BasePage from './BasePage';

class HomePage extends BasePage {
  // Selectors
  private get menuButton() {
    return '//android.view.ViewGroup[@content-desc="menu-button"]';
  }

  private get cartButton() {
    return '//android.view.ViewGroup[@content-desc="cart-button"]';
  }

  private get cartBadge() {
    return '//android.view.ViewGroup[@content-desc="cart-badge"]';
  }

  private get searchInput() {
    return '//android.widget.EditText[contains(@text, "Tìm kiếm")]';
  }

  private get appTitle() {
    return '//*[@text="FoodieExpress"]';
  }

  private get userGreeting() {
    return '//*[contains(@text, "Xin chào")]';
  }

  // Category selectors
  private categoryButton(categoryName: string) {
    return `//*[@text="${categoryName}"]`;
  }

  private get allCategoryButton() {
    return '//*[@text="Tất cả"]';
  }

  // Food item selectors
  private foodItemCard(foodName: string) {
    return `//*[contains(@text, "${foodName}")]`;
  }

  private get firstFoodItem() {
    return '(//android.view.ViewGroup[contains(@content-desc, "food-item")])[1]';
  }

  private get addToCartButtons() {
    return '//android.view.ViewGroup[@content-desc="add-button"]';
  }

  // Banner selectors
  private get promoBanner() {
    return '//android.view.ViewGroup[@content-desc="promo-banner"]';
  }

  // Actions
  async waitForHomePage(): Promise<void> {
    await this.waitForElement(this.appTitle, 15000);
  }

  async verifyHomePageDisplayed(): Promise<boolean> {
    return (
      (await this.isDisplayed(this.appTitle)) &&
      (await this.isDisplayed(this.searchInput))
    );
  }

  async clickMenuButton(): Promise<void> {
    await this.click(this.menuButton);
  }

  async clickCartButton(): Promise<void> {
    await this.click(this.cartButton);
  }

  async searchFood(foodName: string): Promise<void> {
    await this.clearAndSendKeys(this.searchInput, foodName);
    await this.hideKeyboard();
  }

  async selectCategory(categoryName: string): Promise<void> {
    await this.click(this.categoryButton(categoryName));
  }

  async selectAllCategory(): Promise<void> {
    await this.click(this.allCategoryButton);
  }

  async clickFoodItem(foodName: string): Promise<void> {
    await this.click(this.foodItemCard(foodName));
  }

  async clickFirstFoodItem(): Promise<void> {
    await this.click(this.firstFoodItem);
  }

  async addFirstItemToCart(): Promise<void> {
    const addButtons = await this.findElements(this.addToCartButtons);
    if (addButtons.length > 0) {
      await addButtons[0].click();
    }
  }

  async getCartBadgeCount(): Promise<string> {
    try {
      return await this.getText(this.cartBadge);
    } catch (error) {
      return '0';
    }
  }

  async isFoodItemDisplayed(foodName: string): Promise<boolean> {
    return await this.isDisplayed(this.foodItemCard(foodName));
  }

  async getUserGreeting(): Promise<string> {
    return await this.getText(this.userGreeting);
  }

  async swipeBanner(): Promise<void> {
    await this.swipeLeft();
  }

  async scrollToFoodItem(foodName: string): Promise<void> {
    await this.scrollToElement(this.foodItemCard(foodName));
  }

  // Tab navigation methods
  async clickTab(tabName: string): Promise<void> {
    const tabSelector = `//*[@text="${tabName}"]`;
    await this.click(tabSelector);
  }
}

export default new HomePage();