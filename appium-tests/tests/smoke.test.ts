import { expect } from 'chai';
import driverManager from '../helpers/driverManager';
import splashPage from '../pages/SplashPage';
import authPage from '../pages/AuthPage';
import homePage from '../pages/HomePage';
import foodDetailPage from '../pages/FoodDetailPage';
import cartPage from '../pages/CartPage';
import profilePage from '../pages/ProfilePage';

describe('Smoke Tests - Critical User Journeys', function () {
  this.timeout(300000);

  before(async function () {
    await driverManager.createDriver();
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      const testName = this.currentTest.title.replace(/\s+/g, '_');
      await driverManager.takeScreenshot(`smoke_failed_${testName}_${Date.now()}`);
    }
  });

  it('Critical Path: Login → Browse → Add to Cart → View Cart → Logout', async function () {
    // Step 1: Wait for Splash Screen
    await splashPage.init();
    const isSplashDisplayed = await splashPage.verifySplashScreenDisplayed();
    expect(isSplashDisplayed).to.be.true;

    await splashPage.waitForSplashToDisappear();

    // Step 2: Login
    await authPage.init();
    const isLoginDisplayed = await authPage.verifyLoginPageDisplayed();
    expect(isLoginDisplayed).to.be.true;

    await authPage.loginWithDefaultCredentials();
    await authPage.waitForPageLoad(3000);

    // Step 3: Browse Foods
    await homePage.init();
    const isHomeDisplayed = await homePage.verifyHomePageDisplayed();
    expect(isHomeDisplayed).to.be.true;

    // Step 4: Search for food
    await homePage.searchFood('burger');
    await homePage.waitForPageLoad(1000);

    // Step 5: Select first food item
    await homePage.clickFirstFoodItem();
    await homePage.waitForPageLoad(2000);

    // Step 6: Customize and Add to Cart
    await foodDetailPage.init();
    const isFoodDetailDisplayed = await foodDetailPage.verifyFoodDetailPageDisplayed();
    expect(isFoodDetailDisplayed).to.be.true;

    await foodDetailPage.selectSize('Large');
    await foodDetailPage.clickTopping('Phô mai');
    await foodDetailPage.increaseQuantity();
    
    const totalPrice = await foodDetailPage.getTotalPrice();
    expect(totalPrice).to.not.be.empty;

    await foodDetailPage.clickAddToCart();
    await foodDetailPage.waitForPageLoad(2000);

    // Step 7: Navigate to Cart
    await homePage.clickTab('Giỏ hàng');
    await homePage.waitForPageLoad(2000);

    // Step 8: Verify Cart
    await cartPage.init();
    const isCartDisplayed = await cartPage.verifyCartPageDisplayed();
    expect(isCartDisplayed).to.be.true;

    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).to.be.greaterThan(0);

    const subtotal = await cartPage.getSubtotal();
    expect(subtotal).to.be.greaterThan(0);

    // Step 9: Navigate to Profile
    await homePage.clickTab('Hồ sơ');
    await homePage.waitForPageLoad(2000);

    // Step 10: Logout
    await profilePage.init();
    const isProfileDisplayed = await profilePage.verifyProfilePageDisplayed();
    expect(isProfileDisplayed).to.be.true;

    await profilePage.clickLogout();
    await profilePage.waitForPageLoad(3000);

    // Verify back to login screen
    const isBackToLogin = await authPage.verifyLoginPageDisplayed();
    expect(isBackToLogin).to.be.true;
  });

  it('Quick Smoke: App Launch and Navigation', async function () {
    await driverManager.resetApp();

    // Wait for splash
    await splashPage.init();
    await splashPage.waitForSplashToDisappear();

    // Login
    await authPage.init();
    await authPage.loginWithDefaultCredentials();
    await authPage.waitForPageLoad(3000);

    // Navigate through all tabs
    await homePage.init();
    expect(await homePage.verifyHomePageDisplayed()).to.be.true;

    await homePage.clickTab('Giỏ hàng');
    await homePage.waitForPageLoad(1000);
    
    await homePage.clickTab('Hồ sơ');
    await homePage.waitForPageLoad(1000);

    await homePage.clickTab('Trang chủ');
    await homePage.waitForPageLoad(1000);
  });

  it('Quick Smoke: Category Filtering', async function () {
    await homePage.init();
    
    // Select Pizza category
    await homePage.selectCategory('Pizza');
    await homePage.waitForPageLoad(1000);

    const isDisplayed = await homePage.verifyHomePageDisplayed();
    expect(isDisplayed).to.be.true;
  });

  it('Quick Smoke: Cart Badge Update', async function () {
    await homePage.init();
    
    // Get initial cart count
    const initialCount = await homePage.getCartBadgeCount();
    
    // Add item to cart
    await homePage.clickFirstFoodItem();
    await homePage.waitForPageLoad(2000);

    await foodDetailPage.init();
    await foodDetailPage.clickAddToCart();
    await foodDetailPage.waitForPageLoad(2000);

    // Verify cart count changed
    const newCount = await homePage.getCartBadgeCount();
    expect(newCount).to.not.equal(initialCount);
  });
});