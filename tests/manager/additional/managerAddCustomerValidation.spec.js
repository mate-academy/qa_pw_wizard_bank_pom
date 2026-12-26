import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

const DEFAULT_CUSTOMERS_COUNT = 5;

test.describe('Add Customer form validation', () => {
  let addCustomerPage;
  let customersListPage;

  test.beforeEach(async ({ page }) => {
    addCustomerPage = new AddCustomerPage(page);
    customersListPage = new CustomersListPage(page);
    await addCustomerPage.open();
  });

  test('Assert customer is not added with empty First Name', async () => {
    await addCustomerPage.fillLastNameField(faker.person.lastName());
    await addCustomerPage.fillPostCodeField(faker.location.zipCode());
    await addCustomerPage.clickAddCustomerFormButton();
    await addCustomerPage.clickCustomersButton();
    await customersListPage.assertRowsCount(DEFAULT_CUSTOMERS_COUNT);
  });

  test('Assert customer is not added with empty Last Name', async () => {
    await addCustomerPage.fillFirstNameField(faker.person.firstName());
    await addCustomerPage.fillPostCodeField(faker.location.zipCode());
    await addCustomerPage.clickAddCustomerFormButton();
    await addCustomerPage.clickCustomersButton();
    await customersListPage.assertRowsCount(DEFAULT_CUSTOMERS_COUNT);
  });

  test('Assert customer is not added with empty Post Code', async () => {
    await addCustomerPage.fillFirstNameField(faker.person.firstName());
    await addCustomerPage.fillLastNameField(faker.person.lastName());
    await addCustomerPage.clickAddCustomerFormButton();
    await addCustomerPage.clickCustomersButton();
    await customersListPage.assertRowsCount(DEFAULT_CUSTOMERS_COUNT);
  });
});
