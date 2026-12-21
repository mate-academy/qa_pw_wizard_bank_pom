import { test } from '@playwright/test';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert the customers table has correct headers', async ({ page }) => {
  /*
  Test:
  1. Open Customers page.
  2. Assert the 1st column header contains "First Name"
  3. Assert the 2nd column header contains "Last Name"
  4. Assert the 3rd column header contains "Post Code"
  5. Assert the 4th column header contains "Account Number"
  6. Assert the 5th column header contains "Delete Customer"
  7. Assert the table contains 5 default customers.
  */
  const customersListPage = new CustomersListPage(page);

  await customersListPage.open();
  await customersListPage.assertHeaderCellContainsText(0, 'First Name');
  await customersListPage.assertHeaderCellContainsText(1, 'Last Name');
  await customersListPage.assertHeaderCellContainsText(2, 'Post Code');
  await customersListPage.assertHeaderCellContainsText(3, 'Account Number');
  await customersListPage.assertHeaderCellContainsText(4, 'Delete Customer');
  await customersListPage.assertTableHasRowsCount(5);
});
