import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.searchField = page.getByPlaceholder('Search Customer');
    this.tableRows = page.locator('table tbody tr');
    this.lastRow = this.tableRows.last();
    this.firstNameHeaderLink = page.getByRole('link', { name: 'First Name' });
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async reload() {
    await this.page.reload();
  }

  rowWithText(text) {
    return this.tableRows.filter({ hasText: text });
  }

  cell(row, index) {
    return row.getByRole('cell').nth(index);
  }

  async fillSearchField(text) {
    await this.searchField.fill(text);
  }

  async clickDeleteButtonInRowWithText(text) {
    await this.rowWithText(text)
      .getByRole('button', { name: 'Delete' })
      .click();
  }

  async clickFirstNameHeader() {
    await this.firstNameHeaderLink.click();
  }

  async assertLastRowFirstNameIs(firstName) {
    await expect(this.cell(this.lastRow, 0)).toHaveText(firstName);
  }

  async assertLastRowLastNameIs(lastName) {
    await expect(this.cell(this.lastRow, 1)).toHaveText(lastName);
  }

  async assertLastRowPostCodeIs(postCode) {
    await expect(this.cell(this.lastRow, 2)).toHaveText(postCode);
  }

  async assertLastRowAccountNumberIsEmpty() {
    await expect(this.cell(this.lastRow, 3)).toHaveText('');
  }

  async assertLastRowAccountNumberIsNotEmpty() {
    await expect(this.cell(this.lastRow, 3)).toHaveText(/\d+/);
  }

  async assertRowWithTextIsVisible(text) {
    await expect(this.rowWithText(text)).toBeVisible();
  }

  async assertRowWithTextIsHidden(text) {
    await expect(this.rowWithText(text)).toBeHidden();
  }

  async assertRowsCountIs(count) {
    await expect(this.tableRows).toHaveCount(count);
  }

  async assertFirstNamesColumnIs(names) {
    await expect(this.tableRows.locator('td:first-child')).toHaveText(names);
  }
}
