import { test } from '@playwright/test';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager can sort customers by First Name', async ({ page }) => {
  /* 
  Test:
  1. Open Customers page.
  2. Click the "First Name" column header.
  3. Assert the names go in reverse alphabetical order.
  4. Click the header again.
  5. Assert the names go in alphabetical order.
  */
  const customersListPage = new CustomersListPage(page);
  const names = ['Albus', 'Harry', 'Hermoine', 'Neville', 'Ron'];

  await customersListPage.open();
  await customersListPage.clickFirstNameHeader();
  await customersListPage.assertFirstNamesColumnIs([...names].reverse());
  await customersListPage.clickFirstNameHeader();
  await customersListPage.assertFirstNamesColumnIs(names);
});
