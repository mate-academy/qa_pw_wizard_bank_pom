import { expect } from '@playwright/test';

export class AddCustomerPage {
  constructor(page) {
    this.page = page;
    this.firstNameField = page.getByPlaceholder('First Name');
    this.lastNameField = page.getByPlaceholder('Last Name');
    this.postCodeField = page.getByPlaceholder('Post Code');
    this.addCustomerFormButton = page.locator('button[type="submit"]');
    this.customersButton = page.getByRole('button', { name: 'Customers' });
    this.openAccountButton = page.getByRole('button', { name: 'Open Account' });
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/addCust',
    );
  }

  async reload() {
    await this.page.reload();
  }

  async fillFirstNameField(firstName) {
    await this.firstNameField.fill(firstName);
  }

  async fillLastNameField(lastName) {
    await this.lastNameField.fill(lastName);
  }

  async fillPostCodeField(postCode) {
    await this.postCodeField.fill(postCode);
  }

  async clickAddCustomerFormButton() {
    await this.addCustomerFormButton.click();
  }

  async clickAddCustomerFormButtonAndGetAlertText() {
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });
    await this.addCustomerFormButton.click();
    await expect.poll(() => message).not.toBe('');
    return message;
  }

  async addCustomer(firstName, lastName, postCode) {
    await this.fillFirstNameField(firstName);
    await this.fillLastNameField(lastName);
    await this.fillPostCodeField(postCode);
    await this.clickAddCustomerFormButton();
  }

  async clickCustomersButton() {
    await this.customersButton.click();
  }

  async clickOpenAccountButton() {
    await this.openAccountButton.click();
  }

  async assertFirstNameFieldIsEmpty() {
    await expect(this.firstNameField).toHaveValue('');
  }

  async assertLastNameFieldIsEmpty() {
    await expect(this.lastNameField).toHaveValue('');
  }

  async assertPostCodeFieldIsEmpty() {
    await expect(this.postCodeField).toHaveValue('');
  }
}
