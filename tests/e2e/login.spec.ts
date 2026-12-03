import { test, expect } from '../../fixtures/base';

test.describe('Login Page Tests', () => {
  
  test('Label for login and password fields', async ({ loginPage }) => {

    await expect(loginPage.usernameLabel).toHaveText(loginPage.EXPECTED_USERNAME_TEXT);
    await expect(loginPage.passwordLabel).toHaveText(loginPage.EXPECTED_PASSWORD_TEXT);

  });

  test('Login as Admin is succsess', async ({ loginPage, dashboardPage }) => {

      await loginPage.login('admin', 'admin123');
      await expect(loginPage.loginButton).not.toBeVisible;
      await expect(loginPage.dashboard).toBeVisible;
      await expect(dashboardPage.userBadgeButton).toHaveText('ADMIN ▼');

    });

  test('Login as User is succsess', async ({ loginPage, dashboardPage }) => {

      await loginPage.login('user', 'user123');
      await expect(loginPage.loginButton).not.toBeVisible;
      await expect(loginPage.dashboard).toBeVisible;
      await expect(dashboardPage.userBadgeButton).toHaveText('USER ▼');

    });

  test('Login is error', async ({ loginPage }) => {

    await loginPage.login('admin', 'FalsPass');
    await expect(loginPage.errorMessage).toBeVisible;
    await expect(loginPage.errorMessage).toContainText(loginPage.EXPECTED_ERRORMESSAGE_TEXT);
    await expect(loginPage.dashboard).not.toBeVisible;
    
  });

    

});