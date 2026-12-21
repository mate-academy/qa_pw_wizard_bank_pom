import { expect } from '@playwright/test';

export class BankManagerMainPage {
  constructor(page) {
    this.page = page;
    // The navigation buttons are rendered before the page content,
    // so .first() always points to the navigation button
    // (the Add Customer page also has a submit button with the same name).
    this.addCustomerButton = page
      .getByRole('button', { name: 'Add Customer', exact: true })
      .first();
    this.openAccountButton = page.getByRole('button', {
      name: 'Open Account',
      exact: true,
    });
    this.customersButton = page.getByRole('button', {
      name: 'Customers',
      exact: true,
    });
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager');
  }

  async clickAddCustomerButton() {
    await this.addCustomerButton.click();
  }

  async clickOpenAccountButton() {
    await this.openAccountButton.click();
  }

  async clickCustomersButton() {
    await this.customersButton.click();
  }

  async assertAddCustomerButtonIsVisible() {
    await expect(this.addCustomerButton).toBeVisible();
  }

  async assertOpenAccountButtonIsVisible() {
    await expect(this.openAccountButton).toBeVisible();
  }

  async assertCustomersButtonIsVisible() {
    await expect(this.customersButton).toBeVisible();
  }
}
