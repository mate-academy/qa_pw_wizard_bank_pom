import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert customer created by manager can log in and log out', async ({
  page,
}) => {
  /* 
  Test:
  1. Add a new customer as manager and open a Rupee account for them.
  2. Open the Customer Login page and select the new customer.
  3. Click [Login].
  4. Assert Balance is 0 and Currency is Rupee.
  5. Click [Logout].
  6. Wait for the Customer Login page URL.
  7. Assert the drop-down is visible with empty value.
  */
  const addCustomerPage = new AddCustomerPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const customerLoginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const fullName = `${firstName} ${lastName}`;

  await addCustomerPage.open();
  await addCustomerPage.addCustomer(
    firstName,
    lastName,
    faker.location.zipCode(),
  );
  await addCustomerPage.clickOpenAccountButton();
  await openAccountPage.selectCustomer(fullName);
  await openAccountPage.selectCurrency('Rupee');
  await openAccountPage.processAndGetAlertText();
  await customerLoginPage.open();
  await customerLoginPage.selectCustomer(fullName);
  await customerLoginPage.clickLoginButton();
  await accountPage.assertAccountLineContainsText('Balance : 0');
  await accountPage.assertAccountLineContainsText('Currency : Rupee');
  await accountPage.clickLogoutButton();
  await customerLoginPage.waitForOpened();
  await customerLoginPage.assertSelectCustomerDropdownIsVisible();
  await customerLoginPage.assertSelectCustomerDropdownContainsValue('');
});
