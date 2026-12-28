import { test } from '@playwright/test';
import { BankHomePage } from '../../../src/pages/BankHomePage';
import { CustomerLoginPage } from '../../../src/pages/customer/CustomerLoginPage';
import { CustomerAccountPage } from '../../../src/pages/customer/CustomerAccountPage';
import { TransactionsPage } from '../../../src/pages/customer/TransactionsPage';

let loginPage;
let accountPage;
let transactionsPage;

test.beforeEach(async ({ page }) => {
  loginPage = new CustomerLoginPage(page);
  accountPage = new CustomerAccountPage(page);
  transactionsPage = new TransactionsPage(page);

  await loginPage.open();
});

async function loginAs(customerName) {
  await loginPage.selectCustomer(customerName);
  await loginPage.clickLoginButton();
}

async function deposit(amount) {
  await accountPage.clickDepositButton();
  await accountPage.fillAmountInputField(amount);
  await accountPage.clickDepositFormButton();
}

async function withdraw(amount) {
  await accountPage.clickWithdrawlButton();
  await accountPage.fillAmountInputField(amount);
  await accountPage.clickWithdrawlFormButton();
}

test('Login button appears only after a customer is selected', async () => {
  await loginPage.assertLoginButtonIsHidden();
  await loginPage.selectCustomer('Harry Potter');
  await loginPage.assertLoginButtonIsVisible();
});

test('Home button returns the user to the home page', async ({ page }) => {
  const homePage = new BankHomePage(page);

  await homePage.clickHomeButton();
  await homePage.assertLoginButtonsAreVisible();
});

test('Customer can withdraw a part of the balance', async () => {
  await loginAs('Ron Weasly');
  await deposit('100');
  await accountPage.assertDepositSuccessfulMessageIsVisible();
  await withdraw('40');
  await accountPage.assertWithdrawSuccessfulMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 60');
});

test('Customer cannot withdraw more than the balance', async () => {
  await loginAs('Ron Weasly');
  await deposit('100');
  await accountPage.assertDepositSuccessfulMessageIsVisible();
  await withdraw('101');
  await accountPage.assertWithdrawNoBalanceErrorMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 100');
});

test('Deposit of zero does not change the balance', async () => {
  await loginAs('Ron Weasly');
  await deposit('0');
  await accountPage.assertAccountLineContainsText('Balance : 0');
});

test('Account data changes when another account is selected', async () => {
  await loginAs('Harry Potter');
  const accountNumber = await accountPage.selectAccountByIndex(1);
  await accountPage.assertAccountLineContainsText(
    `Account Number : ${accountNumber}`,
  );
  await accountPage.assertAccountLineContainsText('Currency : Pound');
});

test('Customer can log out and log in as another customer', async () => {
  await loginAs('Harry Potter');
  await accountPage.clickLogoutButton();
  await loginPage.waitForOpened();
  await loginPage.assertSelectCustomerDropdownContainsValue('');
  await loginPage.assertLoginButtonIsHidden();
  await loginAs('Ron Weasly');
  await accountPage.assertAccountLineContainsText('Account Number : 1007');
});

test('Customer can reset the transactions list', async () => {
  await loginAs('Ron Weasly');
  await deposit('50');
  await accountPage.assertDepositSuccessfulMessageIsVisible();
  await accountPage.assertAccountLineContainsText('Balance : 50');
  await accountPage.clickTransactionsButton();
  await transactionsPage.reloadUntilTransactionIsShown();
  await transactionsPage.clickResetButton();
  await transactionsPage.assertRowsCount(0);
});
