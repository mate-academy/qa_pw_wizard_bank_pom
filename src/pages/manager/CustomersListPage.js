import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.searchField = page.getByPlaceholder('Search Customer');
    this.rows = page.locator('tbody tr');
    this.lastRow = this.rows.last();
    this.lastRowFirstName = this.lastRow.getByRole('cell').nth(0);
    this.lastRowLastName = this.lastRow.getByRole('cell').nth(1);
    this.lastRowPostCode = this.lastRow.getByRole('cell').nth(2);
    this.lastRowAccountNumber = this.lastRow.getByRole('cell').nth(3);
    this.firstNameCells = page.locator('tbody tr td:nth-child(1)');
    this.firstNameHeader = page.getByRole('link', { name: 'First Name' });
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async reload() {
    await this.page.reload();
  }

  rowByCustomer(firstName, lastName) {
    return this.rows
      .filter({ has: this.page.getByText(firstName, { exact: true }) })
      .filter({ has: this.page.getByText(lastName, { exact: true }) });
  }

  async search(text) {
    await this.searchField.fill(text);
  }

  async clickDeleteButtonFor(firstName, lastName) {
    await this.rowByCustomer(firstName, lastName)
      .getByRole('button', { name: 'Delete' })
      .click();
  }

  async clickFirstNameHeader() {
    await this.firstNameHeader.click();
  }

  async assertLastRowFirstName(firstName) {
    await expect(this.lastRowFirstName).toHaveText(firstName);
  }

  async assertLastRowLastName(lastName) {
    await expect(this.lastRowLastName).toHaveText(lastName);
  }

  async assertLastRowPostCode(postCode) {
    await expect(this.lastRowPostCode).toHaveText(postCode);
  }

  async assertLastRowHasNoAccountNumber() {
    await expect(this.lastRowAccountNumber).toHaveText('');
  }

  async assertLastRowHasAccountNumber() {
    await expect(this.lastRowAccountNumber).toHaveText(/\d+/);
  }

  async assertCustomerRowIsVisible(firstName, lastName) {
    await expect(this.rowByCustomer(firstName, lastName)).toBeVisible();
  }

  async assertCustomerRowIsNotPresent(firstName, lastName) {
    await expect(this.rowByCustomer(firstName, lastName)).toHaveCount(0);
  }

  async assertRowsCount(count) {
    await expect(this.rows).toHaveCount(count);
  }

  async assertFirstNamesAreSorted(direction) {
    await expect(async () => {
      const names = await this.firstNameCells.allInnerTexts();
      const sorted = [...names].sort((a, b) => a.localeCompare(b));

      if (direction === 'desc') {
        sorted.reverse();
      }

      expect(names.length).toBeGreaterThan(1);
      expect(names).toEqual(sorted);
    }).toPass();
  }
}
