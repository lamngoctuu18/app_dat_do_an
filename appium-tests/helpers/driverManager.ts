import { remote, Browser } from 'webdriverio';
import config from '../config/config';
import fs from 'fs';
import path from 'path';

class DriverManager {
  private driver: Browser | null = null;
  private testConfig = config.getTestConfig();

  async createDriver(): Promise<Browser> {
    const appiumConfig = config.getAppiumConfig();
    const testConfig = config.getTestConfig();

    // Convert capabilities to Appium 2.x format with vendor prefix
    const capabilities: any = {
      platformName: appiumConfig.platformName,
      'appium:automationName': appiumConfig.automationName,
      'appium:deviceName': appiumConfig.deviceName,
      'appium:platformVersion': appiumConfig.platformVersion,
      'appium:newCommandTimeout': appiumConfig.newCommandTimeout,
      'appium:noReset': appiumConfig.noReset,
      'appium:fullReset': appiumConfig.fullReset,
    };

    // Add platform-specific capabilities
    if (appiumConfig.appPackage) {
      capabilities['appium:appPackage'] = appiumConfig.appPackage;
    }
    if (appiumConfig.appActivity) {
      capabilities['appium:appActivity'] = appiumConfig.appActivity;
    }
    if (appiumConfig.bundleId) {
      capabilities['appium:bundleId'] = appiumConfig.bundleId;
    }
    if (appiumConfig.app) {
      capabilities['appium:app'] = appiumConfig.app;
    }
    if (appiumConfig.appUrl) {
      capabilities['appium:appUrl'] = appiumConfig.appUrl;
    }

    this.driver = await remote({
      protocol: 'http',
      hostname: testConfig.appiumHost,
      port: testConfig.appiumPort,
      path: '/',
      capabilities,
      logLevel: 'info',
    });

    // Set timeouts (only implicit for mobile)
    await this.driver.setTimeout({
      implicit: testConfig.implicitWait,
    });

    return this.driver;
  }

  getDriver(): Browser {
    if (!this.driver) {
      throw new Error('Driver not initialized. Call createDriver() first.');
    }
    return this.driver;
  }

  async quitDriver(): Promise<void> {
    if (this.driver) {
      await this.driver.deleteSession();
      this.driver = null;
    }
  }

  async takeScreenshot(filename: string): Promise<void> {
    if (!this.driver) return;

    const screenshotDir = path.resolve(
      __dirname,
      '../',
      this.testConfig.reporting.screenshotDir
    );

    // Create directory if it doesn't exist
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const screenshotPath = path.join(screenshotDir, `${filename}.png`);
    const screenshot = await this.driver.saveScreenshot(screenshotPath);
    console.log(`Screenshot saved: ${screenshotPath}`);
    return screenshot as any;
  }

  async resetApp(): Promise<void> {
    if (!this.driver) return;
    // Reset by terminating and restarting app
    await this.closeApp();
    await this.sleep(1000);
    await this.launchApp();
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async launchApp(): Promise<void> {
    if (!this.driver) return;
    
    const platform = config.getPlatform();
    
    if (platform === 'android') {
      const appConfig = config.getAppiumConfig();
      await this.driver.execute('mobile: shell', {
        command: 'am',
        args: [
          'start',
          '-n',
          `${appConfig.appPackage}/${appConfig.appActivity}`
        ]
      });
    } else {
      await this.driver.execute('mobile: launchApp', {});
    }
  }

  async closeApp(): Promise<void> {
    if (!this.driver) return;
    await this.driver.execute('mobile: terminateApp', {
      appId: config.getAppiumConfig().appPackage || config.getAppiumConfig().bundleId,
    });
  }

  async getPageSource(): Promise<string> {
    if (!this.driver) return '';
    return await this.driver.getPageSource();
  }

  async isKeyboardShown(): Promise<boolean> {
    if (!this.driver) return false;
    return await this.driver.isKeyboardShown();
  }

  async hideKeyboard(): Promise<void> {
    if (!this.driver) return;
    
    try {
      if (await this.isKeyboardShown()) {
        await this.driver.hideKeyboard();
      }
    } catch (error) {
      console.log('Keyboard already hidden or error hiding keyboard');
    }
  }
}

export default new DriverManager();