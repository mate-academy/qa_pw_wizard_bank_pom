import { test } from '@playwright/test';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';

test.describe('Customers list', () => {
  let customersListPage;

  test.beforeEach(async ({ page }) => {
    customersListPage = new CustomersListPage(page);
    await customersListPage.open();
  });

  test('Assert default customers list has 5 rows', async () => {
    await customersListPage.assertRowsCount(5);
  });

  test('Assert search by non-existing value shows no rows', async () => {
    await customersListPage.fillSearchField('NoSuchCustomer12345');
    await customersListPage.assertRowsCount(0);
  });

  test('Assert search by account number finds the customer', async () => {
    await customersListPage.fillSearchField('1004');
    await customersListPage.assertCustomerRowIsVisible('Harry');
    await customersListPage.assertRowsCount(1);
  });

  test('Assert clearing search shows all customers again', async () => {
    await customersListPage.fillSearchField('Harry');
    await customersListPage.assertRowsCount(1);
    await customersListPage.fillSearchField('');
    await customersListPage.assertRowsCount(5);
  });

  test('Assert sorting by First Name', async () => {
    await customersListPage.clickFirstNameHeader();
    await customersListPage.assertFirstRowFirstNameContainsText('Ron');
    await customersListPage.clickFirstNameHeader();
    await customersListPage.assertFirstRowFirstNameContainsText('Albus');
  });

  test('Assert deleted customer disappears from Customer Login drop-down', async ({ page }) => {
    const customerLoginPage = new CustomerLoginPage(page);

    await customersListPage.clickDeleteButtonForCustomer('Neville');
    await customersListPage.assertCustomerRowIsHidden('Neville');
    await customerLoginPage.open();
    await customerLoginPage.assertSelectCustomerDropdownNotContainsOption('Neville Longbottom');
  });
});
