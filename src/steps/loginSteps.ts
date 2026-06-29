import { createBdd, DataTable } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from '../fixtures/fixtures';

const { Given, When, Then } = createBdd(test);

Given('user launch url {string}', async ({ loginPage }, url: string) => {
  await loginPage.goto(url);
});

When('user login using username {string} and password {string}', async ({ loginPage }, username: string, password: string) => {
  await loginPage.login(username, password);
});

Then('user should land on Home page', async ({ inventoryPage }) => {
  await inventoryPage.expectOnPage();
});

Then('user should see an error message {string}', async ({ loginPage }, expectedMessage: string) => {
  const actualMessage = await loginPage.getErrorMessage();
  expect(actualMessage).toContain(expectedMessage);
});

Then('user should see all the accepted usernames', async ({ loginPage }, dataTable: DataTable) => {
  const expectedUsernames = dataTable.hashes().map((row) => row.USERNAMES);
  const actualUsernames = await loginPage.getAcceptedUsernames();
  for (const username of expectedUsernames) {
    expect(actualUsernames).toContain(username);
  }
});
