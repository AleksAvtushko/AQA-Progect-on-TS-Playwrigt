# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e/dashboard.spec.ts >> Dashboard Tests >> Modal message popUp is opened
- Location: tests/e2e/dashboard.spec.ts:92:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('modal-message')
Expected: "Вы уверены, что хотите удалить задачу? s"
Received: "Вы уверены, что хотите удалить задачу?"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByTestId('modal-message') with timeout 5000ms
  - waiting for getByTestId('modal-message')
    14 × locator resolved to <p data-testid="modal-message">Вы уверены, что хотите удалить задачу?</p>
       - unexpected value "Вы уверены, что хотите удалить задачу?"

```

```yaml
- paragraph: Вы уверены, что хотите удалить задачу?
```

# Test source

```ts
  6   |     await allure.step('Verify Admin is logged in', async () => {
  7   |       await expect(dashboardPage.userBadgeButton).toHaveText('ADMIN ▼');
  8   |     });
  9   | 
  10  |     await allure.step('Verify Logout button is hidden initially', async () => {
  11  |       await expect(dashboardPage.logoutButton).toBeHidden();
  12  |     });
  13  | 
  14  |     await allure.step('Hover over user menu', async () => {
  15  |       await dashboardPage.userMenu.hover();
  16  |     });
  17  | 
  18  |     await allure.step('Verify Logout button becomes visible', async () => {
  19  |       await expect(dashboardPage.logoutButton).toBeVisible();
  20  |     });
  21  |   });
  22  | 
  23  |   test('User can logout and return to login page', async ({
  24  |     authorizedLoginPageAdmin,
  25  |     dashboardPage,
  26  |     page,
  27  |   }) => {
  28  |     await allure.step('Hover and click Logout', async () => {
  29  |       await dashboardPage.userMenu.hover();
  30  |       await dashboardPage.logoutButton.click();
  31  |     });
  32  | 
  33  |     await allure.step('Verify login form is displayed', async () => {
  34  |       await expect(page.locator('#login-form')).toBeVisible();
  35  |     });
  36  | 
  37  |     await allure.step('Verify dashboard is hidden', async () => {
  38  |       await expect(dashboardPage.dashboard).toBeHidden();
  39  |     });
  40  |   });
  41  | 
  42  |   test('Add new task to the board', async ({ authorizedLoginPageUser, dashboardPage }) => {
  43  |     await allure.step('Create a new task', async () => {
  44  |       await dashboardPage.newTodoInput.fill('Добавить Автотест');
  45  |       await dashboardPage.addTodoButton.click();
  46  |     });
  47  | 
  48  |     await allure.step('Verify the task is visible in the list', async () => {
  49  |       await expect(dashboardPage.todoItem.filter({ hasText: 'Добавить Автотест' })).toBeVisible();
  50  |     });
  51  |   });
  52  | 
  53  |   test('Delete task from the board', async ({ authorizedLoginPageAdmin, dashboardPage, page }) => {
  54  |     await allure.step('Create a new task for deletion', async () => {
  55  |       await dashboardPage.newTodoInput.fill('Добавить Автотест');
  56  |       await dashboardPage.addTodoButton.click();
  57  |     });
  58  | 
  59  |     await allure.step('Click Delete button for the task', async () => {
  60  |       await dashboardPage.todoItem
  61  |         .filter({ hasText: 'Добавить Автотест' })
  62  |         .getByTestId('delete-todo-btn')
  63  |         .click();
  64  |     });
  65  | 
  66  |     await allure.step('Confirm deletion in the modal', async () => {
  67  |       await page.getByTestId('confirm-delete-btn').click();
  68  |     });
  69  | 
  70  |     await allure.step('Verify the task is removed from the list', async () => {
  71  |       await expect(
  72  |         dashboardPage.todoItem.filter({ hasText: 'Добавить Автотест' }),
  73  |       ).not.toBeVisible();
  74  |     });
  75  |   });
  76  | 
  77  |   test('Delete button dosnt display for the user', async ({
  78  |     authorizedLoginPageUser,
  79  |     dashboardPage,
  80  |     page,
  81  |   }) => {
  82  |     await allure.step('Create a new task as User', async () => {
  83  |       await dashboardPage.newTodoInput.fill('Добавить Автотест');
  84  |       await dashboardPage.addTodoButton.click();
  85  |     });
  86  | 
  87  |     await allure.step('Verify Delete button is hidden for User', async () => {
  88  |       await expect(dashboardPage.deleteTodoButton).toBeHidden();
  89  |     });
  90  |   });
  91  | 
  92  |   test('Modal message popUp is opened', async ({
  93  |     authorizedLoginPageAdmin,
  94  |     dashboardPage,
  95  |     page,
  96  |   }) => {
  97  |     await allure.step('Click Delete button for an existing task', async () => {
  98  |       await dashboardPage.todoItem
  99  |         .filter({ hasText: 'Настроить Page Object Model' })
  100 |         .getByTestId('delete-todo-btn')
  101 |         .click();
  102 |     });
  103 | 
  104 |     await allure.step('Verify modal window and its content', async () => {
  105 |       await expect(dashboardPage.confirmModal).toBeVisible();
> 106 |       await expect(dashboardPage.modalMessage).toHaveText(
      |                                                ^ Error: expect(locator).toHaveText(expected) failed
  107 |         'Вы уверены, что хотите удалить задачу? s',
  108 |       );
  109 |       await expect(dashboardPage.cancelDeleteButton).toBeVisible();
  110 |       await expect(dashboardPage.confirmDeleteButton).toBeVisible();
  111 |     });
  112 |   });
  113 | });
  114 | 
```