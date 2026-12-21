import { test } from '@playwright/test';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert the balance is updated after the deposit', async ({ page }) => {
  /*
  Test:
  1. Open Wizard bank login for Customer
  2. Select "Hermoine Granger"
  3. Click [Login]
  4. Assert the "Balance : 5096" text is present
  5. Click [Deposit]
  6. Type amount 100
  7. Click [Deposit]
  8. Assert 'Deposit Successful' message is visible
  9. Assert the "Balance : 5196" text is present
  */
  const customerLoginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);

  await customerLoginPage.open();
  await customerLoginPage.selectCustomer('Hermoine Granger');
  await customerLoginPage.clickLoginButton();
  await accountPage.assertAccountLineContainsText('Balance : 5096');
  await accountPage.clickDepositButton();
  await accountPage.fillAmountInputField('100');
  await accountPage.clickDepositFormButton();
  await accountPage.assertDepositSuccessfulMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 5196');
});
