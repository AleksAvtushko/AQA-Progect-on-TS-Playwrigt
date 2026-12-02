import { test, expect } from '../../fixtures/base';

test.describe('Login Page Tests', () => {
  
  test('Label for login and password fields', async ({ loginPage }) => {
    await expect(loginPage.usernameLabel).toHaveText(loginPage.EXPECTED_USERNAME_TEXT);
    await expect(loginPage.passwordLabel).toHaveText(loginPage.EXPECTED_PASSWORD_TEXT);
  });

  test('Login is succsess', async ({ loginPage }) => {

      await loginPage.login('admin', 'admin123');
      await expect(loginPage.successMessage).toBeVisible;
      await expect(loginPage.successMessage).toContainText(loginPage.EXPECTED_SUCCESSMESSAGE_TEXT);
    });

  test('Login is error', async ({ loginPage }) => {

    await loginPage.login('admin', 'FalsPass');
    await expect(loginPage.errorMessage).toBeVisible;
    await expect(loginPage.successMessage).not.toBeVisible;
    await expect(loginPage.errorMessage).toContainText(loginPage.EXPECTED_ERRORMESSAGE_TEXT);
  });
    

});