import { test, expect } from '../../fixtures/base';

test.describe('Dashboard Tests', () => {
  test('User menu dropdown opens on hover', async ({ authorizedLoginPageAdmin, dashboardPage }) => {
    await expect(dashboardPage.userBadgeButton).toHaveText('ADMIN ▼');
    await expect(dashboardPage.logoutButton).toBeHidden;
    await dashboardPage.userMenu.hover();
    await expect(dashboardPage.logoutButton).toBeVisible();
  });

  test('User can logout and return to login page', async ({
    authorizedLoginPageAdmin,
    dashboardPage,
    page,
  }) => {
    await dashboardPage.userMenu.hover();
    await dashboardPage.logoutButton.click();
    await expect(page.locator('#login-form')).toBeVisible();
    await expect(dashboardPage.dashboard).toBeHidden();
  });

  test('Add new task to the board', async ({ authorizedLoginPageUser, dashboardPage }) => {
    await dashboardPage.newTodoInput.fill('Добавить Автотест');
    await dashboardPage.addTodoButton.click();
    await expect(dashboardPage.todoItem.filter({ hasText: 'Добавить Автотест' })).toBeVisible();
  });

  test('Delete task from the board', async ({ authorizedLoginPageAdmin, dashboardPage, page }) => {
    await dashboardPage.newTodoInput.fill('Добавить Автотест');
    await dashboardPage.addTodoButton.click();
    await dashboardPage.todoItem
      .filter({ hasText: 'Добавить Автотест' })
      .getByTestId('delete-todo-btn')
      .click();
    await page.getByTestId('confirm-delete-btn').click();
    await expect(dashboardPage.todoItem.filter({ hasText: 'Добавить Автотест' })).not.toBeVisible();
  });

  test('Delete button dosnt display for the user', async ({
    authorizedLoginPageUser,
    dashboardPage,
    page,
  }) => {
    await dashboardPage.newTodoInput.fill('Добавить Автотест');
    await dashboardPage.addTodoButton.click();
    await expect(dashboardPage.deleteTodoButton).toBeHidden();
  });

  test('Modal message popUp is opened', async ({
    authorizedLoginPageAdmin,
    dashboardPage,
    page,
  }) => {
    await dashboardPage.todoItem
      .filter({ hasText: 'Настроить Page Object Model' })
      .getByTestId('delete-todo-btn')
      .click();
    await expect(dashboardPage.confirmModal).toBeVisible();
    await expect(dashboardPage.modalMessage).toHaveText('Вы уверены, что хотите удалить задачу?');
    await expect(dashboardPage.cancelDeleteButton).toBeVisible();
    await expect(dashboardPage.confirmDeleteButton).toBeVisible();
  });
});
