import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['allure-playwright'], ['list']],

  webServer: {
    command: 'npx serve .', // Запускаем сервер в текущей папке
    url: 'http://localhost:3000', // Ждем, пока он запустится по этому адресу
    reuseExistingServer: !process.env.CI, // Если сервер уже запущен, не запускать новый
  },

  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
