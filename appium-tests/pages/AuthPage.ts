import BasePage from './BasePage';
import config from '../config/config';

class AuthPage extends BasePage {
  private testConfig = config.getTestConfig().testCredentials;

  // Selectors
  private get emailInput() {
    return '//android.widget.EditText[@text="Email" or contains(@content-desc, "Email")]';
  }

  private get passwordInput() {
    return '//android.widget.EditText[@text="Mật khẩu" or contains(@content-desc, "Password")]';
  }

  private get nameInput() {
    return '//android.widget.EditText[@text="Họ và tên" or contains(@content-desc, "Name")]';
  }

  private get phoneInput() {
    return '//android.widget.EditText[@text="Số điện thoại" or contains(@content-desc, "Phone")]';
  }

  private get loginButton() {
    return '//*[@text="Đăng nhập"]';
  }

  private get registerButton() {
    return '//*[@text="Đăng ký"]';
  }

  private get toggleRegisterLink() {
    return '//*[@text="Đăng ký ngay"]';
  }

  private get toggleLoginLink() {
    return '//*[@text="Đăng nhập"]';
  }

  private get showPasswordButton() {
    return '//android.view.ViewGroup[contains(@content-desc, "toggle-password")]';
  }

  private get googleLoginButton() {
    return '//*[@text="Google"]';
  }

  private get facebookLoginButton() {
    return '//*[@text="Facebook"]';
  }

  private get forgotPasswordLink() {
    return '//*[@text="Quên mật khẩu?"]';
  }

  private get demoCredentialsText() {
    return '//*[contains(@text, "Demo:")]';
  }

  // Actions
  async waitForAuthPage(): Promise<void> {
    await this.waitForElement(this.emailInput, 10000);
  }

  async enterEmail(email: string): Promise<void> {
    await this.clearAndSendKeys(this.emailInput, email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.clearAndSendKeys(this.passwordInput, password);
  }

  async enterName(name: string): Promise<void> {
    await this.clearAndSendKeys(this.nameInput, name);
  }

  async enterPhone(phone: string): Promise<void> {
    await this.clearAndSendKeys(this.phoneInput, phone);
  }

  async clickLoginButton(): Promise<void> {
    await this.hideKeyboard();
    await this.click(this.loginButton);
  }

  async clickRegisterButton(): Promise<void> {
    await this.hideKeyboard();
    await this.click(this.registerButton);
  }

  async toggleToRegister(): Promise<void> {
    await this.click(this.toggleRegisterLink);
  }

  async toggleToLogin(): Promise<void> {
    await this.click(this.toggleLoginLink);
  }

  async clickShowPassword(): Promise<void> {
    await this.click(this.showPasswordButton);
  }

  async loginWithCredentials(email: string, password: string): Promise<void> {
    await this.waitForAuthPage();
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async loginWithDefaultCredentials(): Promise<void> {
    await this.loginWithCredentials(
      this.testConfig.email,
      this.testConfig.password
    );
  }

  async registerWithCredentials(
    name: string,
    phone: string,
    email: string,
    password: string
  ): Promise<void> {
    await this.waitForAuthPage();
    await this.toggleToRegister();
    await this.enterName(name);
    await this.enterPhone(phone);
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickRegisterButton();
  }

  async verifyLoginPageDisplayed(): Promise<boolean> {
    return await this.isDisplayed(this.emailInput);
  }

  async verifyErrorMessage(message: string): Promise<boolean> {
    return await this.isTextDisplayed(message);
  }

  async isDemoCredentialsDisplayed(): Promise<boolean> {
    return await this.isDisplayed(this.demoCredentialsText);
  }
}

export default new AuthPage();