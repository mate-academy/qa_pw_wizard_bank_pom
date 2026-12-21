import { test } from '@playwright/test';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert the customer can withdraw money with enough balance', async ({
  page,
}) => {
  /*
  Test:
  1. Open Wizard bank login for Customer
  2. Select "Harry Potter" (empty balance by default)
  3. Click [Login]
  4. Click [Deposit]
  5. Type amount 100
  6. Click [Deposit]
  7. Assert 'Deposit Successful' message is visible
  8. Assert the "Balance : 100" text is present
  9. Click [Withdrawl]
  10. Type amount 40
  11. Click [Withdraw]
  12. Assert 'Transaction successful' message is visible
  13. Assert the "Balance : 60" text is present
  */
  const customerLoginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);

  await customerLoginPage.open();
  await customerLoginPage.selectCustomer('Harry Potter');
  await customerLoginPage.clickLoginButton();
  await accountPage.clickDepositButton();
  await accountPage.fillAmountInputField('100');
  await accountPage.clickDepositFormButton();
  await accountPage.assertDepositSuccessfulMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 100');
  await accountPage.clickWithdrawlButton();
  await accountPage.assertWithdrawFormIsVisible();
  await accountPage.fillAmountInputField('40');
  await accountPage.clickWithdrawlFormButton();
  await accountPage.assertWithdrawSuccessfulMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 60');
});
