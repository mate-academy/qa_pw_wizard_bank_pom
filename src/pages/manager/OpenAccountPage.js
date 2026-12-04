import { expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(page) {
    this.page = page;
    // Селекти клієнта та валюти
    this.customerSelect = page.locator('#userSelect');
    this.currencySelect = page.locator('#currency');
    this.processButton = page.getByRole('button', { name: 'Process' });
  }

  async selectCustomer(fullName) {
    await this.customerSelect.selectOption({ label: fullName });
  }

  async selectCurrency(currency) {
    await this.currencySelect.selectOption(currency);
  }

  async clickProcessButton() {
    await this.processButton.click();
  }

  async openAccount(fullName, currency) {
    await this.selectCustomer(fullName);
    await this.selectCurrency(currency);
    await this.clickProcessButton();
  }

  async assertSelectedCurrency(currency) {
    await expect(this.currencySelect).toHaveValue(currency);
  }
}