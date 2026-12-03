import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginForm: Locator;
  readonly loginButton: Locator;
  readonly dashboard: Locator;
  readonly usernameLabel: Locator;
  readonly passwordLabel: Locator;
  readonly errorMessage: Locator;
  
  //Хронение текстовых переменный
  readonly EXPECTED_USERNAME_TEXT = 'Имя пользователя';
  readonly EXPECTED_PASSWORD_TEXT = 'Пароль';
  readonly EXPECTED_ERRORMESSAGE_TEXT = 'Неверный логин или пароль';

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByTestId('username-input');
    this.passwordInput = page.getByTestId('password-input');
    this.loginForm = page.locator('#login-form');
    this.dashboard = page.getByTestId('dashboard');
    //Buttns
    this.loginButton = page.getByTestId('login-btn');
    //Labels
    this.usernameLabel = page.getByText('Имя пользователя', { exact: true });
    this.passwordLabel = page.getByText('Пароль', { exact: true });
    // Messages 
    this.errorMessage = page.getByTestId('error-msg');
    
  }

  async goto() {
    // Переход по базовому URL. Так как в конфиге задан baseURL, 
    // можно просто вызвать пустую строку или не передавать аргумент
    await this.page.goto(''); 
  }

  async login(username: string, pass: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
    
  }
}