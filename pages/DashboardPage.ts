import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly userMenu: Locator;
  readonly dashboard: Locator;
  readonly todoItem: Locator;
  readonly confirmModal: Locator;
  readonly modalMessage: Locator;
  
  readonly logoutButton: Locator;
  readonly todoFilterButtonAll: Locator;
  readonly todoFilterButtonActive: Locator;
  readonly todoFilterButtonCompleted: Locator;
  readonly userBadgeButton: Locator;
  readonly addTodoButton: Locator;
  readonly fetchDataButton: Locator;
  readonly deleteTodoButton: Locator;
  readonly confirmDeleteButton: Locator;
  readonly cancelDeleteButton: Locator;
  //Хронение текстовых переменный


  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByTestId('new-todo-input');
    this.userMenu = page.getByTestId('user-menu');
    this.dashboard = page.getByTestId('dashboard');
    this.todoItem = page.getByTestId('todo-item');
    this.confirmModal = page.getByTestId('confirm-modal');
    this.modalMessage = page.getByTestId('modal-message');

    //Buttns
    this.logoutButton = page.getByTestId('logout-btn');
    this.userBadgeButton = page.getByTestId('user-badge');
    this.addTodoButton = page.getByTestId('add-todo-btn');
    this.todoFilterButtonAll = page.getByRole('button', { name: 'Все' });
    this.todoFilterButtonActive = page.getByRole('button', { name: 'Активные' });
    this.todoFilterButtonCompleted = page.getByRole('button', { name: 'Выполненные' });
    this.fetchDataButton = page.getByTestId('fetch-data-btn');
    this.deleteTodoButton = page.getByTestId('delete-todo-btn');
    this.confirmDeleteButton = page.getByTestId('confirm-delete-btn');
    this.cancelDeleteButton = page.getByTestId('cancel-delete-btn');

    
  }

}