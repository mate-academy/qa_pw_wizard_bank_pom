import { expect } from '@playwright/test';

export class AddCustomerPage {
  constructor(page) {
    this.page = page;
    this.firstNameField = page.getByPlaceholder('First Name');
    this.lastNameField = page.getByPlaceholder('Last Name');
    this.postCodeField = page.getByPlaceholder('Post Code');
    this.addCustomerFormButton = page
      .locator('form')
      .getByRole('button', { name: 'Add Customer' });
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/addCust',
    );
  }

  async reload() {
    await this.page.reload();
  }

  async fillFirstName(firstName) {
    await this.firstNameField.fill(firstName);
  }

  async fillLastName(lastName) {
    await this.lastNameField.fill(lastName);
  }

  async fillPostCode(postCode) {
    await this.postCodeField.fill(postCode);
  }

  async clickAddCustomerFormButton() {
    await this.addCustomerFormButton.click();
  }

  async addCustomer(firstName, lastName, postCode) {
    await this.fillFirstName(firstName);
    await this.fillLastName(lastName);
    await this.fillPostCode(postCode);
    await this.clickAddCustomerFormButton();
  }

  async assertFieldIsInvalid(field) {
    await expect(field.and(this.page.locator(':invalid'))).toBeVisible();
  }
}
