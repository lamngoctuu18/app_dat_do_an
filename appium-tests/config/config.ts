import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export interface AppiumConfig {
  platformName: string;
  deviceName: string;
  platformVersion: string;
  appPackage?: string;
  appActivity?: string;
  bundleId?: string;
  automationName: string;
  app?: string;
  appUrl?: string;
  newCommandTimeout: number;
  noReset: boolean;
  fullReset: boolean;
}

export interface TestConfig {
  appiumHost: string;
  appiumPort: number;
  implicitWait: number;
  explicitWait: number;
  pageLoadTimeout: number;
  testCredentials: {
    email: string;
    password: string;
    userName: string;
    phone: string;
  };
  reporting: {
    allureResultsDir: string;
    allureReportDir: string;
    screenshotDir: string;
    saveScreenshotOnFail: boolean;
  };
}

class Config {
  private platform: string;

  constructor() {
    this.platform = process.env.PLATFORM || 'android';
  }

  getAppiumConfig(): AppiumConfig {
    const baseConfig = {
      newCommandTimeout: 300,
      noReset: true,
      fullReset: false,
    };

    if (this.platform === 'android') {
      return {
        ...baseConfig,
        platformName: 'Android',
        deviceName: process.env.ANDROID_DEVICE_NAME || 'Pixel_4_API_33',
        platformVersion: process.env.ANDROID_PLATFORM_VERSION || '13',
        appPackage: process.env.ANDROID_APP_PACKAGE || 'host.exp.exponent',
        appActivity: process.env.ANDROID_APP_ACTIVITY || 'host.exp.exponent.LauncherActivity',
        automationName: 'UiAutomator2',
        appUrl: process.env.APP_URL,
      };
    } else {
      return {
        ...baseConfig,
        platformName: 'iOS',
        deviceName: process.env.IOS_DEVICE_NAME || 'iPhone 14',
        platformVersion: process.env.IOS_PLATFORM_VERSION || '16.4',
        bundleId: process.env.IOS_BUNDLE_ID || 'host.exp.Exponent',
        automationName: 'XCUITest',
        appUrl: process.env.APP_URL,
      };
    }
  }

  getTestConfig(): TestConfig {
    return {
      appiumHost: process.env.APPIUM_HOST || '127.0.0.1',
      appiumPort: parseInt(process.env.APPIUM_PORT || '4723'),
      implicitWait: parseInt(process.env.IMPLICIT_WAIT || '10000'),
      explicitWait: parseInt(process.env.EXPLICIT_WAIT || '30000'),
      pageLoadTimeout: parseInt(process.env.PAGE_LOAD_TIMEOUT || '60000'),
      testCredentials: {
        email: process.env.TEST_EMAIL || 'demo@foodie.com',
        password: process.env.TEST_PASSWORD || '123456',
        userName: process.env.TEST_USER_NAME || 'Test User',
        phone: process.env.TEST_PHONE || '0123456789',
      },
      reporting: {
        allureResultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results',
        allureReportDir: process.env.ALLURE_REPORT_DIR || 'allure-report',
        screenshotDir: process.env.SCREENSHOT_DIR || 'screenshots',
        saveScreenshotOnFail: process.env.SAVE_SCREENSHOT_ON_FAIL === 'true',
      },
    };
  }

  getPlatform(): string {
    return this.platform;
  }
}

export default new Config();