### Документация проекта ra-composition-cards

#### Описание

Проект представляет собой React-приложение с карточками, использующее TypeScript и Sass для стилизации.
В проекте применяется Bootstrap 5 для базовых стилей и компонентов.

#### Карточки содержат следующие свойства:

**interface ICardProps:**
className: string;
position: string;
alt: string;
title: string;
**interface ICardTextProps:**
title: string;
text: string;
children?: React.ReactNode;
**interface ICardLink:**
link: string;
text: string;

Осуществляется переход по ссылке при клике на информационный ресурс.

#### Структура проекта

- `src/` — исходный код приложения
  - `App.tsx` — главный компонент приложения
  - `App.scss` — основные стили приложения, импорт Bootstrap через Sass
  - `components/` — папка с React-компонентами карточек
  - `main.tsx` — точка входа приложения
- `public/` — статические файлы (иконки, манифест и т.д.)
- `vite.config.ts` — конфигурация сборщика Vite
- `package.json` — зависимости и скрипты проекта

#### Используемые технологии

- React 19 с TypeScript
- Sass (SCSS) для стилей
- Bootstrap 5 (через Sass)
- Vite — сборщик и дев-сервер
- ESLint и Prettier для линтинга и форматирования

#### Сборка и запуск

- Установка зависимостей:
  ```bash
  yarn install
  ```
- Запуск в режиме разработки:
  ```bash
  yarn dev
  ```
- Сборка для продакшена:
  ```bash
  yarn build
  ```
- Предпросмотр собранного приложения:
  ```bash
  yarn preview
  ```

#### Особенности и исправления

- В проекте использован импорт Bootstrap через Sass с помощью `@use` вместо устаревшего `@import` для совместимости с Dart Sass 3.0.0 и выше.
- В конфигурации Vite добавлена опция `quietDeps: true` для подавления предупреждений из зависимостей Sass.
- Все стили карточек и логотипа находятся в `src/App.scss`.
- Используется современный React с хуками и функциональными компонентами.

#### Рекомендации по развитию

- Добавить тесты компонентов.
- Расширить документацию по API компонентов.
- Рассмотреть миграцию на CSS-модули или styled-components для изоляции стилей.

#### Автор: N.Yurchenko

Контакты:
Email: NMYurchenko@outlook.com, yurch-nina@yandex.ru

GitHub: https://github.com/NMYurchenko-max/

[Лицензия](LICENSE)
