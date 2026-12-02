import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage'

type MyFixtures = {
    loginPage: LoginPage;
    authorizedLoginPageAdmin: LoginPage;
    authorizedLoginPageUser: LoginPage;
    dashboardPage: DashboardPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    },

    authorizedLoginPageAdmin: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login('admin', 'admin123');
        await page.getByTestId('dashboard').waitFor({ state: 'visible' });
        await use(loginPage);
    },

    authorizedLoginPageUser: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login('user', 'user123');
        await page.getByTestId('dashboard').waitFor({ state: 'visible' });
        await use(loginPage);

    },

    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage);
    },

});

export { expect } from '@playwright/test';