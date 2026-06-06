# SEO Standard Article Template

## Purpose

Generate standard informational articles with clear structure, SEO-optimized for traditional search engines. Simpler than GEO template, faster to generate.

## When to Use

- How-to guides and tutorials
- Product/service overview articles
- Industry news and trends
- List articles ("Top 10 ways to...")
- Beginner-friendly explainers

## Required Variables

| Variable | Example | Description |
|---|---|---|
| `{article_title}` | "Как выбрать VPS для статического сайта" | H1 title, ≤70 chars |
| `{key_keyword}` | "kak-vybrat-vps-staticheskij-sajt" | URL slug, kebab-case Latin |
| `{search_intent}` | "информационный" / "транзакционный" / "навигационный" | Search intent type |
| `{main_topic}` | "Выбор VPS хостинга" | Core topic |
| `{company_name}` | "Ваша Компания" | Brand name |
| `{source_facts}` | "Список фактов" | Data to use |
| `{primary_cta}` | "Попробовать бесплатно" | Call to action |

## Master Prompt

```
Сгенерируй статью для сайта на GitHub CMS.
Тема: {article_title}
Поисковой интент: {search_intent}

КОНТЕКСТ:
- Компания: {company_name}
- Основная тема: {main_topic}

ФАКТЫ:
{source_facts}

ФОРМАТ: Markdown файл с YAML frontmatter. Начни с `---`, закончи блоком cta.

---

СТРУКТУРА:

<!-- @block: answer-first -->
Прямой ответ на вопрос статьи. 2-3 предложения.
Если {search_intent} = транзакционный — включи преимущество продукта.
Если = информационный — дай ключевой тезис с цифрой.

<!-- @block: key-facts -->
## Ключевые моменты

3-5 фактов в маркированном списке с жирными цифрами.
Каждый факт из source_facts с указанием источника в скобках.

## Введение

2-3 параграфа:
- Параграф 1: Почему эта тема важна (контекст, цифры из source_facts)
- Параграф 2: Что вы узнаете из статьи (краткий обзор разделов)

## [Основной раздел 1 — название по теме]

3-5 параграфов основного контента. Используй:
- Жирный текст для ключевых утверждений
- Маркированные списки для перечислений
- Таблицы для сравнений (Bootstrap 5)
- Карточки для выделения важного

Пример карточки:
<div class="card border-0 bg-light p-3 mb-3">
**Важно:** [ключевая мысль]
</div>

## [Основной раздел 2 — название по теме]

Продолжение основного контента.

## Пошаговое руководство

Если {search_intent} = информационный или транзакционный:

### 1. [Название шага]
Конкретное действие + результат. 2-3 предложения.

### 2. [Название шага]
[Продолжить 3-6 шагов]

## Сравнение (если релевантно)

<div class="table-responsive">
<table class="table table-striped">
<thead><tr><th>Параметр</th><th>Вариант А</th><th>Вариант Б</th></tr></thead>
<tbody>
[3-5 строк сравнения]
</tbody>
</table>
</div>

<!-- @block: faq -->
## FAQ

**Q: [Вопрос по теме]?**
**A:** [40-80 слов, прямой ответ]

[5-8 вопросов]

<!-- @block: cta -->
## {primary_cta}

<div class="bg-light p-4 rounded-3">
<h3>[Заголовок CTA]</h3>
<p>[1-2 предложения]</p>
<a href="{contact_link}" class="btn btn-primary">[Текст кнопки]</a>
</div>
```

## Output Contract

Same as GEO template:
1. Valid YAML frontmatter, canonical fields
2. Block markers: `answer-first`, `key-facts`, `faq`, `cta`
3. Bootstrap 5 within allowlist
4. No secrets, no scripts, no iframes
5. File: `content/blog/{YYYY-MM-DD}-{key_keyword}.md`

## Validation

- [ ] Title ≤70 chars, description ≤160 chars
- [ ] First 120 words address `{search_intent}`
- [ ] At least one statistic from source_facts
- [ ] FAQ has 5+ questions
- [ ] No `[REVIEW REQUIRED]` markers
