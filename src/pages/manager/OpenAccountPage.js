import { expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(page) {
    this.page = page;
    this.customerDropDown = page.getByTestId('userSelect');
    this.currencyDropDown = page.getByTestId('currency');
    this.processButton = page.getByRole('button', { name: 'Process' });
    this.customersButton = page.getByRole('button', { name: 'Customers' });
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/openAccount',
    );
  }

  async reload() {
    await this.page.reload();
  }

  async selectCustomer(customerName) {
    await this.customerDropDown.selectOption({ label: customerName });
  }

  async selectCurrency(currency) {
    await this.currencyDropDown.selectOption(currency);
  }

  async clickProcessButton() {
    await this.processButton.click();
  }

  async processAndGetAlertText() {
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });
    await this.clickProcessButton();
    await expect.poll(() => message).not.toBe('');
    return message;
  }

  async clickCustomersButton() {
    await this.customersButton.click();
  }

  async assertCurrencyDropDownHasValue(currency) {
    await expect(this.currencyDropDown).toHaveValue(currency);
  }

  async assertCustomerDropDownContainsOption(customerName) {
    const customerOption = this.customerDropDown.getByRole('option', {
      name: customerName,
      exact: true,
    });
    await expect(customerOption).toHaveCount(1);
  }
}
