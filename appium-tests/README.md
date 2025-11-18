# FoodieExpress - Appium Test Automation Framework

Modern, professional test automation framework for FoodieExpress Food Delivery App using Appium, WebdriverIO, TypeScript, and Mocha.

## 🎯 Overview

This test framework provides comprehensive end-to-end testing for the FoodieExpress React Native mobile application, covering all critical user flows and features.

### Features Tested

- ✅ **Authentication Flow**: Login, Registration, Validation
- ✅ **Food Browsing**: Search, Category Filtering, Item Display
- ✅ **Food Customization**: Size Selection, Topping Management, Quantity Control
- ✅ **Cart Management**: Add/Remove Items, Quantity Updates, Price Calculations
- ✅ **Profile Management**: User Info Display, Menu Navigation, Logout
- ✅ **Navigation**: Bottom Tabs, Screen Transitions

## 🛠️ Tech Stack

- **Appium 2.4.1**: Mobile automation framework
- **WebdriverIO 8.27.0**: Browser and mobile automation test framework
- **TypeScript 5.3.3**: Type-safe test development
- **Mocha 10.3.0**: Test framework
- **Chai 4.4.1**: Assertion library
- **ts-node 10.9.2**: TypeScript execution for Node.js

## 📁 Project Structure

```
appium-tests/
├── config/
│   └── config.ts                 # Test configuration for Android/iOS
├── helpers/
│   ├── driverManager.ts          # WebDriver session management
│   ├── testHelpers.ts            # Common test utilities
│   └── testData.ts               # Test data constants
├── pages/                        # Page Object Model
│   ├── BasePage.ts               # Base page with reusable methods
│   ├── SplashPage.ts             # Splash screen page object
│   ├── AuthPage.ts               # Authentication page object
│   ├── HomePage.ts               # Home screen page object
│   ├── FoodDetailPage.ts         # Food detail page object
│   ├── CartPage.ts               # Cart screen page object
│   └── ProfilePage.ts            # Profile screen page object
├── tests/                        # Test suites
│   ├── smoke.test.ts             # Critical path smoke tests
│   ├── auth.test.ts              # Authentication tests
│   ├── food-browsing.test.ts     # Food browsing tests
│   ├── cart.test.ts              # Cart management tests
│   └── profile.test.ts           # Profile tests
├── screenshots/                  # Test failure screenshots
├── .mocharc.json                 # Mocha configuration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## 🚀 Prerequisites

### 1. Install Node.js

Download and install Node.js 18+ from [nodejs.org](https://nodejs.org/)

### 2. Install Java Development Kit (JDK)

- Download JDK 11 or higher
- Set `JAVA_HOME` environment variable

### 3. Install Android SDK

**Option A: Android Studio (Recommended)**
- Download [Android Studio](https://developer.android.com/studio)
- Install Android SDK Platform Tools
- Set `ANDROID_HOME` environment variable

**Option B: Command Line Tools**
```bash
# Set environment variables
ANDROID_HOME=C:\Users\<YourUser>\AppData\Local\Android\Sdk
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools
```

### 4. Install Appium

```bash
npm install -g appium
```

### 5. Install Appium Drivers

```bash
# Install UiAutomator2 driver for Android
appium driver install uiautomator2

# Install XCUITest driver for iOS (Mac only)
appium driver install xcuitest
```

### 6. Verify Installation

```bash
appium driver list
appium-doctor --android
```

## 📦 Installation

1. **Navigate to test directory**
```bash
cd E:\appdoan\FoodDeliveryApp\appium-tests
```

2. **Install dependencies**
```bash
npm install
```

## ⚙️ Configuration

### Android Emulator Setup

1. **Start Android Emulator**
```bash
# List available emulators
emulator -list-avds

# Start emulator
emulator -avd Pixel_4_API_33
```

2. **Verify emulator is running**
```bash
adb devices
```

### Update Test Configuration

Edit `config/config.ts` to match your setup:

```typescript
capabilities: {
  platformName: 'Android',
  'appium:deviceName': 'Your_Emulator_Name',
  'appium:platformVersion': '13.0',
  'appium:app': '/path/to/your/app.apk'
}
```

## 🧪 Running Tests

### Start Appium Server

In a separate terminal:
```bash
appium
```

### Build the React Native App

```bash
cd E:\appdoan\FoodDeliveryApp
npm run android
```

### Run All Tests

```bash
npm test
```

### Run Specific Test Suite

```bash
# Smoke tests
npm run test:smoke

# Authentication tests
npm run test:auth

# Cart tests
npm run test:cart

# Food browsing tests
npm run test:browsing

# Profile tests
npm run test:profile
```

### Run Tests with Different Reporters

```bash
# CSV Reporter (default - saves results to CSV file)
npm test

# Spec Reporter (console output only)
npm run test:spec

# Both CSV and console output
npm run test:csv
```

## 📊 Test Reports

### CSV Reports (Automatic)

Sau khi chạy test, kết quả tự động được lưu vào file CSV:

**Location**: `test-reports/`

- `test-results-YYYY-MM-DDThh-mm-ss.csv` - Báo cáo chi tiết với timestamp
- `latest.csv` - Luôn chứa kết quả test mới nhất

**CSV Format**:
```csv
Suite,Test Name,Status,Duration (ms),Error,Timestamp
"Authentication Tests","should login successfully",PASS,2500,,2024-01-15T10:30:45Z
"Cart Tests","should add item to cart",FAIL,1800,"Element not found",2024-01-15T10:30:48Z

SUMMARY
Total Tests,51
Passed,48
Failed,3
Pass Rate,94.12%
Total Duration,125000ms
```

**Open in Excel**:
1. Mở Excel/Google Sheets
2. Import file CSV
3. Chọn delimiter: comma (,)
4. Phân tích kết quả

### Console Output

Test results cũng hiển thị trong console với detailed pass/fail information.

### Generate HTML Report (Future Enhancement)

### Page Object Model Example

```typescript
import BasePage from './BasePage';

class HomePage extends BasePage {
  // Selectors
  private selectors = {
    searchInput: '//TextInput[@placeholder="Tìm kiếm món ăn..."]',
    firstFoodItem: '//View[@testID="food-item-0"]'
  };

  // Actions
  async searchFood(query: string): Promise<void> {
    await this.sendKeys(this.selectors.searchInput, query);
  }

  async clickFirstFoodItem(): Promise<void> {
    await this.clickElement(this.selectors.firstFoodItem);
  }
}

export default new HomePage();
```

### Test Case Example

```typescript
import { expect } from 'chai';
import homePage from '../pages/HomePage';

describe('Home Screen Tests', function () {
  it('should search for food items', async function () {
    await homePage.searchFood('burger');
    await homePage.waitForPageLoad(1000);
    
    const isSearchActive = await homePage.isTextDisplayed('burger');
    expect(isSearchActive).to.be.true;
  });
});
```

## 🎨 Best Practices

### 1. Use Page Object Model
- Separate page logic from test logic
- Reusable methods across tests
- Easier maintenance

### 2. Use Meaningful Test Names
```typescript
it('should add item to cart with custom size and toppings', async function () {
  // Test implementation
});
```

### 3. Add Proper Waits
```typescript
await homePage.waitForPageLoad(2000);
await homePage.waitForElement(selector, 10000);
```

### 4. Take Screenshots on Failure
```typescript
afterEach(async function () {
  if (this.currentTest?.state === 'failed') {
    await driverManager.takeScreenshot(`failed_${testName}`);
  }
});
```

### 5. Use Test Data Constants
```typescript
import testData from '../helpers/testData';
await authPage.enterEmail(testData.testCredentials.email);
```

## 🐛 Troubleshooting

### Appium Server Not Starting
```bash
# Kill any existing Appium processes
taskkill /F /IM node.exe

# Restart Appium
appium
```

### Element Not Found
- Verify element selector is correct
- Add wait before interaction
- Check if element is visible on screen

### App Not Installing
- Verify app path in config
- Check APK is built correctly
- Ensure emulator is running

### Tests Timing Out
- Increase timeout in `.mocharc.json`
- Add longer waits for slow operations
- Check network connectivity

## 📊 Test Reports

Test results are displayed in the console with detailed pass/fail information.

### Generate HTML Report (Future Enhancement)

```bash
npm install --save-dev mochawesome
npm run test:report
```

## 🔍 Debugging

### Debug Mode

```bash
# Run tests with debug logs
DEBUG=true npm test
```

### Inspect Elements

```bash
# Use Appium Inspector
appium-inspector
```

## 📚 Resources

- [Appium Documentation](http://appium.io/docs/en/about-appium/intro/)
- [WebdriverIO Documentation](https://webdriver.io/docs/gettingstarted)
- [Mocha Documentation](https://mochajs.org/)
- [Chai Assertion Library](https://www.chaijs.com/)

## 🤝 Contributing

1. Create feature branch
2. Write tests following POM pattern
3. Ensure all tests pass
4. Submit pull request

## 📄 License

MIT License

## 👨‍💻 Author

Developed for FoodieExpress Food Delivery App

## 🎯 Test Coverage

- **Total Test Cases**: 50+
- **Smoke Tests**: 4
- **Authentication Tests**: 12
- **Food Browsing Tests**: 15
- **Cart Tests**: 12
- **Profile Tests**: 8

## 🚦 Test Status

All tests are ready to run once dependencies are installed and Appium server is configured.

---

**Happy Testing! 🎉**