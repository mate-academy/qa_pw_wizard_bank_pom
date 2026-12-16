import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.rows = page.getByRole('row');
    this.lastRow = page.getByRole('row').last();
    this.searchCustomerField = page.getByPlaceholder('Search Customer');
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

  async fillSearchCustomerField(text) {
    await this.searchCustomerField.fill(text);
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

  async assertCustomerRowPresent(firstName, lastName) {
    const customerRow = this.rows
      .filter({ hasText: firstName })
      .filter({ hasText: lastName });

    await expect(customerRow).toBeVisible();
    await expect(customerRow).toHaveCount(1);
  }

  async assertNoOtherRowsPresent(firstName, lastName) {
    const customerRow = this.rows
      .filter({ hasText: firstName })
      .filter({ hasText: lastName });

    // 1 рядок заголовка + 1 рядок знайденого клієнта
    await expect(this.rows).toHaveCount(2);
    await expect(customerRow).toHaveCount(1);
  }
}

