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

  async reload() {
    await this.page.reload();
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

  async assertAccountNumberNotEmpty() {
    await expect(this.lastRowAccountCell).not.toBeEmpty();
  }

  getCustomerRow(firstName, lastName) {
    return this.page
      .getByRole('row')
      .filter({ hasText: firstName })
      .filter({ hasText: lastName });
  }

  async clickDeleteButton(firstName, lastName) {
    await this.getCustomerRow(firstName, lastName)
      .getByRole('button', { name: 'Delete' })
      .click();
  }

  async assertCustomerRowNotPresent(firstName, lastName) {
    await expect(this.getCustomerRow(firstName, lastName)).toHaveCount(0);
  }

}
