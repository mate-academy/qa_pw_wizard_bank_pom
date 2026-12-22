import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPages } from '../../../src/pages/manager/OpenAccountPage';

test('Assert manager can choose currencies for account', async ({ page }) => {
  const addCustomerPage = new AddCustomerPages(page);
  /* 
  Test:
  1. Open the Open account page 
    https://www.globalsqa.com/angularJs-protractor/BankingProject/#/manager/openAccount
  2. Select currency Dollar
  3. Assert the drop-dwon has value Dollar
  4. Select currency Pound
  5. Assert the drop-dwon has value Pound
  6. Select currency Rupee
  7. Assert the drop-dwon has value Rupee
  */
  await addCustomerPage.open();

  await addCustomerPage.selectcurrency('Dollar');
  await addCustomerPage.assertCurrencyValue('Dollar');

  await addCustomerPage.selectcurrency('Pound');
  await addCustomerPage.assertCurrencyValue('Pound');

  await addCustomerPage.selectcurrency('Rupee');
  await addCustomerPage.assertCurrencyValue('Rupee');
});