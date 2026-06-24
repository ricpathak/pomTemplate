import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

const VALID_USER = 'standard_user';
const VALID_PASS = 'secret_sauce';

test.describe('Login', () => {
  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(VALID_USER, VALID_PASS);

    await expect(page).toHaveURL(/inventory/);
  });

  test('shows error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong_user', 'wrong_pass');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('shows error when username is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', VALID_PASS);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('logs out successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(VALID_USER, VALID_PASS);

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.logout();

    await expect(page).toHaveURL('/');
  });
});
