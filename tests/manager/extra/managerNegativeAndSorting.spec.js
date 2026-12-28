import { expect, test } from '@playwright/test';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';
import { generateCustomer } from '../../../src/testData';

test('Manager cannot add a duplicate customer', async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);
  const customersPage = new CustomersListPage(page);

  await addCustomerPage.open();

  const dialog = page.waitForEvent('dialog');
  const added = addCustomerPage.addCustomer('Harry', 'Potter', 'E725JB');
  const alert = await dialog;

  expect(alert.message()).toContain('Customer may be duplicate');
  await alert.accept();
  await added;
  await customersPage.open();
  await customersPage.search('E725JB');
  await customersPage.assertRowsCount(1);
});

test('Manager cannot add a customer with empty fields', async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);
  const customersPage = new CustomersListPage(page);
  const mainPage = new BankManagerMainPage(page);

  await mainPage.open();
  await mainPage.clickAddCustomerButton();
  await addCustomerPage.clickAddCustomerFormButton();
  await addCustomerPage.assertFieldIsInvalid(addCustomerPage.firstNameField);
  await customersPage.open();
  await customersPage.assertRowsCount(5);
});

test('Manager cannot open an account without a customer', async ({ page }) => {
  const openAccountPage = new OpenAccountPage(page);

  await openAccountPage.open();
  await openAccountPage.selectCurrency('Dollar');
  await openAccountPage.clickProcessButton();
  await openAccountPage.assertCustomerDropDownIsInvalid();
});

test('Search with no matches shows an empty list', async ({ page }) => {
  const customersPage = new CustomersListPage(page);

  await customersPage.open();
  await customersPage.search('no such customer');
  await customersPage.assertRowsCount(0);
});

test('Manager can sort customers by first name', async ({ page }) => {
  const customersPage = new CustomersListPage(page);

  await customersPage.open();
  await customersPage.clickFirstNameHeader();
  await customersPage.assertFirstNamesAreSorted('desc');
  await customersPage.clickFirstNameHeader();
  await customersPage.assertFirstNamesAreSorted('asc');
});

test('New customer without an account is asked to open one', async ({
  page,
}) => {
  const addCustomerPage = new AddCustomerPage(page);
  const loginPage = new CustomerLoginPage(page);
  const accountPage = new CustomerAccountPage(page);
  const { firstName, lastName, postCode } = generateCustomer();

  await addCustomerPage.open();
  await addCustomerPage.addCustomer(firstName, lastName, postCode);
  await loginPage.open();
  await loginPage.selectCustomer(`${firstName} ${lastName}`);
  await loginPage.clickLoginButton();
  await accountPage.assertOpenAccountMessageIsVisible();
});
