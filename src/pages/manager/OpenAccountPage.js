import { expect } from '@playwright/test';

export class AddCustomerPages {
  constructor(page) {
    this.page = page;
    this.currency = page.locator("#currency");
    this.userSelect = page.locator("#userSelect");
    this.buttonOpenAcount = page.getByRole('button', { name: 'Open Account' });
    this.buttonProcess = page.getByRole('button', { name: 'Process' });
    this.buttonCustomers = page.getByRole('button', { name: 'Customers' });
    this.lastCustomerRow = page.locator('tbody tr').last();
    this.lastCustomerAccountNumber = this.lastCustomerRow.locator('td').nth(3);

  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/openAccount',
    );
  }

  async selectcurrency(currencyValue){
    await this.currency.selectOption(currencyValue);
  }
  async selectuserSelect(value){
    await this.userSelect.selectOption(value);
  }

  async assertCurrencyValue(currencyName) {
    await expect(this.currency).toHaveValue(currencyName);
  }
  async clickbuttonOpenAccount(){
    await this.buttonOpenAcount.click()
  } 

  async clickbuttonProcess(){
    await this.buttonProcess.click()
  }

  async reloadPage() {
    await this.page.reload();
  }

  async clickbuttonCustomers(){
    await this.buttonCustomers.click()
  } 
  getCustomerRow(customerName) {
    return this.page.locator('tbody tr', { hasText: customerName });
  }

  getCustomerAccountNumber(customerName) {
    return this.getCustomerRow(customerName).locator('td').nth(3);
  }

  async assertAccountNumberForCustomer(customerName) {
    await expect(this.getCustomerAccountNumber(customerName)).not.toBeEmpty();
  }

}
