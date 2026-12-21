import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';

test('Assert new customer can login and sees the opened account', async ({
  page,
}) => {
  /*
  Test:
  1. Open Add Customer page.
  2. Add a new customer with faker data.
  3. Click [Open Account].
  4. Select the new customer and currency Pound.
  5. Click [Process].
  6. Open Wizard bank login for Customer.
  7. Select the new customer and click [Login].
  8. Assert the account has Balance 0 and Currency Pound.
  */
  const addCustomerPage = new AddCustomerPage(page);
  const managerMainPage = new BankManagerMainPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const customerLoginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);

  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const fullName = `${firstName} ${lastName}`;

  await addCustomerPage.open();
  await addCustomerPage.addNewCustomer(
    firstName,
    lastName,
    faker.location.zipCode(),
  );
  await managerMainPage.clickOpenAccountButton();
  await openAccountPage.selectCustomer(fullName);
  await openAccountPage.selectCurrency('Pound');
  await openAccountPage.clickProcessButton();
  await openAccountPage.reload();

  await customerLoginPage.open();
  await customerLoginPage.selectCustomer({ label: fullName });
  await customerLoginPage.clickLoginButton();
  await accountPage.assertAccountLineContainsText('Balance : 0');
  await accountPage.assertAccountLineContainsText('Currency : Pound');
});
