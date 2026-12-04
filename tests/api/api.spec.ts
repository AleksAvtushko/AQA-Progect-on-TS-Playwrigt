import { test, expect } from '../../fixtures/base';

test.describe('API UI Mocks', () => {
  test('API status (200 OK)', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    await page.route('**/api/status', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ status: '200 OK' }),
      });
    });
    await dashboardPage.fetchDataButton.click();

    await expect(page.getByTestId('api-result')).toHaveText('Ответ: 200 OK');
  });

  test('API error (500)', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    await page.route('**/api/status', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    await dashboardPage.fetchDataButton.click();

    await expect(page.getByTestId('api-result')).toContainText('Ошибка сети: HTTP 500');
  });

  test('API status 404 is responses', async ({ authorizedLoginPageUser, dashboardPage, page }) => {
    const responsePromise = page.waitForResponse(
      (response) => response.url().includes('/api/status') && response.request().method() === 'GET',
    );
    await dashboardPage.fetchDataButton.click();
    const response = await responsePromise;
    expect(response.status()).toBe(404);
    await expect(page.getByTestId('api-result')).toHaveText('Ошибка сети: HTTP 404');
  });
});
