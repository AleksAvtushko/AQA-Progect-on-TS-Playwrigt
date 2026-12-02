# QA Automation Project (Playwright + TypeScript)

Это учебный pet-проект для демонстрации навыков автоматизации тестирования UI с использованием современного стека.

## 🛠 Стек технологий
*   **Язык:** TypeScript
*   **Фреймворк:** Playwright
*   **Паттерн:** Page Object Model (POM)
*   **Архитектура:** Кастомные фикстуры (Fixtures)

## 📁 Структура проекта
*   `index.html` — локальное веб-приложение (форма авторизации) для тестирования.
*   `pages/` — Page Object классы (описание страниц и их элементов).
    *   `LoginPage.ts` — класс страницы авторизации.
*   `fixtures/` — кастомные фикстуры Playwright для подготовки окружения.
    *   `base.ts` — расширение базового теста, создание Page Object'ов.
*   `tests/e2e/` — сами тесты (End-to-End).
    *   `login.spec.ts` — тесты авторизации (позитивные и негативные сценарии).

## 🚀 Как запустить проект

1. Установите зависимости (если проект склонирован):
   ```bash
   npm install

2. Установите браузеры для Playwright:
    ```bash
    npx playwright install

3. Запустите все тесты в фоновом режиме (Headless):
    ```bash
    npx playwright test

4. Запустите тесты в интерактивном режиме (с открытием браузера):
    ```bash
    npx playwright test --headed

5. Посмотрите отчет о прохождении тестов:
    ```bash
    npx playwright show-report

6. Запуск playwright UI окна
    ```bash
    npx playwright test --ui
    