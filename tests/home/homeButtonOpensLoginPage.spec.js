import { test } from '@playwright/test';
import { BankHomePage } from '../../src/pages/BankHomePage';
import { BankManagerMainPage } from '../../src/pages/manager/BankManagerMainPage';

test('Assert [Home] button returns manager to the login page', async ({
  page,
}) => {
  /* 
  Test:
  1. Open Bank Manager page.
  2. Click [Home].
  3. Wait for the login page URL.
  4. Assert [Customer Login] and [Bank Manager Login] buttons are visible.
  5. Assert the heading is "XYZ Bank".
  */
  const bankHomePage = new BankHomePage(page);
  const managerMainPage = new BankManagerMainPage(page);

  await managerMainPage.open();
  await bankHomePage.clickHomeButton();
  await bankHomePage.waitForOpened();
  await bankHomePage.assertLoginButtonsAreVisible();
  await bankHomePage.assertMainHeadingHasText('XYZ Bank');
});
