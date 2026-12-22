import { expect } from '@playwright/test';

export class AddCustomerPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.getByPlaceholder("First Name");
    this.lastName = page.getByPlaceholder("Last Name");
    this.postCode = page.getByPlaceholder("Post Code");
    this.buttonAddCustomer = page.getByRole('form').getByRole('button', { name: 'Add Customer' });
    this.buttonCustomer = page.getByRole('button', { name: 'Customers' });
    this.lastCustomerRow = page.locator('tbody tr').last();
    this.lastCustomerAccountNumber = this.lastCustomerRow.locator('td').nth(3);
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/addCust',
    );
  }
  async fillFirstName(data) {
    await this.firstName.fill(data);
  }
  async fillLastName(data) {
    await this.lastName.fill(data);
  }
  async fillPostCode(data) {
    await this.postCode.fill(data);
  }
  async clickbuttonAddCustomer(){
    await this.buttonAddCustomer.click();
  }
  async reloadPage() {
    await this.page.reload();
  }
  async clickbuttonCustomer(){
    await this.buttonCustomer.click();
  }
  async containTextnewCustomer(text) {
    await expect(this.lastCustomerRow).toContainText(text);
  }
  async assertAccountNumberIsEmpty() {
    await expect(this.lastCustomerAccountNumber).toBeEmpty();
  }
  
}
