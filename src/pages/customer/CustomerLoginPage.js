import { expect } from '@playwright/test';

export class CustomerLoginPage {
  constructor(page) {
    this.page = page;
    this.customerDropDown = page.getByTestId('userSelect');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.yourNameLabel = page.getByText('Your Name :');
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/customer');
    await expect(this.yourNameLabel).toBeVisible();
  }

  async waitForOpened() {
    await this.page.waitForURL(
      '/angularJs-protractor/BankingProject/#/customer',
    );
  }

  async selectCustomer(customerName) {
    await expect(
      this.customerDropDown.getByRole('option', { name: customerName }),
    ).toBeAttached();
    await this.customerDropDown.selectOption({ label: customerName });
    await expect(this.loginButton).toBeVisible();
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async assertSelectCustomerDropdownIsVisible() {
    await expect(this.customerDropDown).toBeVisible();
  }

  async assertSelectCustomerDropdownContainsValue(value) {
    const currentOptionText = this.customerDropDown;
    await expect(currentOptionText).toHaveValue(value);
  }
}
