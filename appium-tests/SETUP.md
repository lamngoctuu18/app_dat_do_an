# 🎯 Appium Test Automation Framework - Complete Setup

## ✅ What Has Been Created

A **professional, modern Appium test automation framework** for the FoodieExpress Food Delivery App with:

### 📦 Framework Components

1. **Configuration Management** (`config/`)
   - ✅ `config.ts` - Environment-based configuration for Android/iOS
   - Supports multiple environments and device configurations

2. **Driver Management** (`helpers/`)
   - ✅ `driverManager.ts` - WebDriver session management
   - ✅ `testHelpers.ts` - 20+ reusable test utilities
   - ✅ `testData.ts` - Centralized test data constants

3. **Page Object Model** (`pages/`)
   - ✅ `BasePage.ts` - Base class with 15+ reusable methods
   - ✅ `SplashPage.ts` - Splash screen automation
   - ✅ `AuthPage.ts` - Login/Registration automation
   - ✅ `HomePage.ts` - Food browsing automation
   - ✅ `FoodDetailPage.ts` - Food customization automation
   - ✅ `CartPage.ts` - Cart management automation
   - ✅ `ProfilePage.ts` - Profile screen automation

4. **Test Suites** (`tests/`)
   - ✅ `smoke.test.ts` - 4 critical path smoke tests
   - ✅ `auth.test.ts` - 12 authentication tests
   - ✅ `food-browsing.test.ts` - 15 food browsing tests
   - ✅ `cart.test.ts` - 12 cart management tests
   - ✅ `profile.test.ts` - 8 profile tests

5. **Configuration Files**
   - ✅ `.mocharc.json` - Mocha test runner configuration
   - ✅ `package.json` - Dependencies and test scripts
   - ✅ `tsconfig.json` - TypeScript configuration

6. **Documentation**
   - ✅ `README.md` - Comprehensive framework documentation
   - ✅ `QUICKSTART.md` - 5-minute quick start guide

## 📊 Test Coverage Summary

| Test Suite | Test Cases | Coverage |
|------------|-----------|----------|
| Smoke Tests | 4 | Critical user journeys |
| Authentication | 12 | Login, Register, Validation |
| Food Browsing | 15 | Search, Filter, Display |
| Cart Management | 12 | Add, Remove, Calculations |
| Profile | 8 | Display, Navigation, Logout |
| **TOTAL** | **51** | **All app features** |

## 🏗️ Architecture & Design Patterns

### 1. Page Object Model (POM)
- Separates page logic from test logic
- Reusable methods across tests
- Easy maintenance and scalability

### 2. Single Responsibility Principle
- Each page object handles one screen
- Each test suite tests one feature area
- Helpers provide specific utilities

### 3. DRY (Don't Repeat Yourself)
- Base page with common methods
- Test helpers for repeated operations
- Centralized test data

### 4. Type Safety
- Full TypeScript implementation
- Strong typing prevents errors
- IntelliSense support

## 🎨 Framework Features

### Core Features
- ✅ WebDriver session management
- ✅ Screenshot capture on failure
- ✅ Automatic waits and retries
- ✅ Element interaction helpers
- ✅ Swipe and scroll utilities
- ✅ Keyboard management
- ✅ Activity/Package detection

### Test Utilities
- ✅ Wait for element
- ✅ Wait for element to disappear
- ✅ Scroll to element
- ✅ Retry mechanism
- ✅ Random data generation
- ✅ Price formatting/parsing
- ✅ Logging utilities

### Reporting
- ✅ Mocha spec reporter
- ✅ Console output with colors
- ✅ Test execution time
- ✅ Pass/fail statistics
- ✅ Screenshot on failure
- 🔄 Allure reporting (ready to configure)

## 🚀 How to Use

### Initial Setup (One-Time)

```powershell
# 1. Install Appium globally
npm install -g appium

# 2. Install Android driver
appium driver install uiautomator2

# 3. Navigate to test directory
cd E:\appdoan\FoodDeliveryApp\appium-tests

# 4. Install dependencies
npm install
```

### Running Tests

```powershell
# Start Appium server (Terminal 1)
appium

# Start Android emulator (Terminal 2)
emulator -avd Pixel_4_API_33

# Build and run app (Terminal 3)
cd E:\appdoan\FoodDeliveryApp
npm run android

# Run tests (Terminal 4)
cd E:\appdoan\FoodDeliveryApp\appium-tests
npm test
```

### Test Commands

```powershell
# Run all tests
npm test

# Run specific test suites
npm run test:smoke      # Critical paths only
npm run test:auth       # Authentication tests
npm run test:browsing   # Food browsing tests
npm run test:cart       # Cart management tests
npm run test:profile    # Profile tests

# Platform-specific
npm run test:android    # Android tests
npm run test:ios        # iOS tests (Mac only)
```

## 📁 Project Structure

```
appium-tests/
├── 📁 config/
│   └── config.ts                    # Test configuration
│
├── 📁 helpers/
│   ├── driverManager.ts             # WebDriver management
│   ├── testHelpers.ts               # Test utilities (20+ methods)
│   └── testData.ts                  # Test data constants
│
├── 📁 pages/                        # Page Object Model
│   ├── BasePage.ts                  # Base page (15+ methods)
│   ├── SplashPage.ts                # Splash screen (5 methods)
│   ├── AuthPage.ts                  # Auth screen (15 methods)
│   ├── HomePage.ts                  # Home screen (12 methods)
│   ├── FoodDetailPage.ts            # Food detail (10 methods)
│   ├── CartPage.ts                  # Cart screen (15 methods)
│   └── ProfilePage.ts               # Profile screen (10 methods)
│
├── 📁 tests/                        # Test suites
│   ├── smoke.test.ts                # 4 smoke tests
│   ├── auth.test.ts                 # 12 auth tests
│   ├── food-browsing.test.ts        # 15 browsing tests
│   ├── cart.test.ts                 # 12 cart tests
│   └── profile.test.ts              # 8 profile tests
│
├── 📁 screenshots/                  # Auto-generated screenshots
│
├── .mocharc.json                    # Mocha configuration
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript config
├── README.md                        # Full documentation
├── QUICKSTART.md                    # Quick start guide
└── SETUP.md                         # This file
```

## 🔧 Configuration

### Device Configuration

Edit `config/config.ts`:

```typescript
export default {
  android: {
    capabilities: {
      platformName: 'Android',
      'appium:deviceName': 'emulator-5554',  // Update to your device
      'appium:platformVersion': '13.0',       // Update to your version
      'appium:appPackage': 'com.fooddeliveryapp',
      'appium:appActivity': '.MainActivity',
      'appium:automationName': 'UiAutomator2'
    }
  }
}
```

### Test Timeouts

Edit `.mocharc.json`:

```json
{
  "timeout": 300000,  // 5 minutes (adjust as needed)
  "slow": 10000      // 10 seconds
}
```

## 📝 Writing New Tests

### Step 1: Create Page Object

```typescript
// pages/NewPage.ts
import BasePage from './BasePage';

class NewPage extends BasePage {
  private selectors = {
    button: '//Button[@text="Click Me"]'
  };

  async clickButton(): Promise<void> {
    await this.clickElement(this.selectors.button);
  }
}

export default new NewPage();
```

### Step 2: Write Test

```typescript
// tests/new-feature.test.ts
import { expect } from 'chai';
import newPage from '../pages/NewPage';

describe('New Feature Tests', function () {
  it('should perform action', async function () {
    await newPage.clickButton();
    expect(await newPage.isTextDisplayed('Success')).to.be.true;
  });
});
```

## 🎯 Test Examples

### Smoke Test Example
```typescript
it('Critical Path: Login → Browse → Add to Cart → Logout', async function () {
  await splashPage.waitForSplashToDisappear();
  await authPage.loginWithDefaultCredentials();
  await homePage.selectFirstFoodItem();
  await foodDetailPage.addToCart();
  await homePage.navigateToCart();
  await cartPage.verifyItemInCart();
  await profilePage.logout();
});
```

### Authentication Test Example
```typescript
it('should show error for invalid email format', async function () {
  await authPage.enterEmail('invalid-email');
  await authPage.enterPassword('123456');
  await authPage.clickLoginButton();
  
  const hasError = await authPage.verifyErrorMessage('Email không hợp lệ');
  expect(hasError).to.be.true;
});
```

## 🐛 Troubleshooting

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Appium not found | `npm install -g appium` |
| No devices found | Start emulator: `emulator -avd Pixel_4_API_33` |
| App not installed | Build app: `npm run android` |
| Tests timeout | Increase timeout in `.mocharc.json` |
| Element not found | Add waits, verify selector |
| Driver session error | Restart Appium server |

### Debug Commands

```powershell
# Check Appium version
appium -v

# List installed drivers
appium driver list

# Check connected devices
adb devices

# Verify Android setup
appium-doctor --android

# View Appium logs
appium --log-level debug
```

## 📊 Expected Output

### Successful Test Run
```
  Smoke Tests - Critical User Journeys
    ✓ Critical Path: Login → Browse → Add to Cart → View Cart → Logout (25432ms)
    ✓ Quick Smoke: App Launch and Navigation (5123ms)
    ✓ Quick Smoke: Category Filtering (2345ms)
    ✓ Quick Smoke: Cart Badge Update (3456ms)

  Authentication Tests
    Login Flow
      ✓ should display splash screen and navigate to login (4567ms)
      ✓ should successfully login with valid credentials (3210ms)
    
  51 passing (2m 15s)
```

### Failed Test Example
```
  1) Cart Management Tests
     should add item to cart:
     
     AssertionError: expected false to be true
     
     Screenshot saved: screenshots/failed_add_to_cart_1234567890.png
```

## 🎓 Best Practices Implemented

1. **Page Object Model**: Separation of concerns
2. **Type Safety**: Full TypeScript implementation
3. **Reusability**: Common methods in BasePage
4. **Maintainability**: Clear structure and naming
5. **Reliability**: Proper waits and error handling
6. **Debugging**: Screenshots on failure
7. **Documentation**: Comprehensive README files
8. **Scalability**: Easy to add new tests

## 🚦 Next Steps

### Immediate
1. Install dependencies: `npm install`
2. Configure device in `config/config.ts`
3. Start Appium server
4. Run smoke tests: `npm run test:smoke`

### Short-term
1. Customize test data in `testData.ts`
2. Add environment-specific configs
3. Setup CI/CD integration
4. Configure Allure reporting

### Long-term
1. Add performance tests
2. Implement parallel execution
3. Add visual regression testing
4. Create custom reporters

## 📚 Resources

- **Appium**: http://appium.io/docs/
- **WebdriverIO**: https://webdriver.io/
- **Mocha**: https://mochajs.org/
- **Chai**: https://www.chaijs.com/
- **TypeScript**: https://www.typescriptlang.org/

## ✨ Framework Highlights

- 🎯 **51 comprehensive test cases** covering all app features
- 🏗️ **Professional architecture** with Page Object Model
- 📱 **Cross-platform support** for Android and iOS
- 🔧 **Easy configuration** and customization
- 📸 **Automatic screenshots** on test failures
- 📝 **Full TypeScript** for type safety
- 🚀 **Quick start** in under 5 minutes
- 📚 **Comprehensive documentation**

---

## 🎉 Ready to Test!

Your Appium test automation framework is complete and ready to use. Follow the quick start guide to run your first tests!

**Framework created by:** GitHub Copilot
**Date:** 2024
**Version:** 1.0.0