import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert the table is empty if no customer matches the search', async ({
  page,
}) => {
  /*
  Test:
  1. Open Customers page.
  2. Fill the search field with a random text that matches no customer.
  3. Assert no rows are present in the table.
  */
  const customersListPage = new CustomersListPage(page);

  await customersListPage.open();
  await customersListPage.fillSearchField(faker.string.alpha(20));
  await customersListPage.assertTableHasRowsCount(0);
});
