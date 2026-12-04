import { test, expect } from '../../fixtures/base';
import * as allure from 'allure-js-commons';

test.describe('Dashboard Tests', () => {
  test('User menu dropdown opens on hover', async ({ authorizedLoginPageAdmin, dashboardPage }) => {
    await allure.step('Verify Admin is logged in', async () => {
      await expect(dashboardPage.userBadgeButton).toHaveText('ADMIN ▼');
    });

    await allure.step('Verify Logout button is hidden initially', async () => {
      await expect(dashboardPage.logoutButton).toBeHidden();
    });

    await allure.step('Hover over user menu', async () => {
      await dashboardPage.userMenu.hover();
    });

    await allure.step('Verify Logout button becomes visible', async () => {
      await expect(dashboardPage.logoutButton).toBeVisible();
    });
  });

  test('User can logout and return to login page', async ({
    authorizedLoginPageAdmin,
    dashboardPage,
    page,
  }) => {
    await allure.step('Hover and click Logout', async () => {
      await dashboardPage.userMenu.hover();
      await dashboardPage.logoutButton.click();
    });

    await allure.step('Verify login form is displayed', async () => {
      await expect(page.locator('#login-form')).toBeVisible();
    });

    await allure.step('Verify dashboard is hidden', async () => {
      await expect(dashboardPage.dashboard).toBeHidden();
    });
  });

  test('Add new task to the board', async ({ authorizedLoginPageUser, dashboardPage }) => {
    await allure.step('Create a new task', async () => {
      await dashboardPage.newTodoInput.fill('Добавить Автотест');
      await dashboardPage.addTodoButton.click();
    });

    await allure.step('Verify the task is visible in the list', async () => {
      await expect(dashboardPage.todoItem.filter({ hasText: 'Добавить Автотест' })).toBeVisible();
    });
  });

  test('Delete task from the board', async ({ authorizedLoginPageAdmin, dashboardPage, page }) => {
    await allure.step('Create a new task for deletion', async () => {
      await dashboardPage.newTodoInput.fill('Добавить Автотест');
      await dashboardPage.addTodoButton.click();
    });

    await allure.step('Click Delete button for the task', async () => {
      await dashboardPage.todoItem
        .filter({ hasText: 'Добавить Автотест' })
        .getByTestId('delete-todo-btn')
        .click();
    });

    await allure.step('Confirm deletion in the modal', async () => {
      await page.getByTestId('confirm-delete-btn').click();
    });

    await allure.step('Verify the task is removed from the list', async () => {
      await expect(
        dashboardPage.todoItem.filter({ hasText: 'Добавить Автотест' }),
      ).not.toBeVisible();
    });
  });

  test('Delete button dosnt display for the user', async ({
    authorizedLoginPageUser,
    dashboardPage,
    page,
  }) => {
    await allure.step('Create a new task as User', async () => {
      await dashboardPage.newTodoInput.fill('Добавить Автотест');
      await dashboardPage.addTodoButton.click();
    });

    await allure.step('Verify Delete button is hidden for User', async () => {
      await expect(dashboardPage.deleteTodoButton).toBeHidden();
    });
  });

  test('Modal message popUp is opened', async ({
    authorizedLoginPageAdmin,
    dashboardPage,
    page,
  }) => {
    await allure.step('Click Delete button for an existing task', async () => {
      await dashboardPage.todoItem
        .filter({ hasText: 'Настроить Page Object Model' })
        .getByTestId('delete-todo-btn')
        .click();
    });

    await allure.step('Verify modal window and its content', async () => {
      await expect(dashboardPage.confirmModal).toBeVisible();
      await expect(dashboardPage.modalMessage).toHaveText(
        'Вы уверены, что хотите удалить задачу? s',
      );
      await expect(dashboardPage.cancelDeleteButton).toBeVisible();
      await expect(dashboardPage.confirmDeleteButton).toBeVisible();
    });
  });
});
