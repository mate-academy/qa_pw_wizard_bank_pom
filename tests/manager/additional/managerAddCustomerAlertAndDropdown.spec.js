import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';

let firstName;
let lastName;
let postCode;

test.beforeEach(async () => {
  firstName = faker.person.firstName();
  lastName = faker.person.lastName();
  postCode = faker.location.zipCode();
});

test('Assert success alert is shown after adding customer', async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);

  await addCustomerPage.open();
  await addCustomerPage.fillFirstNameField(firstName);
  await addCustomerPage.fillLastNameField(lastName);
  await addCustomerPage.fillPostCodeField(postCode);
  const alertText = await addCustomerPage.clickAddCustomerFormButtonAndGetAlertText();

  expect(alertText).toContain('Customer added successfully with customer id :');
  await addCustomerPage.assertFirstNameFieldIsEmpty();
  await addCustomerPage.assertLastNameFieldIsEmpty();
  await addCustomerPage.assertPostCodeFieldIsEmpty();
});

test('Assert new customer appears in Open Account customer drop-down', async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);
  const openAccountPage = new OpenAccountPage(page);

  await addCustomerPage.open();
  await addCustomerPage.addCustomer(firstName, lastName, postCode);
  await addCustomerPage.clickOpenAccountButton();
  await openAccountPage.assertCustomerDropDownContainsOption(`${firstName} ${lastName}`);
});

test('Assert new customer appears in Customer Login drop-down', async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);
  const customerLoginPage = new CustomerLoginPage(page);

  await addCustomerPage.open();
  await addCustomerPage.fillFirstNameField(firstName);
  await addCustomerPage.fillLastNameField(lastName);
  await addCustomerPage.fillPostCodeField(postCode);
  const alertText = await addCustomerPage.clickAddCustomerFormButtonAndGetAlertText();
  const customerId = alertText.split(':')[1].trim();

  await customerLoginPage.open();
  await customerLoginPage.selectCustomer(`${firstName} ${lastName}`);
  await customerLoginPage.assertSelectCustomerDropdownContainsValue(customerId);
});
