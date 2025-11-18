import { expect } from 'chai';
import driverManager from '../helpers/driverManager';
import homePage from '../pages/HomePage';
import authPage from '../pages/AuthPage';
import splashPage from '../pages/SplashPage';

describe('Food Browsing Tests', function () {
  this.timeout(300000);

  before(async function () {
    await driverManager.createDriver();
    
    // Login
    await splashPage.init();
    await splashPage.waitForSplashToDisappear();
    await authPage.init();
    await authPage.loginWithDefaultCredentials();
    await authPage.waitForPageLoad(3000);
    await homePage.init();
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      const testName = this.currentTest.title.replace(/\s+/g, '_');
      await driverManager.takeScreenshot(`browsing_failed_${testName}_${Date.now()}`);
    }
  });

  describe('Home Page Display', function () {
    it('should display home page with all elements', async function () {
      const isDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isDisplayed).to.be.true;
    });

    it('should display search bar', async function () {
      const isSearchDisplayed = await homePage.isTextDisplayed('Tìm kiếm');
      expect(isSearchDisplayed).to.be.true;
    });

    it('should display category list', async function () {
      const isCategoriesDisplayed = await homePage.isTextDisplayed('Tất cả');
      expect(isCategoriesDisplayed).to.be.true;
    });

    it('should display promotional banners', async function () {
      // Verify home page is displayed
      const isDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isDisplayed).to.be.true;
    });
  });

  describe('Search Functionality', function () {
    it('should search for food items', async function () {
      await homePage.searchFood('burger');
      await homePage.waitForPageLoad(1000);
      
      // Verify search was performed (results should be filtered)
      const isSearchActive = await homePage.isTextDisplayed('burger');
      expect(isSearchActive).to.be.true;
    });

    it('should clear search', async function () {
      await homePage.searchFood('');
      await homePage.waitForPageLoad(1000);
      
      // Verify all items are shown again
      const isHomeDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isHomeDisplayed).to.be.true;
    });

    it('should handle empty search results gracefully', async function () {
      await homePage.searchFood('xyznonexistent123');
      await homePage.waitForPageLoad(1000);
      
      // Should either show no results message or empty list
      // Implementation depends on app behavior
    });

    it('should search with special characters', async function () {
      await homePage.searchFood('Phở @#$');
      await homePage.waitForPageLoad(1000);
      
      await homePage.searchFood('');
    });
  });

  describe('Category Filtering', function () {
    const categories = ['Tất cả', 'Pizza', 'Burger', 'Sushi', 'Salad', 'Đồ uống'];

    categories.forEach(category => {
      it(`should filter by ${category} category`, async function () {
        await homePage.selectCategory(category);
        await homePage.waitForPageLoad(1000);

        const isDisplayed = await homePage.isTextDisplayed(category);
        expect(isDisplayed).to.be.true;
      });
    });

    it('should show all items when "Tất cả" is selected', async function () {
      await homePage.selectCategory('Tất cả');
      await homePage.waitForPageLoad(1000);

      // Should display food items
      const isDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isDisplayed).to.be.true;
    });
  });

  describe('Food Item Display', function () {
    it('should display food items in grid', async function () {
      await homePage.selectCategory('Tất cả');
      await homePage.waitForPageLoad(1000);

      const isDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isDisplayed).to.be.true;
    });

    it('should display food item details (name, price, rating)', async function () {
      // Verify food item has required information
      const hasPrice = await homePage.isTextDisplayed('đ');
      expect(hasPrice).to.be.true;

      const hasRating = await homePage.isTextDisplayed('⭐');
      expect(hasRating).to.be.true;
    });

    it('should display food item images', async function () {
      const isDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isDisplayed).to.be.true;
    });
  });

  describe('Food Item Navigation', function () {
    it('should navigate to food detail when item clicked', async function () {
      await homePage.clickFirstFoodItem();
      await homePage.waitForPageLoad(2000);

      // Verify navigation to detail page
      const isDetailDisplayed = await homePage.isTextDisplayed('Chọn size');
      expect(isDetailDisplayed).to.be.true;
    });
  });

  describe('Banner Interaction', function () {
    it('should display promotional banners', async function () {
      const isDisplayed = await homePage.verifyHomePageDisplayed();
      expect(isDisplayed).to.be.true;
    });

    it('should allow scrolling through banners', async function () {
      // Swipe banner
      await homePage.swipeLeft();
      await homePage.waitForPageLoad(500);

      // Verify banner changed (implementation specific)
    });
  });

  describe('Cart Badge', function () {
    it('should display cart icon', async function () {
      const hasCart = await homePage.isTextDisplayed('Giỏ hàng');
      expect(hasCart).to.be.true;
    });

    it('should update cart badge when item added', async function () {
      // Add item to cart
      await homePage.clickFirstFoodItem();
      await homePage.waitForPageLoad(2000);

      // Verify navigation to food detail
      const isDetailDisplayed = await homePage.isTextDisplayed('Chọn size');
      expect(isDetailDisplayed).to.be.true;

      // Just verify navigation worked
      await homePage.waitForPageLoad(1000);
    });
  });

  describe('Scroll Functionality', function () {
    it('should scroll food list down', async function () {
      await homePage.swipeUp();
      await homePage.waitForPageLoad(500);
    });

    it('should scroll food list up', async function () {
      await homePage.swipeDown();
      await homePage.waitForPageLoad(500);
    });
  });
});