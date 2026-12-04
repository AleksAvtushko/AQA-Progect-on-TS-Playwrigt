import { test, expect } from '../../fixtures/base';
import * as allure from 'allure-js-commons';

test.describe('API UI Mocks', () => {
  test('API status (200 OK)', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    await allure.step('Mock API response with 200 OK status', async () => {
      await page.route('**/api/status', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ status: '200 OK' }),
        });
      });
    });

    await allure.step('Click "Fetch Data" button', async () => {
      await dashboardPage.fetchDataButton.click();
    });

    await allure.step('Verify UI displays successful response', async () => {
      await expect(page.getByTestId('api-result')).toHaveText('Ответ: 200 OK');
    });
  });

  test('API error (500)', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    await allure.step('Mock API response with 500 Internal Server Error', async () => {
      await page.route('**/api/status', async (route) => {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Internal Server Error' }),
        });
      });
    });

    await allure.step('Click "Fetch Data" button', async () => {
      await dashboardPage.fetchDataButton.click();
    });

    await allure.step('Verify UI displays network error message', async () => {
      await expect(page.getByTestId('api-result')).toContainText('Ошибка сети: HTTP 500');
    });
  });

  test('API status 404 is responses', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    let response: any;

    await allure.step('Wait for real API response from server', async () => {
      const responsePromise = page.waitForResponse(
        (res) => res.url().includes('/api/status') && res.request().method() === 'GET',
      );

      await dashboardPage.fetchDataButton.click();
      response = await responsePromise;
    });

    await allure.step('Verify HTTP status code is 404', async () => {
      expect(response.status()).toBe(404);
    });

    await allure.step('Verify UI displays 404 error message', async () => {
      await expect(page.getByTestId('api-result')).toHaveText('Ошибка сети: HTTP 404');
    });
  });

  test('API status 200 is displayed', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    await allure.step('Mock API response with 200 OK status', async () => {
      await page.route('**/api/status', async (route) => {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ status: '500 Error' }),
        });
      });
    });

    await allure.step('Click "Fetch Data" button', async () => {
      await dashboardPage.fetchDataButton.click();
    });

    await allure.step('Verify UI displays 200 OK response', async () => {
      await expect(page.getByTestId('api-result')).toHaveText('Ответ: 200 OK');
    });
  });
});
