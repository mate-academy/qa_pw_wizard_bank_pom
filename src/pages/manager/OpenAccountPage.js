import { expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(page) {
    this.page = page;
    this.customerDropDown = page.locator('#userSelect');
    this.currencyDropDown = page.locator('#currency');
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
    await this.currencyDropDown.selectOption({ label: currency });
  }

  async clickProcessButton() {
    await this.processButton.click();
  }

  async clickProcessButtonAndGetAlertText() {
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });
    await this.processButton.click();
    await expect.poll(() => message).not.toBe('');
    return message;
  }

  async clickCustomersButton() {
    await this.customersButton.click();
  }

  async assertCurrencyDropDownHasValue(value) {
    await expect(this.currencyDropDown).toHaveValue(value);
  }

  async assertCustomerDropDownContainsOption(customerName) {
    await expect(this.customerDropDown).toContainText(customerName);
  }
}
