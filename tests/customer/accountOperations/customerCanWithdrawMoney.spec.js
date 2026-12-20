import { test } from '@playwright/test';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert the customer can withdraw money within the balance', async ({
  page,
}) => {
  /* 
  Test:
  1. Open Wizard bank login for Customer.
  2. Select "Harry Potter" (balance 0) and click [Login].
  3. Click [Deposit], fill 100, click [Deposit].
  4. Click [Withdrawl], fill 40, click [Withdraw].
  5. Assert "Transaction successful" message is visible.
  6. Assert Balance is 60.

  Note: the Transactions list is not checked here. After a deposit and a
  withdrawal in one session the app stores both transactions in localStorage,
  but the Transactions table stays empty, even after a reload (app defect).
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
  await accountPage.clickWithdrawlButton();
  await accountPage.fillAmountInputField('40');
  await accountPage.clickWithdrawlFormButton();
  await accountPage.assertWithdrawSuccessfulMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 60');
});
