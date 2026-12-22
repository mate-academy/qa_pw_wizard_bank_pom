import { expect } from '@playwright/test';

export class BankManagerMainPage {
  constructor(page) {
    this.page = page;
    this.buttonLogin = page.getByRole('button', { name: 'Bank Manager Login' });
    this.buttonCustomers = page.getByRole('button', {name: "Customers"})
    this.buttonAddCustomers = page.getByRole('button', {name: "Add Customer"})
    this.buttonOpenAccount = page.getByRole('button', {name: "Open Account"})
    
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/login');
  }

  async clickLogin() {
    await this.buttonLogin.click();
  }

  async visiblebuttonCustomers() {
    await expect(this.buttonCustomers).toBeVisible();
  }
  async visiblebuttonAddCustomers() {
    await expect(this.buttonAddCustomers).toBeVisible();
  }
  async visiblebuttonOpenAccount() {
    await expect(this.buttonOpenAccount).toBeVisible();
  }
}
