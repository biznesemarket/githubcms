# GitHub CMS — шаблон статического сайта

Готовый шаблон для создания статического сайта на Vue 3 + Vite SSG с контентом в Markdown. Двуязычный (RU/EN), с SEO-инфраструктурой из коробки.

## Что внутри

- **Блог** — статьи в `content/{ru,en}/blog/*.md` с YAML frontmatter (title, description, slug, date) и @block-разметкой (hero, answer-first, key-facts, faq, cta)
- **Страницы** — about, contact, privacy, home (каталоги с `index.md`, рендер полной ширины)
- **2 языка:** Русский и Английский (переключатель RU/EN)
- **SEO из коробки:** JSON-LD Schema.org, sitemap.xml, Open Graph, RSS, robots.txt, meta-инъекция
- **Bootstrap 5** адаптивная вёрстка, тёмный navbar, hero-секции

## Быстрый старт

```bash
npm install
npm run dev
```

Сайт будет доступен на `http://localhost:5173`.

## Структура

```
content/{ru,en}/
  blog/       — статьи блога (имя файла: ГГГГ-ММ-ДД-slug.md)
  about/      — страница «О компании»
  contact/    — страница «Контакты»
  privacy/    — политика конфиденциальности
  home/       — главная страница
  pages/      — дополнительные страницы (home-variant-1 и др.)
src/
  pages/      — Vue компоненты
  components/ — общие компоненты (navbar, footer)
  i18n/       — переводы интерфейса (ru.ts, en.ts)
  generated/  — АВТО-ГЕНЕРАЦИЯ, не редактировать
```

## Как наполнить контентом

1. Создайте файл `content/ru/blog/ГГГГ-ММ-ДД-slug.md` (и английскую версию в `content/en/blog/`)
2. Заполните frontmatter: `title`, `description`, `slug`, `date`
3. Напишите текст в Markdown
4. Проверьте и соберите:

```bash
npm run validate:content
npm run build
```

Каждая статья должна существовать в обеих локалях (паритет проверяется `validate:content`).

## Деплой

```bash
npm run build
```

Загрузите папку `dist/` на любой статический хостинг (nginx, GitHub Pages, Netlify, Vercel).

## Лицензия

MIT
