import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.lastRow = page.getByRole('row').last();
    this.lastRowFirstNameCell = this.lastRow.getByRole('cell').nth(0);
    this.lastRowLastNameCell = this.lastRow.getByRole('cell').nth(1);
    this.lastRowPostCodeCell = this.lastRow.getByRole('cell').nth(2);
    this.lastRowAccountCell = this.lastRow.getByRole('cell').nth(3);
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async assertLastCustomerFirstName(text) {
    await expect(this.lastRowFirstNameCell).toContainText(text);
  }

  async assertLastCustomerLastName(text) {
    await expect(this.lastRowLastNameCell).toContainText(text);
  }

  async assertLastCustomerPostCode(text) {
    await expect(this.lastRowPostCodeCell).toContainText(text);
  }

  async assertNoAccountNumberInLastRow() {
    await expect(this.lastRowAccountCell).toHaveText('');
  }
}
