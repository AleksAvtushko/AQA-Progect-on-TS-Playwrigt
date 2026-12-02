import { test, expect } from '../../fixtures/base';

test.describe('Dashboard Tests', () => {
  
  test('Check Dropdown for user menu', async ({ authorizedLoginPageAdmin, dashboardPage }) => {

    await authorizedLoginPageAdmin;
    await expect(dashboardPage.userBadgeButton).toHaveText('ADMIN ▼');
    await expect(dashboardPage.logoutButton).toBeHidden;
    await dashboardPage.userMenu.hover();
    await expect(dashboardPage.logoutButton).toBeVisible();
  });

});
