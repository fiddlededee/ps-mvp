# Принципы реализации Vue-проекта pasports-mvp

Проект реализуется по стандартам, принятым в reh2/web, с упрощением — берём только то, что нужно для MVP.

---

## 1. Стек технологий

| Слой | Технология | Версия | Зачем |
|---|---|---|---|
| Фреймворк | Vue 3 | 3.5+ | Основа приложения |
| Язык | TypeScript | 5.8+ | Типизация |
| Сборщик | Vite | 7+ | Dev-сервер и сборка |
| UI-фреймворк | Vuetify 3 | 3.9+ | Готовые компоненты (кнопки, диалоги, панели) |
| Роутинг | Vue Router 4 | 4.5+ | Навигация, path-параметр документа |
| Состояние | Pinia | 2.3+ | Глобальное состояние (имя пользователя) |
| Линтер | ESLint 9 + Prettier | — | Единый стиль кода |

### Что НЕ берём (в отличие от reh2/web)

- **vue-i18n** — MVP на одном языке (русский), интернационализация не нужна
- **axios / openapi-generator** — backend через addmultiplayer SDK, REST-API нет
- **showcase3, mellophone** — специфика reh2
- **Docker / nginx** — деплой статически через GitHub Pages
- **Cypress / Vitest** — MVP, тесты не приоритетны на первом этапе

---

## 2. Структура проекта

```
pasports-mvp/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── index.css
│   ├── components/
│   │   ├── shared/              # Переиспользуемые компоненты (C-префикс)
│   │   │   ├── CBtn.vue         # Кнопка (обёртка над v-btn)
│   │   │   ├── CTextField.vue   # Текстовое поле (обёртка над v-text-field)
│   │   │   ├── COkCancelButtons.vue  # Кнопки OK/Cancel для диалогов
│   │   │   ├── CShowMessage.vue # Алерт-сообщения (обёртка над v-alert)
│   │   │   └── CToolbar.vue     # Панель инструментов (обёртка над v-toolbar)
│   │   ├── toolbar/
│   │   │   └── AppToolbar.vue   # Панель инструментов с кнопками и меню
│   │   ├── user/
│   │   │   └── UserNameDialog.vue  # Диалог ввода имени пользователя
│   │   └── editor/
│   │       └── DocumentEditor.vue  # Редактор документов TipTap
│   ├── plugins/
│   │   └── vuetify.ts           # Конфигурация Vuetify
│   ├── router/
│   │   └── index.ts             # Маршруты (включая /docs/:docName)
│   ├── stores/
│   │   ├── app.ts               # Общеприложенное состояние
│   │   └── user.ts              # Имя пользователя
│   ├── utils/
│   │   └── common.ts            # Вспомогательные функции
│   ├── App.vue                  # Корневой компонент
│   └── main.ts                  # Точка входа
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.mjs
└── env.d.ts
```

---

## 3. Соглашения

### 3.1. Именование файлов

- **Компоненты Vue** — PascalCase: `DocumentEditor.vue`, `UserNameDialog.vue`
- **Общие (переиспользуемые) компоненты** — префикс `C`: `CShowMessage.vue`, `CBtn.vue`
- **Stores** — camelCase, имя файла `app.ts`, `user.ts`; экспорт `useAppStore`, `useUserStore`
- **Утилиты** — camelCase: `common.ts`
- **Плагины** — по названию: `vuetify.ts`

### 3.2. Стиль компонентов

- **Composition API** с `<script setup lang="ts">` — всегда
- Секции в порядке: `<template>`, `<script setup lang="ts">`, `<style scoped>` (если нужен)
- Каждый компонент — в отдельном файле

### 3.3. Stores (Pinia)

- Options API стиль (как в reh2): `state`, `getters`, `actions`
- Имя store — строковый id: `defineStore('user', { ... })`
- HMR-поддержка:
  ```ts
  if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useUserStore, import.meta.hot));
  }
  ```

### 3.4. Роутинг

- `createWebHistory` (HTML5 History API)
- Path-параметр для документа: `/docs/:docName`
- Гарды маршрутов — через `beforeEnter` (как в reh2)
- `meta: { no_menu: true }` — для страниц без панели инструментов

### 3.5. TypeScript

- `tsconfig.json` с references на `tsconfig.app.json` и `tsconfig.node.json`
- Алиас `@` → `./src` (и в tsconfig, и в vite.config.ts)
- `env.d.ts` с `/// <reference types="vite/client" />`

---

## 4. Конфигурация

### 4.1. Vite (`vite.config.ts`)

```ts
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';

export default defineConfig({
  plugins: [
    vue(),
    vuetify(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
```

### 4.2. ESLint (`eslint.config.mjs`)

Flat config (ESLint 9), как в reh2:

```ts
import pluginVue from 'eslint-plugin-vue';
import vueTsEslintConfig from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default [
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,tsx}'],
  },
  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**'],
  },
  ...pluginVue.configs['flat/essential'],
  ...vueTsEslintConfig(),
  skipFormatting,
  {
    rules: {
      'max-len': ['error', { code: 120 }],
      'no-console': 'error',
      'no-alert': 'error',
      'no-debugger': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
];
```

### 4.3. Vuetify (`src/plugins/vuetify.ts`)

```ts
import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';

export default createVuetify({
  theme: {
    defaultTheme: 'light',
  },
});
```

### 4.4. Точка входа (`src/main.ts`)

```ts
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import vuetify from './plugins/vuetify';
import { createPinia } from 'pinia';
import '@/assets/styles/index.css';

const pinia = createPinia();

const app = createApp(App)
  .use(pinia)
  .use(router)
  .use(vuetify);

app.mount('#app');
```

---

## 5. Архитектура приложения (под задачу)

### 5.1. App.vue

- `<v-app>` — обёртка Vuetify
- `<v-app-bar>` — панель инструментов (тулбар)
  - Кнопки тулбара (пока одна — «Ввести имя пользователя»)
  - Справа — отображение имени пользователя
- `<v-main>` — область контента (`<router-view />`)
- Модальное окно ввода имени — через `<v-dialog>` в отдельном компоненте

### 5.2. Store: `user.ts`

```ts
state: { userName: string }       // имя пользователя (пусто по умолчанию)
getters: { hasUserName: boolean } // задано ли имя
actions: { setUserName(name) }    // установить имя
```

### 5.3. Store: `app.ts`

```ts
state: { userNameDialogOpen: boolean }  // открыто ли модальное окно
actions: { toggleUserNameDialog() }
```

### 5.4. Router

```ts
routes:
  /docs/:docName  → DocumentPage (страница редактора)
  /               → redirect на /docs/default
```

### 5.5. Логика имени пользователя

- Имя вводится **только через модальное окно** (`<v-dialog>`)
- Имя **не сохраняется** между сессиями (только в Pinia state, без persist)
- Если имя не задано → вместо редактора показывается **«Имя не задано»**
- Имя отображается в правой части панели инструментов

---

## 6. NPM-скрипты

```json
{
  "scripts": {
    "dev": "vite --port 3000 --host localhost",
    "build": "run-p type-check \"build-only {@}\" --",
    "build-only": "vite build",
    "type-check": "vue-tsc --build --force",
    "preview": "vite preview --port 8080 --host localhost",
    "lint": "eslint . && prettier --check ./",
    "lint:fix": "eslint . --fix && prettier --write ./"
  }
}
```

---

## 7. Деплой

- Статический билд (`vite build`) → папка `dist/`
- Деплой через **GitHub Pages** (GitHub Actions workflow)
- `base` в Vite — настроить под имя репозитория (для GitHub Pages)

---

## 8. Сводная таблица: что берём из reh2/web

| Элемент | Берём? | Комментарий |
|---|---|---|
| Vue 3 + TS + Vite | ✅ | Основа |
| Vuetify 3 | ✅ | UI-компоненты |
| Pinia | ✅ | Состояние |
| Vue Router 4 | ✅ | Маршрутизация |
| ESLint flat config | ✅ | Линтинг |
| Prettier | ✅ | Форматирование |
| Структура `src/` | ✅ | Папки components, stores, router, plugins, utils |
| Префикс `C` для shared | ✅ | Именование общих компонентов |
| Composition API + `<script setup>` | ✅ | Стиль компонентов |
| Алиас `@` | ✅ | Импорт из src/ |
| HMR для stores | ✅ | acceptHMRUpdate |
| vue-i18n | ❌ | MVP, один язык |
| axios / openapi-generator | ❌ | addmultiplayer SDK |
| Docker / nginx | ❌ | GitHub Pages |
| Тесты (Cypress/Vitest) | ❌ | Не на первом этапе |
| Тема (dark/light) | ❌ | Не нужна для MVP |
| showcase3 / mellophone | ❌ | Специфика reh2 |