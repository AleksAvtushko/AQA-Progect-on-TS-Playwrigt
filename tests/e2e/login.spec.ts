import { test, expect } from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage';

test.describe('Login Page Tests', () => {
  
  test('Label for login and password fields', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await expect(loginPage.usernameLabel).toHaveText(loginPage.EXPECTED_USERNAME_TEXT);
    await expect(loginPage.passwordLabel).toHaveText(loginPage.EXPECTED_PASSWORD_TEXT);
  });

  test('Login is succsess', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login('admin', 'admin123');
      await expect(loginPage.successMessage).toBeVisible;
      await expect(loginPage.successMessage).toContainText(loginPage.EXPECTED_SUCCESSMESSAGE_TEXT);
    });

  test('Login is error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'FalsPass');
    await expect(loginPage.errorMessage).toBeVisible;
    await expect(loginPage.successMessage).not.toBeVisible;
    await expect(loginPage.errorMessage).toContainText(loginPage.EXPECTED_ERRORMESSAGE_TEXT);
  });
    

});