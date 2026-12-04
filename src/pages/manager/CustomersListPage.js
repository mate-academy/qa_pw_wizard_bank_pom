import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    // Пошук та рядки таблиці клієнтів
    this.searchInput = page.getByPlaceholder('Search Customer');
    this.rows = page.locator('table tbody tr');
  }

  async searchCustomer(query) {
    await this.searchInput.fill(query);
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  async deleteCustomerByName(firstName, lastName) {
    const row = this.rows.filter({ hasText: firstName }).filter({ hasText: lastName });
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async assertCustomerVisible(firstName, lastName) {
    const row = this.rows.filter({ hasText: firstName }).filter({ hasText: lastName });
    await expect(row.first()).toBeVisible();
  }

  async assertCustomerNotVisible(firstName, lastName) {
    const row = this.rows.filter({ hasText: firstName }).filter({ hasText: lastName });
    await expect(row).toHaveCount(0);
  }
}