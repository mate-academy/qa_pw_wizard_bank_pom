import { test, expect } from '@playwright/test';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert opened account is shown to the customer', async ({ page }) => {
  /*
  1. Open the Open Account page.
  2. Select "Ron Weasly" and currency Pound, click [Process].
  3. Assert alert text contains the new account number 1016.
  4. Login as Ron Weasly and select account 1016.
  5. Assert account line has Account Number 1016, Balance 0, Currency Pound.
  */
  const openAccountPage = new OpenAccountPage(page);
  const customerLoginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);

  await openAccountPage.open();
  await openAccountPage.selectCustomer('Ron Weasly');
  await openAccountPage.selectCurrency('Pound');
  const alertText = await openAccountPage.clickProcessButtonAndGetAlertText();
  expect(alertText).toContain('Account created successfully with account Number :');
  const accountNumber = alertText.split(':')[1].trim();

  await customerLoginPage.open();
  await customerLoginPage.reload();
  await customerLoginPage.selectCustomer('Ron Weasly');
  await customerLoginPage.clickLoginButton();
  await accountPage.selectAccount(accountNumber);
  await accountPage.assertAccountLineContainsText(`Account Number : ${accountNumber}`);
  await accountPage.assertAccountLineContainsText('Balance : 0');
  await accountPage.assertAccountLineContainsText('Currency : Pound');
});
