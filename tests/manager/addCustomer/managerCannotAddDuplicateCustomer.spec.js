import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager cannot add the same customer twice', async ({ page }) => {
  /* 
  Test:
  1. Open Add Customer page.
  2. Add a customer.
  3. Add the customer with the same First Name, Last Name and Post Code again.
  4. Assert the alert says the customer may be duplicate.
  5. Open Customers page.
  6. Assert there is only one row with this customer.
  */
  const addCustomerPage = new AddCustomerPage(page);
  const customersListPage = new CustomersListPage(page);

  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const postCode = faker.location.zipCode();

  await addCustomerPage.open();
  await addCustomerPage.addCustomerAndGetAlertText(
    firstName,
    lastName,
    postCode,
  );
  const alertText = await addCustomerPage.addCustomerAndGetAlertText(
    firstName,
    lastName,
    postCode,
  );

  expect(alertText).toContain('Customer may be duplicate');

  await customersListPage.open();
  await customersListPage.fillSearchField(postCode);
  await customersListPage.assertRowsCountIs(1);
});
