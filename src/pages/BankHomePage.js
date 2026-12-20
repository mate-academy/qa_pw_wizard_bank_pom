import { expect } from '@playwright/test';

export class BankHomePage {
  constructor(page) {
    this.page = page;
    this.customerLoginButton = page.getByRole('button', {
      name: 'Customer Login',
    });
    this.bankManagerLoginButton = page.getByRole('button', {
      name: 'Bank Manager Login',
    });
    this.homeButton = page.getByRole('button', { name: 'Home' });
    this.mainHeading = page.locator('.mainHeading');
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/login');
  }

  async waitForOpened() {
    await this.page.waitForURL('/angularJs-protractor/BankingProject/#/login');
  }

  async clickCustomerLoginButton() {
    await this.customerLoginButton.click();
  }

  async clickBankManagerLoginButton() {
    await this.bankManagerLoginButton.click();
  }

  async clickHomeButton() {
    await this.homeButton.click();
  }

  async assertMainHeadingHasText(text) {
    await expect(this.mainHeading).toHaveText(text);
  }

  async assertLoginButtonsAreVisible() {
    await expect(this.customerLoginButton).toBeVisible();
    await expect(this.bankManagerLoginButton).toBeVisible();
  }
}
