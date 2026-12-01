import { test, expect } from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage';

test.describe('Login Page Tests', () => {
  
  test('Name for login and password fields', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'admin123');
    await expect(loginPage.usernameLabel).toHaveText(loginPage.EXPECTED_USERNAME_TEXT);
    await expect(loginPage.passwordLabel).toHaveText(loginPage.EXPECTED_PASSWORD_TEXT);
  });
});