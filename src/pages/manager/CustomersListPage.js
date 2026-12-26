import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.searchField = page.getByPlaceholder('Search Customer');
    this.tableRows = page.locator('tbody tr');
    this.lastRow = this.tableRows.last();
    this.firstRow = this.tableRows.first();
    this.firstNameHeaderLink = page.getByRole('link', { name: 'First Name' });
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async reload() {
    await this.page.reload();
  }

  customerRow(name) {
    return this.tableRows.filter({ hasText: name });
  }

  async fillSearchField(text) {
    await this.searchField.fill(text);
  }

  async clickDeleteButtonForCustomer(name) {
    await this.customerRow(name).getByRole('button', { name: 'Delete' }).click();
  }

  async clickFirstNameHeader() {
    await this.firstNameHeaderLink.click();
  }

  async assertLastRowFirstNameContainsText(text) {
    await expect(this.lastRow.getByRole('cell').nth(0)).toContainText(text);
  }

  async assertLastRowLastNameContainsText(text) {
    await expect(this.lastRow.getByRole('cell').nth(1)).toContainText(text);
  }

  async assertLastRowPostCodeContainsText(text) {
    await expect(this.lastRow.getByRole('cell').nth(2)).toContainText(text);
  }

  async assertLastRowAccountNumberIsEmpty() {
    await expect(this.lastRow.getByRole('cell').nth(3)).toHaveText('');
  }

  async assertLastRowAccountNumberIsNotEmpty() {
    await expect(this.lastRow.getByRole('cell').nth(3)).not.toHaveText('');
  }

  async assertFirstRowFirstNameContainsText(text) {
    await expect(this.firstRow.getByRole('cell').nth(0)).toContainText(text);
  }

  async assertCustomerRowIsVisible(name) {
    await expect(this.customerRow(name)).toBeVisible();
  }

  async assertCustomerRowIsHidden(name) {
    await expect(this.customerRow(name)).toBeHidden();
  }

  async assertRowsCount(count) {
    await expect(this.tableRows).toHaveCount(count);
  }
}
