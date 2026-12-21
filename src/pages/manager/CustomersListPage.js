import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search Customer');
    // The table header uses <td> cells (not <th>), so the role is "cell"
    this.tableHeaderCells = page.getByRole('row').first().getByRole('cell');
    this.tableRows = page.locator('tbody tr');
    this.lastRow = this.tableRows.last();
    this.lastRowFirstNameCell = this.lastRow.getByRole('cell').nth(0);
    this.lastRowLastNameCell = this.lastRow.getByRole('cell').nth(1);
    this.lastRowPostalCodeCell = this.lastRow.getByRole('cell').nth(2);
    this.lastRowAccountNumberCell = this.lastRow.getByRole('cell').nth(3);
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async reload() {
    await this.page.reload();
  }

  getRowByCustomerName(firstName, lastName) {
    return this.tableRows
      .filter({ hasText: firstName })
      .filter({ hasText: lastName });
  }

  async fillSearchField(text) {
    await this.searchInput.fill(text);
  }

  async clickDeleteButtonForCustomer(firstName, lastName) {
    await this.getRowByCustomerName(firstName, lastName)
      .getByRole('button', { name: 'Delete' })
      .click();
  }

  async assertLastRowFirstNameContainsText(firstName) {
    await expect(this.lastRowFirstNameCell).toContainText(firstName);
  }

  async assertLastRowLastNameContainsText(lastName) {
    await expect(this.lastRowLastNameCell).toContainText(lastName);
  }

  async assertLastRowPostalCodeContainsText(postalCode) {
    await expect(this.lastRowPostalCodeCell).toContainText(postalCode);
  }

  async assertLastRowAccountNumberIsEmpty() {
    await expect(this.lastRowAccountNumberCell).toHaveText('');
  }

  async assertLastRowAccountNumberIsNotEmpty() {
    await expect(this.lastRowAccountNumberCell).not.toHaveText('');
  }

  async assertCustomerRowIsVisible(firstName, lastName) {
    await expect(this.getRowByCustomerName(firstName, lastName)).toBeVisible();
  }

  async assertCustomerRowIsNotPresent(firstName, lastName) {
    await expect(this.getRowByCustomerName(firstName, lastName)).toHaveCount(0);
  }

  async assertTableHasRowsCount(count) {
    await expect(this.tableRows).toHaveCount(count);
  }

  async assertHeaderCellContainsText(index, text) {
    await expect(this.tableHeaderCells.nth(index)).toContainText(text);
  }
}
