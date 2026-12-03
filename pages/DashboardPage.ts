import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly userMenu: Locator;
  readonly logoutButton: Locator;
  readonly todoFilterButtonAll: Locator;
  readonly todoFilterButtonActive: Locator;
  readonly todoFilterButtonCompleted: Locator;
  readonly userBadgeButton: Locator;
  readonly addTodoButton: Locator;
  readonly fetchDataButton: Locator;
  readonly dashboard: Locator;
  
  
  //Хронение текстовых переменный


  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByTestId('new-todo-input');
    this.userMenu = page.getByTestId('user-menu');
    this.dashboard = page.getByTestId('dashboard');

    //Buttns
    this.logoutButton = page.getByTestId('logout-btn');
    this.userBadgeButton = page.getByTestId('user-badge');
    this.addTodoButton = page.getByTestId('add-todo-btn');
    this.todoFilterButtonAll = page.getByRole('button', { name: 'Все' });
    this.todoFilterButtonActive = page.getByRole('button', { name: 'Активные' });
    this.todoFilterButtonCompleted = page.getByRole('button', { name: 'Выполненные' });
    this.fetchDataButton = page.getByTestId('fetch-data-btn');

    
  }

}