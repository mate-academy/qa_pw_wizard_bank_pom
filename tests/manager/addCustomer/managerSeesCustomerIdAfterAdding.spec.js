import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';

test('Assert manager sees the success alert with customer id', async ({
  page,
}) => {
  /* 
  Test:
  1. Open Add Customer page.
  2. Fill First Name, Last Name, Post Code.
  3. Click [Add Customer].
  4. Assert the alert says "Customer added successfully with customer id :<number>".
  */
  const addCustomerPage = new AddCustomerPage(page);

  await addCustomerPage.open();
  const alertText = await addCustomerPage.addCustomerAndGetAlertText(
    faker.person.firstName(),
    faker.person.lastName(),
    faker.location.zipCode(),
  );

  expect(alertText).toMatch(
    /^Customer added successfully with customer id :\d+$/,
  );
});
