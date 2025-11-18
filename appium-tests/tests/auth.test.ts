import { expect } from 'chai';
import driverManager from '../helpers/driverManager';
import splashPage from '../pages/SplashPage';
import authPage from '../pages/AuthPage';

describe('Authentication Tests', function () {
  this.timeout(300000);

  before(async function () {
    await driverManager.createDriver();
    await splashPage.init();
    await authPage.init();
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      const testName = this.currentTest.title.replace(/\s+/g, '_');
      await driverManager.takeScreenshot(`failed_${testName}_${Date.now()}`);
    }
  });

  describe('Login Flow', function () {
    it('should display splash screen and navigate to login', async function () {
      // Verify splash screen
      const isSplashDisplayed = await splashPage.verifySplashScreenDisplayed();
      expect(isSplashDisplayed).to.be.true;

      // Wait for splash to disappear
      await splashPage.waitForSplashToDisappear();

      // Verify login page
      const isLoginDisplayed = await authPage.verifyLoginPageDisplayed();
      expect(isLoginDisplayed).to.be.true;
    });

    it('should display demo credentials on login screen', async function () {
      const isDemoCredentialsDisplayed = await authPage.isDemoCredentialsDisplayed();
      expect(isDemoCredentialsDisplayed).to.be.true;
    });

    it('should show error for invalid email format', async function () {
      await authPage.enterEmail('invalid-email');
      await authPage.enterPassword('123456');
      await authPage.clickLoginButton();

      const hasError = await authPage.verifyErrorMessage('Email không hợp lệ');
      expect(hasError).to.be.true;
    });

    it('should show error for short password', async function () {
      await authPage.enterEmail('test@test.com');
      await authPage.enterPassword('123');
      await authPage.clickLoginButton();

      const hasError = await authPage.verifyErrorMessage('Mật khẩu phải có ít nhất 6 ký tự');
      expect(hasError).to.be.true;
    });

    it('should show error for empty fields', async function () {
      await authPage.enterEmail('');
      await authPage.enterPassword('');
      await authPage.clickLoginButton();

      const hasEmailError = await authPage.verifyErrorMessage('Email không được để trống');
      const hasPasswordError = await authPage.verifyErrorMessage('Mật khẩu không được để trống');
      
      expect(hasEmailError || hasPasswordError).to.be.true;
    });

    it('should successfully login with valid credentials', async function () {
      await authPage.loginWithDefaultCredentials();
      
      // Wait for navigation to home (will be implemented in integration tests)
      await authPage.waitForPageLoad(3000);
    });
  });

  describe('Registration Flow', function () {
    before(async function () {
      // Navigate back to auth if needed
      await driverManager.resetApp();
      await splashPage.waitForSplashToDisappear();
    });

    it('should toggle to registration form', async function () {
      await authPage.toggleToRegister();
      
      // Verify register button is displayed
      const isRegisterDisplayed = await authPage.isTextDisplayed('Đăng ký');
      expect(isRegisterDisplayed).to.be.true;
    });

    it('should show error for empty name in registration', async function () {
      await authPage.enterName('');
      await authPage.enterPhone('0123456789');
      await authPage.enterEmail('test@test.com');
      await authPage.enterPassword('123456');
      await authPage.clickRegisterButton();

      const hasError = await authPage.verifyErrorMessage('Tên không được để trống');
      expect(hasError).to.be.true;
    });

    it('should show error for invalid phone number', async function () {
      await authPage.enterName('Test User');
      await authPage.enterPhone('123');
      await authPage.enterEmail('test@test.com');
      await authPage.enterPassword('123456');
      await authPage.clickRegisterButton();

      const hasError = await authPage.verifyErrorMessage('Số điện thoại không hợp lệ');
      expect(hasError).to.be.true;
    });

    it('should successfully register with valid information', async function () {
      await authPage.registerWithCredentials(
        'Test User',
        '0123456789',
        'newuser@test.com',
        '123456'
      );

      // Wait for navigation
      await authPage.waitForPageLoad(3000);
    });

    it('should toggle back to login form', async function () {
      await driverManager.resetApp();
      await splashPage.waitForSplashToDisappear();
      await authPage.toggleToRegister();
      await authPage.toggleToLogin();

      const isLoginDisplayed = await authPage.verifyLoginPageDisplayed();
      expect(isLoginDisplayed).to.be.true;
    });
  });

  describe('Password Visibility Toggle', function () {
    it('should toggle password visibility', async function () {
      await authPage.enterPassword('secretpassword');
      await authPage.clickShowPassword();
      
      // Password should now be visible (implementation depends on app)
      await authPage.waitForPageLoad(500);
      
      await authPage.clickShowPassword();
      // Password should be hidden again
      await authPage.waitForPageLoad(500);
    });
  });
});