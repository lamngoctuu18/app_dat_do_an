import driverManager from './driverManager';

/**
 * Test Helper Utilities
 */
export class TestHelpers {
  /**
   * Wait for a specific amount of time
   */
  static async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Retry a function until it succeeds or max attempts reached
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: Error | undefined;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        console.log(`Attempt ${attempt} failed: ${error}`);
        
        if (attempt < maxAttempts) {
          await this.sleep(delayMs);
        }
      }
    }
    
    throw lastError || new Error('Max retry attempts reached');
  }

  /**
   * Wait for an element to be displayed
   */
  static async waitForElement(
    selector: string,
    timeout: number = 10000
  ): Promise<boolean> {
    const driver = await driverManager.getDriver();
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      try {
        const element = await driver.$(`xpath=${selector}`);
        const isDisplayed = await element.isDisplayed();
        if (isDisplayed) {
          return true;
        }
      } catch (error) {
        // Element not found yet, continue waiting
      }
      
      await this.sleep(500);
    }
    
    return false;
  }

  /**
   * Wait for an element to disappear
   */
  static async waitForElementToDisappear(
    selector: string,
    timeout: number = 10000
  ): Promise<boolean> {
    const driver = await driverManager.getDriver();
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      try {
        const element = await driver.$(`xpath=${selector}`);
        const isDisplayed = await element.isDisplayed();
        if (!isDisplayed) {
          return true;
        }
      } catch (error) {
        // Element not found, which means it disappeared
        return true;
      }
      
      await this.sleep(500);
    }
    
    return false;
  }

  /**
   * Scroll until element is visible
   */
  static async scrollToElement(
    selector: string,
    maxScrolls: number = 10
  ): Promise<boolean> {
    const driver = await driverManager.getDriver();
    
    for (let i = 0; i < maxScrolls; i++) {
      try {
        const element = await driver.$(`xpath=${selector}`);
        const isDisplayed = await element.isDisplayed();
        if (isDisplayed) {
          return true;
        }
      } catch (error) {
        // Element not visible, continue scrolling
      }
      
      // Scroll down
      await this.swipeUp();
      await this.sleep(500);
    }
    
    return false;
  }

  /**
   * Swipe up (scroll down)
   */
  static async swipeUp(): Promise<void> {
    const driver = await driverManager.getDriver();
    const { width, height } = await driver.getWindowSize();
    
    await driver.touchAction([
      { action: 'press', x: width / 2, y: height * 0.8 },
      { action: 'wait', ms: 100 },
      { action: 'moveTo', x: width / 2, y: height * 0.2 },
      'release'
    ]);
  }

  /**
   * Swipe down (scroll up)
   */
  static async swipeDown(): Promise<void> {
    const driver = await driverManager.getDriver();
    const { width, height } = await driver.getWindowSize();
    
    await driver.touchAction([
      { action: 'press', x: width / 2, y: height * 0.2 },
      { action: 'wait', ms: 100 },
      { action: 'moveTo', x: width / 2, y: height * 0.8 },
      'release'
    ]);
  }

  /**
   * Swipe left
   */
  static async swipeLeft(): Promise<void> {
    const driver = await driverManager.getDriver();
    const { width, height } = await driver.getWindowSize();
    
    await driver.touchAction([
      { action: 'press', x: width * 0.8, y: height / 2 },
      { action: 'wait', ms: 100 },
      { action: 'moveTo', x: width * 0.2, y: height / 2 },
      'release'
    ]);
  }

  /**
   * Swipe right
   */
  static async swipeRight(): Promise<void> {
    const driver = await driverManager.getDriver();
    const { width, height } = await driver.getWindowSize();
    
    await driver.touchAction([
      { action: 'press', x: width * 0.2, y: height / 2 },
      { action: 'wait', ms: 100 },
      { action: 'moveTo', x: width * 0.8, y: height / 2 },
      'release'
    ]);
  }

  /**
   * Get element text
   */
  static async getElementText(selector: string): Promise<string> {
    const driver = await driverManager.getDriver();
    const element = await driver.$(`xpath=${selector}`);
    return await element.getText();
  }

  /**
   * Check if element exists
   */
  static async elementExists(selector: string): Promise<boolean> {
    try {
      const driver = await driverManager.getDriver();
      const element = await driver.$(`xpath=${selector}`);
      return await element.isExisting();
    } catch (error) {
      return false;
    }
  }

  /**
   * Click element by text
   */
  static async clickByText(text: string): Promise<void> {
    const driver = await driverManager.getDriver();
    const element = await driver.$(`xpath=//*[@text="${text}"]`);
    await element.click();
  }

  /**
   * Generate random string
   */
  static randomString(length: number = 8): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random email
   */
  static randomEmail(): string {
    return `test_${this.randomString()}@example.com`;
  }

  /**
   * Format price to Vietnamese Dong
   */
  static formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
  }

  /**
   * Parse price from Vietnamese Dong string
   */
  static parsePrice(priceStr: string): number {
    return parseInt(priceStr.replace(/[^\d]/g, ''));
  }

  /**
   * Take screenshot with timestamp
   */
  static async takeTimestampedScreenshot(prefix: string = 'screenshot'): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await driverManager.takeScreenshot(`${prefix}_${timestamp}`);
  }

  /**
   * Hide keyboard if visible
   */
  static async hideKeyboard(): Promise<void> {
    try {
      const driver = await driverManager.getDriver();
      await driver.hideKeyboard();
    } catch (error) {
      // Keyboard might not be visible, ignore error
    }
  }

  /**
   * Get current activity (Android)
   */
  static async getCurrentActivity(): Promise<string> {
    const driver = await driverManager.getDriver();
    return await driver.getCurrentActivity();
  }

  /**
   * Get current package (Android)
   */
  static async getCurrentPackage(): Promise<string> {
    const driver = await driverManager.getDriver();
    return await driver.getCurrentPackage();
  }

  /**
   * Wait for activity (Android)
   */
  static async waitForActivity(
    activityName: string,
    timeout: number = 10000
  ): Promise<boolean> {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      try {
        const currentActivity = await this.getCurrentActivity();
        if (currentActivity.includes(activityName)) {
          return true;
        }
      } catch (error) {
        // Continue waiting
      }
      
      await this.sleep(500);
    }
    
    return false;
  }

  /**
   * Log test step
   */
  static logStep(step: string): void {
    console.log(`\n>>> TEST STEP: ${step}`);
  }

  /**
   * Log test info
   */
  static logInfo(message: string): void {
    console.log(`    INFO: ${message}`);
  }

  /**
   * Log test warning
   */
  static logWarning(message: string): void {
    console.warn(`    WARNING: ${message}`);
  }

  /**
   * Log test error
   */
  static logError(message: string): void {
    console.error(`    ERROR: ${message}`);
  }
}

export default TestHelpers;