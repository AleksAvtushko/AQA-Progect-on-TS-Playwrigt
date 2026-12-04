# QA Automation Project (Playwright + TypeScript)

Это проект построен для демонстрации работы с архетектурой автотестов на базе Playwright -> TypeScript, с использованием fixtures и PageObject моделей.

## 🛠 Стек технологий

- **Язык:** TypeScript
- **Фреймворк:** Playwright
- **Архитектура:** Page Object Model (POM) + Кастомные фикстуры
- **Сервер:** `serve` (локальный HTTP-сервер для эмуляции реального окружения)
- **Качество кода:** Prettier (форматирование)

## 📁 Структура проекта

- `index.html` — локальное веб-приложение (Sandbox) для тестирования (авторизация, CRUD-операции, модальные окна, работа с API и файлами).
- `pages/` — Page Object классы:
  - `LoginPage.ts` — страница авторизации.
  - `DashboardPage.ts` — панель управления (список задач, фильтры, выход).
- `fixtures/` — кастомные фикстуры Playwright:
  - `base.ts` — расширение базового `test`, генерация авторизованных состояний.
- `tests/` — тесты (E2E и API):
  - `e2e/login.spec.ts` — тесты авторизации (позитивные, негативные, проверка лейблов).
  - `e2e/dashboard.spec.ts` — тесты панели управления (добавление, удаление задач, фильтры, hover-меню, выход).
  - `api/api.spec.ts` — тесты перехвата сетевых запросов (мокирование 200 OK и 500 Error).
- `playwright.config.ts` — конфигурация (настроен автоматический запуск локального сервера).

## 🚀 Как запустить проект

1. Установите зависимости (если проект склонирован):
   ```bash
   npm install

   ```
2. Установите браузеры для Playwright:
   ```bash
   npx playwright install

   ```
3. Запустите все тесты в фоновом режиме (Headless):
   ```bash
   npx playwright test

   ```
4. Запустите тесты в интерактивном режиме (с открытием браузера):
   ```bash
   npx playwright test --headed

   ```
5. Посмотрите отчет о прохождении тестов:
   ```bash
   npx playwright show-report

   ```
6. Запуск playwright UI
   ```bash
   npx playwright test --ui
   ```
7. 5. Отформатировать код (Prettier):
   ```bash
   npm run format
   ```
