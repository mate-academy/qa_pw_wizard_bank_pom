import { test } from '@playwright/test';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager cannot add customer with empty form', async ({ page }) => {
  /* 
  Test:
  1. Open Add Customer page.
  2. Click [Add Customer] without filling the fields.
  3. Assert the First Name field is reported as required (browser validation).
  4. Open Customers page.
  5. Assert the table still has the 5 default customers.
  */
  const addCustomerPage = new AddCustomerPage(page);
  const customersListPage = new CustomersListPage(page);

  await addCustomerPage.open();
  await addCustomerPage.clickAddCustomerFormButton();
  await addCustomerPage.assertFirstNameFieldIsInvalid();
  await addCustomerPage.clickCustomersButton();
  await customersListPage.assertRowsCountIs(5);
});
