import { Browser, Element, ElementArray } from 'webdriverio';
import driverManager from '../helpers/driverManager';

export default class BasePage {
  protected driver!: Browser;

  async init(): Promise<void> {
    this.driver = await driverManager.getDriver();
  }

  // Element interaction methods
  async findElement(selector: string): Promise<Element> {
    return await this.driver.$(selector);
  }

  async findElements(selector: string): Promise<ElementArray> {
    return await this.driver.$$(selector);
  }

  async click(selector: string): Promise<void> {
    const element = await this.findElement(selector);
    await element.waitForDisplayed({ timeout: 30000 });
    await element.click();
  }

  async sendKeys(selector: string, text: string): Promise<void> {
    const element = await this.findElement(selector);
    await element.waitForDisplayed({ timeout: 30000 });
    await element.setValue(text);
  }

  async clearAndSendKeys(selector: string, text: string): Promise<void> {
    const element = await this.findElement(selector);
    await element.waitForDisplayed({ timeout: 30000 });
    await element.clearValue();
    await element.setValue(text);
  }

  async getText(selector: string): Promise<string> {
    const element = await this.findElement(selector);
    await element.waitForDisplayed({ timeout: 30000 });
    return await element.getText();
  }

  async isDisplayed(selector: string): Promise<boolean> {
    try {
      const element = await this.findElement(selector);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  async isEnabled(selector: string): Promise<boolean> {
    const element = await this.findElement(selector);
    return await element.isEnabled();
  }

  async waitForElement(selector: string, timeout: number = 30000): Promise<void> {
    const element = await this.findElement(selector);
    await element.waitForDisplayed({ timeout });
  }

  async waitForElementNotDisplayed(selector: string, timeout: number = 30000): Promise<void> {
    const element = await this.findElement(selector);
    await element.waitForDisplayed({ timeout, reverse: true });
  }

  async scrollToElement(selector: string): Promise<void> {
    const element = await this.findElement(selector);
    await element.scrollIntoView();
  }

  async swipe(
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    duration: number = 1000
  ): Promise<void> {
    await this.driver.touchPerform([
      { action: 'press', options: { x: startX, y: startY } },
      { action: 'wait', options: { ms: duration } },
      { action: 'moveTo', options: { x: endX, y: endY } },
      { action: 'release' },
    ]);
  }

  async swipeUp(): Promise<void> {
    const { width, height } = await this.driver.getWindowSize();
    await this.swipe(width / 2, height * 0.8, width / 2, height * 0.2);
  }

  async swipeDown(): Promise<void> {
    const { width, height } = await this.driver.getWindowSize();
    await this.swipe(width / 2, height * 0.2, width / 2, height * 0.8);
  }

  async swipeLeft(): Promise<void> {
    const { width, height } = await this.driver.getWindowSize();
    await this.swipe(width * 0.8, height / 2, width * 0.2, height / 2);
  }

  async swipeRight(): Promise<void> {
    const { width, height } = await this.driver.getWindowSize();
    await this.swipe(width * 0.2, height / 2, width * 0.8, height / 2);
  }

  async hideKeyboard(): Promise<void> {
    await driverManager.hideKeyboard();
  }

  async takeScreenshot(filename: string): Promise<void> {
    await driverManager.takeScreenshot(filename);
  }

  async waitForPageLoad(timeout: number = 5000): Promise<void> {
    await this.driver.pause(timeout);
  }

  // Text finding methods for React Native
  async findByText(text: string): Promise<Element> {
    return await this.driver.$(`//*[@text="${text}"]`);
  }

  async findByAccessibilityId(accessibilityId: string): Promise<Element> {
    return await this.driver.$(`~${accessibilityId}`);
  }

  async clickByText(text: string): Promise<void> {
    const element = await this.findByText(text);
    await element.waitForDisplayed({ timeout: 30000 });
    await element.click();
  }

  async isTextDisplayed(text: string): Promise<boolean> {
    try {
      const element = await this.findByText(text);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }
}