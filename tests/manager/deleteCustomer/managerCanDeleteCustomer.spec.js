import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';


const firstName = faker.person.firstName();
const lastName = faker.person.lastName();
const postCode = faker.location.zipCode();


test.beforeEach(async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);  
  /* 
  Pre-conditons:
  1. Open Add Customer page.
  2. Fill the First Name.  
  3. Fill the Last Name.
  4. Fill the Postal Code.
  5. Click [Add Customer].
  */
  await addCustomerPage.open();

  await addCustomerPage.fillFirstName(firstName);
  await addCustomerPage.fillLastName(lastName);
  await addCustomerPage.fillPostCode(postCode);
  
  await addCustomerPage.clickbuttonAddCustomer();
});

test('Assert manager can delete customer', async ({ page }) => {
  const addCustomerPage = new AddCustomerPage(page);  
  const customersListPage = new CustomersListPage(page);  
  /* 
  Test:
  
  1. Open Customers page.
  2. Click [Delete] for the row with customer name.
  3. Assert customer row is not present in the table. 
  4. Reload the page.
  5. Assert customer row is not present in the table. 
  */
  await customersListPage.open();
  
  await customersListPage.deleteCustomer(firstName);

  await customersListPage.notContainTextNewCustomer(firstName);
  await customersListPage.notContainTextNewCustomer(lastName);
  await customersListPage.notContainTextNewCustomer(postCode);

  await customersListPage.reloadPage();

  await customersListPage.notContainTextNewCustomer(firstName);
  await customersListPage.notContainTextNewCustomer(lastName);
  await customersListPage.notContainTextNewCustomer(postCode);

});
