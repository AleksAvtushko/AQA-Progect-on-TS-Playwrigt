import { test, expect } from '../../fixtures/base';

test.describe('Dashboard Tests', () => {
  
  test('User menu dropdown opens on hover', async ({ authorizedLoginPageAdmin, dashboardPage }) => {

    await expect(dashboardPage.userBadgeButton).toHaveText('ADMIN ▼');
    await expect(dashboardPage.logoutButton).toBeHidden;
    await dashboardPage.userMenu.hover();
    await expect(dashboardPage.logoutButton).toBeVisible();
  });

test('User can logout and return to login page', async ({ authorizedLoginPageAdmin, dashboardPage, page }) => {

    await dashboardPage.userMenu.hover();
    await dashboardPage.logoutButton.click();
    await expect(page.locator('#login-form')).toBeVisible();
    await expect(dashboardPage.dashboard).toBeHidden();
  });


});
