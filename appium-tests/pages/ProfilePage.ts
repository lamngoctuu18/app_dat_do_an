import BasePage from './BasePage';

class ProfilePage extends BasePage {
  // Selectors
  private get profileTitle() {
    return '//*[@text="Tài khoản"]';
  }

  private get settingsButton() {
    return '//android.view.ViewGroup[@content-desc="settings-button"]';
  }

  private get userName() {
    return '//android.widget.TextView[@content-desc="user-name"]';
  }

  private get userEmail() {
    return '//android.widget.TextView[@content-desc="user-email"]';
  }

  private get editProfileButton() {
    return '//android.view.ViewGroup[@content-desc="edit-profile-button"]';
  }

  // Menu items
  private menuItem(itemName: string) {
    return `//*[@text="${itemName}"]`;
  }

  private get addressMenuItem() {
    return this.menuItem('Địa chỉ giao hàng');
  }

  private get paymentMenuItem() {
    return this.menuItem('Phương thức thanh toán');
  }

  private get orderHistoryMenuItem() {
    return this.menuItem('Lịch sử đơn hàng');
  }

  private get favoritesMenuItem() {
    return this.menuItem('Yêu thích');
  }

  private get promoCodeMenuItem() {
    return this.menuItem('Mã giảm giá');
  }

  private get notificationsMenuItem() {
    return this.menuItem('Thông báo');
  }

  private get supportMenuItem() {
    return this.menuItem('Hỗ trợ khách hàng');
  }

  private get aboutMenuItem() {
    return this.menuItem('Về chúng tôi');
  }

  private get logoutMenuItem() {
    return this.menuItem('Đăng xuất');
  }

  // Stats
  private get orderCount() {
    return '//android.widget.TextView[@content-desc="order-count"]';
  }

  private get rating() {
    return '//android.widget.TextView[@content-desc="rating"]';
  }

  private get membershipLevel() {
    return '//android.widget.TextView[@content-desc="membership"]';
  }

  // Actions
  async waitForProfilePage(): Promise<void> {
    await this.waitForElement(this.profileTitle, 10000);
  }

  async verifyProfilePageDisplayed(): Promise<boolean> {
    return await this.isDisplayed(this.profileTitle);
  }

  async getUserName(): Promise<string> {
    return await this.getText(this.userName);
  }

  async getUserEmail(): Promise<string> {
    return await this.getText(this.userEmail);
  }

  async clickEditProfile(): Promise<void> {
    await this.click(this.editProfileButton);
  }

  async clickSettings(): Promise<void> {
    await this.click(this.settingsButton);
  }

  async clickMenuItem(menuItemName: string): Promise<void> {
    await this.scrollToElement(this.menuItem(menuItemName));
    await this.click(this.menuItem(menuItemName));
  }

  async clickLogout(): Promise<void> {
    await this.scrollToElement(this.logoutMenuItem);
    await this.click(this.logoutMenuItem);
  }

  async confirmLogout(): Promise<void> {
    await this.waitForPageLoad(500);
    await this.clickByText('Đăng xuất');
  }

  async cancelLogout(): Promise<void> {
    await this.waitForPageLoad(500);
    await this.clickByText('Hủy');
  }

  async getOrderCount(): Promise<string> {
    return await this.getText(this.orderCount);
  }

  async getRating(): Promise<string> {
    return await this.getText(this.rating);
  }

  async getMembershipLevel(): Promise<string> {
    return await this.getText(this.membershipLevel);
  }

  async verifyMenuItemsDisplayed(): Promise<boolean> {
    const menuItems = [
      'Địa chỉ giao hàng',
      'Phương thức thanh toán',
      'Lịch sử đơn hàng',
      'Yêu thích',
      'Mã giảm giá',
      'Thông báo',
      'Hỗ trợ khách hàng',
      'Về chúng tôi',
      'Đăng xuất',
    ];

    for (const item of menuItems) {
      await this.scrollToElement(this.menuItem(item));
      const isDisplayed = await this.isDisplayed(this.menuItem(item));
      if (!isDisplayed) {
        return false;
      }
    }

    return true;
  }
}

export default new ProfilePage();