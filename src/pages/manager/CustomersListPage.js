import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.newCustomer = page.locator(".ng-scope").last();
    this.deleteCustomerButton = this.newCustomer.getByRole('button', {name: "Delete"});
    this.search = page.getByPlaceholder('Search Customer');
    this.customerRows = page.locator('tbody tr');
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async deleteCustomer(customerName) {
    const customerRow = this.page.locator('tbody tr', { hasText: customerName });
    await customerRow.getByRole('button', { name: 'Delete' }).click();
  }

  async reloadPage() {
    await this.page.reload();
  }

  async notContainTextNewCustomer(text) {
    await expect(this.newCustomer).not.toContainText(text);
  }
  async fillsearch(data){
    await this.search.fill(data);
  }
  async assertCustomerRowPresent(text) {
    await expect(this.customerRows).toContainText(text);
  }

  async assertOnlyOneRowPresent() {
    await expect(this.customerRows).toHaveCount(1);
  }
}
