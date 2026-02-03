# Прототип приложения расписания смен

Web App для сотрудников и админ-панель для руководителей. Стек: React + TypeScript + Vite + [TelegramUI](https://github.com/telegram-mini-apps-dev/TelegramUI).

## Запуск

```bash
npm install
npm run dev
```

## Структура

### Web App (сотрудник)

1. Стартовый экран — приветствие, инструкция, кнопка «Перейти к расписанию»
2. Выбор региона — список регионов, можно выбрать несколько
3. Выбор точки — точки в выбранных регионах, концепция
4. Выбор недели — текущая / следующая
5. Выбор смен — свободные/занятые, минимум 3 смены
6. Лист ожидания — при занятой смене
7. Свободные смены в других регионах — фильтр по времени
8. Подтверждение данных — текст ответственности
9. Мои смены — итог, часы в неделю

### Админ-панель (руководитель)

10. Дашборд — сводка, статус заполнения
11. Расписание региона — таблица по точкам
12. Расписание точки — детальный просмотр, «дыры»
13. Лист ожидания — сотрудники
14. Корректировка смен — ручное добавление
15. Экспорт / подтверждение — «Отправить старшему», блокировка при дырах

Currently, two official plugins are available:

-   [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
-   [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
    globalIgnores(["dist"]),
    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            // Other configs...

            // Remove tseslint.configs.recommended and replace with this
            tseslint.configs.recommendedTypeChecked,
            // Alternatively, use this for stricter rules
            tseslint.configs.strictTypeChecked,
            // Optionally, add this for stylistic rules
            tseslint.configs.stylisticTypeChecked,

            // Other configs...
        ],
        languageOptions: {
            parserOptions: {
                project: ["./tsconfig.node.json", "./tsconfig.app.json"],
                tsconfigRootDir: import.meta.dirname,
            },
            // other options...
        },
    },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
    globalIgnores(["dist"]),
    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            // Other configs...
            // Enable lint rules for React
            reactX.configs["recommended-typescript"],
            // Enable lint rules for React DOM
            reactDom.configs.recommended,
        ],
        languageOptions: {
            parserOptions: {
                project: ["./tsconfig.node.json", "./tsconfig.app.json"],
                tsconfigRootDir: import.meta.dirname,
            },
            // other options...
        },
    },
]);
```
