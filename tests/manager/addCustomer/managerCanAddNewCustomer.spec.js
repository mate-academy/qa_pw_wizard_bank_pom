import { test } from '@playwright/test';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';
import { generateCustomer } from '../../../src/testData';

test('Assert manager can add new customer', async ({ page }) => {
  /* 
  Test:
  1. Open add customer page by link
    https://www.globalsqa.com/angularJs-protractor/BankingProject/#/manager/addCust
  2. Fill the First Name.  
  3. Fill the Last Name.
  4. Fill the Postal Code.
  5. Click [Add Customer].
  6. Reload the page (This is a simplified step to close the popup)
  7. Click [Customers] button.
  8. Assert the customer First Name is present in the table in the last row. 
  9. Assert the customer Last Name is present in the table in the last row. 
  10. Assert the customer Postal Code is present in the table in the last row. 
  11. Assert there is no account number for the new customer in the last row. 

  Tips:
  1. Use faker for test data generation, example usage:
    const firstName = faker.person.firstName();
    const lastName = faker.person.LastName();
    const postCode = faker.location.zipCode(); 

  2. Do not rely on the customer row id for the steps 8-11. 
    Use the ".last()" locator to get the last row.
  */

  const addCustomerPage = new AddCustomerPage(page);
  const mainPage = new BankManagerMainPage(page);
  const customersPage = new CustomersListPage(page);
  const { firstName, lastName, postCode } = generateCustomer();

  await addCustomerPage.open();
  await addCustomerPage.addCustomer(firstName, lastName, postCode);
  await addCustomerPage.reload();
  await mainPage.clickCustomersButton();
  await customersPage.assertLastRowFirstName(firstName);
  await customersPage.assertLastRowLastName(lastName);
  await customersPage.assertLastRowPostCode(postCode);
  await customersPage.assertLastRowHasNoAccountNumber();
});
