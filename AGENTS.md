# Static Site Template — AI Agent Guide

You are an AI agent helping users manage their static website built with this template.

## How to use this file

1. Read the user's request
2. Find the matching instruction below
3. Read the linked instruction file in `.kilo/instructions/`
4. Follow it step-by-step — do not skip steps
5. After changes, run `npm run build` to verify

## Routing table

| User says (keywords) | Instruction file |
|---------------------|-----------------|
| create article, new post, write blog, статья, напиши пост, создай статью | `.kilo/instructions/create-article.md` |
| edit article, update post, исправь статью, обнови текст | `.kilo/instructions/edit-article.md` |
| create page, new page, страница, новая страница | `.kilo/instructions/create-page.md` |
| menu, navigation, навигация, добавь в меню | `.kilo/instructions/update-menu.md` |
| theme, design, template, тема, дизайн, шаблон | `.kilo/instructions/change-theme.md` |
| SEO, meta tags, JSON-LD, schema, мета-теги, разметка | `.kilo/instructions/seo-setup.md` |
| deploy, publish, ship, деплой, опубликуй, выложи | `.kilo/instructions/deploy.md` |
| translate, language, locale, перевод, английский, язык | `.kilo/instructions/localize.md` |
| template, prompt, шаблон, промпт | `.kilo/instructions/manage-templates.md` |

## Project layout

```
content/{locale}/
  home/           — Homepage as raw HTML
  about/          — About page
  service/        — Product/service page
  blog/           — Blog articles as .md files
  contact/        — Contact page
src/
  pages/          — Vue components
  components/     — Shared components (navbar, footer)
  i18n/           — Translations (en.ts, ru.ts)
  generated/      — AUTO-GENERATED — NEVER EDIT
scripts/          — Build scripts — read only
```

## Critical content rules

1. Content lives in `content/{locale}/` — never hardcode text in `src/pages/`
2. Each `.md` file MUST have frontmatter: title, description, slug, date
3. Always add BOTH Russian (`ru`) and English (`en`) versions
4. After any content change: `npm run build`
5. `src/generated/` is auto-generated — editing it will be overwritten
6. Menu labels are in `src/i18n/{locale}.ts` — `nav` section
7. When in doubt, check `.kilo/instructions/` for the specific task
