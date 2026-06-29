import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';

const STANDARD_USER = process.env.STANDARD_USER ?? 'standard_user';
const LOCKED_OUT_USER = process.env.LOCKED_OUT_USER ?? 'locked_out_user';
const PASSWORD = process.env.PASSWORD ?? 'secret_sauce';

test.describe('Login - Non-BDD (POM only)', () => {
  test('successful login', { tag: ['@smoke', '@core', '@non-bdd-tests'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto('/');
    await loginPage.login(STANDARD_USER, PASSWORD);

    await inventoryPage.expectOnPage();
  });

  test('unsuccessful login - locked out user', { tag: ['@smoke', '@extended', '@non-bdd-tests'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto('/');
    await loginPage.login(LOCKED_OUT_USER, PASSWORD);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('this user has been locked out');
  });

  // deliberate failure to demonstrate screenshot/video capture on failure
  test('unsuccessful login - empty username', { tag: ['@sanity', '@extended', '@non-bdd-tests'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto('/');
    await loginPage.login('', PASSWORD);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Password is required');
  });
});
