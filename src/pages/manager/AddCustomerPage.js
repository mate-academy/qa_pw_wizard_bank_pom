import { expect } from '@playwright/test';

export class AddCustomerPage {
  constructor(page) {
    this.page = page;
    this.firstNameField = page.getByPlaceholder('First Name');
    this.lastNameField = page.getByPlaceholder('Last Name');
    this.postCodeField = page.getByPlaceholder('Post Code');
    this.addCustomerFormButton = page.getByRole('form').getByRole('button', {
      name: 'Add Customer',
    });
    this.customersButton = page.getByRole('button', { name: 'Customers' });
    this.openAccountButton = page.getByRole('button', {
      name: 'Open Account',
    });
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

  async addCustomer(firstName, lastName, postCode) {
    await this.fillFirstNameField(firstName);
    await this.fillLastNameField(lastName);
    await this.fillPostCodeField(postCode);
    await this.clickAddCustomerFormButton();
  }

  async addCustomerAndGetAlertText(firstName, lastName, postCode) {
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });
    await this.addCustomer(firstName, lastName, postCode);
    await expect.poll(() => message).not.toBe('');
    return message;
  }

  async clickCustomersButton() {
    await this.customersButton.click();
  }

  async clickOpenAccountButton() {
    await this.openAccountButton.click();
  }

  async assertFirstNameFieldIsInvalid() {
    const isValueMissing = await this.firstNameField.evaluate(
      (input) => input.validity.valueMissing,
    );
    expect(isValueMissing).toBe(true);
  }
}
