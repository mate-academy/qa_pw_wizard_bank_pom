import { test } from '@playwright/test';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert customer is logged out after clicking Logout', async ({
  page,
}) => {
  /*
  Test:
  1. Open Wizard bank login for Customer
  2. Select "Harry Potter"
  3. Click [Login]
  4. Assert the account page is open (Account Number text is present)
  5. Click [Logout]
  6. Wait for the customer login page URL
  7. Assert the customer drop-down is visible with empty value
  8. Assert the [Logout] button is hidden
  */
  const customerLoginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);

  await customerLoginPage.open();
  await customerLoginPage.selectCustomer('Harry Potter');
  await customerLoginPage.clickLoginButton();
  await accountPage.assertAccountLineContainsText('Account Number');
  await accountPage.clickLogoutButton();
  await customerLoginPage.waitForOpened();
  await customerLoginPage.assertSelectCustomerDropdownIsVisible();
  await customerLoginPage.assertSelectCustomerDropdownContainsValue('');
  await accountPage.assertLogoutButtonIsHidden();
});
