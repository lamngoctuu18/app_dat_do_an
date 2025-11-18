import BasePage from './BasePage';

class SplashPage extends BasePage {
  // Selectors
  private get logo() {
    return '//*[@text="🍕"]';
  }

  private get appName() {
    return '//*[@text="FoodieExpress"]';
  }

  private get tagline() {
    return '//*[contains(@text, "Đồ ăn ngon, giao hàng nhanh")]';
  }

  // Actions
  async waitForSplashToDisappear(timeout: number = 5000): Promise<void> {
    await this.waitForElement(this.appName, timeout);
    await this.waitForPageLoad(3500); // Splash displays for 3 seconds
  }

  async verifySplashScreenDisplayed(): Promise<boolean> {
    return (
      (await this.isDisplayed(this.logo)) &&
      (await this.isDisplayed(this.appName)) &&
      (await this.isDisplayed(this.tagline))
    );
  }

  async getAppName(): Promise<string> {
    return await this.getText(this.appName);
  }
}

export default new SplashPage();