import { test, expect } from '@playwright/test';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert opened account number appears in the customers list', async ({
  page,
}) => {
  /* 
  Test:
  1. Open the Open Account page.
  2. Select "Ron Weasly" and currency Pound.
  3. Click [Process].
  4. Assert the alert says "Account created successfully with account Number :<number>".
  5. Open Customers page.
  6. Assert the Ron Weasly row contains the new account number.
  */
  const openAccountPage = new OpenAccountPage(page);
  const customersListPage = new CustomersListPage(page);

  await openAccountPage.open();
  await openAccountPage.selectCustomer('Ron Weasly');
  await openAccountPage.selectCurrency('Pound');
  const alertText = await openAccountPage.processAndGetAlertText();

  expect(alertText).toMatch(
    /^Account created successfully with account Number :\d+$/,
  );
  const accountNumber = alertText.split(':').pop();

  await customersListPage.open();
  await customersListPage.fillSearchField('Weasly');
  await customersListPage.assertRowWithTextIsVisible(accountNumber);
});
