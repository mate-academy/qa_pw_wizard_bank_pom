import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';

test('Assert new customer is offered on the Open Account page', async ({
  page,
}) => {
  /* 
  Test:
  1. Open Add Customer page and add a customer.
  2. Click [Open Account].
  3. Assert the Customer drop-down contains the new customer's full name.
  */
  const addCustomerPage = new AddCustomerPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const fullName = `${faker.person.firstName()} ${faker.person.lastName()}`;

  await addCustomerPage.open();
  await addCustomerPage.addCustomer(
    ...fullName.split(' '),
    faker.location.zipCode(),
  );
  await addCustomerPage.clickOpenAccountButton();
  await openAccountPage.assertCustomerDropDownContainsOption(fullName);
});
