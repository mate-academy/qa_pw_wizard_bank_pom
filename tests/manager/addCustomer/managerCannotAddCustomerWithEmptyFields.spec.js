import { test } from '@playwright/test';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager cannot add customer with empty fields', async ({
  page,
}) => {
  /*
  Test:
  1. Open add customer page by link
  2. Leave all the fields empty.
  3. Click [Add Customer].
  4. Assert the page is still Add Customer.
  5. Click [Customers] button.
  6. Assert the table contains only 5 default customers.
  */
  const addCustomerPage = new AddCustomerPage(page);
  const managerMainPage = new BankManagerMainPage(page);
  const customersListPage = new CustomersListPage(page);

  await addCustomerPage.open();
  await addCustomerPage.clickAddCustomerSubmitButton();
  await addCustomerPage.assertPageIsOpened();
  await managerMainPage.clickCustomersButton();
  await customersListPage.assertTableHasRowsCount(5);
});
