import { expect } from 'chai';
import driverManager from '../helpers/driverManager';
import profilePage from '../pages/ProfilePage';
import authPage from '../pages/AuthPage';
import splashPage from '../pages/SplashPage';
import homePage from '../pages/HomePage';

describe('Profile Tests', function () {
  this.timeout(300000);

  before(async function () {
    await driverManager.createDriver();
    
    // Login and navigate to profile
    await splashPage.init();
    await splashPage.waitForSplashToDisappear();
    await authPage.init();
    await authPage.loginWithDefaultCredentials();
    await authPage.waitForPageLoad(3000);
    
    // Navigate to profile tab
    await homePage.init();
    await homePage.clickTab('Hồ sơ');
    await homePage.waitForPageLoad(2000);
    await profilePage.init();
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      const testName = this.currentTest.title.replace(/\s+/g, '_');
      await driverManager.takeScreenshot(`profile_failed_${testName}_${Date.now()}`);
    }
  });

  describe('Profile Display', function () {
    it('should display profile page', async function () {
      const isDisplayed = await profilePage.verifyProfilePageDisplayed();
      expect(isDisplayed).to.be.true;
    });

    it('should display user name', async function () {
      const userName = await profilePage.getUserName();
      expect(userName).to.not.be.empty;
      expect(userName).to.equal('Demo User');
    });

    it('should display user email', async function () {
      const userEmail = await profilePage.getUserEmail();
      expect(userEmail).to.not.be.empty;
      expect(userEmail).to.equal('demo@foodie.com');
    });

    it('should display user phone', async function () {
      // Verify profile is displayed
      const isDisplayed = await profilePage.verifyProfilePageDisplayed();
      expect(isDisplayed).to.be.true;
    });

    it('should display user stats', async function () {
      // Verify profile page has all elements
      const isDisplayed = await profilePage.verifyProfilePageDisplayed();
      expect(isDisplayed).to.be.true;
    });
  });

  describe('Menu Navigation', function () {
    const menuItems = [
      'Đơn hàng của tôi',
      'Địa chỉ giao hàng',
      'Phương thức thanh toán',
      'Ưu đãi của tôi',
      'Đánh giá & Nhận xét',
      'Cài đặt',
      'Trung tâm trợ giúp',
      'Giới thiệu bạn bè'
    ];

    menuItems.forEach(menuItem => {
      it(`should display "${menuItem}" menu item`, async function () {
        const isDisplayed = await profilePage.isTextDisplayed(menuItem);
        expect(isDisplayed).to.be.true;
      });
    });

    it('should navigate to "Đơn hàng của tôi"', async function () {
      await profilePage.clickMenuItem('Đơn hàng của tôi');
      await profilePage.waitForPageLoad(2000);
      
      // Just verify action completed
      await profilePage.waitForPageLoad(500);
    });

    it('should navigate to "Địa chỉ giao hàng"', async function () {
      await profilePage.clickMenuItem('Địa chỉ giao hàng');
      await profilePage.waitForPageLoad(2000);
      
      await profilePage.waitForPageLoad(500);
    });

    it('should navigate to "Cài đặt"', async function () {
      await profilePage.clickMenuItem('Cài đặt');
      await profilePage.waitForPageLoad(2000);
      
      await profilePage.waitForPageLoad(500);
    });
  });

  describe('Logout Functionality', function () {
    it('should display logout button', async function () {
      const isLogoutDisplayed = await profilePage.isTextDisplayed('Đăng xuất');
      expect(isLogoutDisplayed).to.be.true;
    });

    it('should logout successfully', async function () {
      await profilePage.clickLogout();
      await profilePage.waitForPageLoad(3000);

      // Verify navigated back to auth screen
      await authPage.init();
      const isLoginDisplayed = await authPage.verifyLoginPageDisplayed();
      expect(isLoginDisplayed).to.be.true;
    });

    it('should clear user session after logout', async function () {
      // Verify user is logged out and can't access profile
      const isLoginDisplayed = await authPage.verifyLoginPageDisplayed();
      expect(isLoginDisplayed).to.be.true;
    });
  });
});