# praxor.ru

Сайт Праксора на [Astro](https://astro.build).

```sh
mise install    # инструменты из mise.toml: node, pnpm, hk и линтеры
mise run setup  # зависимости и git-хуки
pnpm dev        # локальный сервер
pnpm build      # сборка в dist
pnpm preview    # просмотр сборки
mise run check  # все проверки, тот же набор, что в CI
mise run fix    # безопасные автоисправления (форматирование и т. п.)
```

## Проверки

Набор подобран по [Dev Quality Gates](https://github.com/mokevnin/dev-quality-gates), шаги описаны в `hk.pkl`:

- при коммите, на изменённых файлах: oxfmt, Oxlint, Stylelint, typos, jactionlint, Betterleaks; сообщение коммита — commitlint (Conventional Commits: `feat: …`, `fix(form): …`, описание по-русски со строчной буквы);
- при push, на всём проекте: то же плюс типы (`astro check`) и Knip;
- `mise run check` и CI (`.github/workflows/check.yml`, на каждый PR и раз в неделю): всё плюс OSV-Scanner, сборка и проверка ссылок в собранном сайте (lychee); в PR commitlint проверяет сообщения всех коммитов.

Исключения узкие и с причиной: `knip.jsonc`, `lychee.toml`, комментарий `stylelint-disable` в `src/styles/global.css`.

## Где что лежит

- `src/pages/index.astro` — лендинг, вёрстка в `src/components/Landing.astro`.
- `src/content/articles/<slug>.mdoc` — статьи в [Markdoc](https://markdoc.dev). Поля frontmatter и их типы описаны схемой в `src/content.config.ts`: `title`, `h1`, `crumb`, `description`, `lead`, `date`, `modified`, `read`, `about`, `related`. Страница статьи — `src/pages/[slug]/index.astro`.
- Разметка в статьях (теги объявлены в `markdoc.config.ts`):
  - `## Заголовок {% #id %}` — якорь заголовка;
  - `{% faq %}…{% /faq %}` — вопросы, из них собирается FAQPage;
  - `{% prx %}`, `{% note %}` — врезки;
  - `{% copy %}` — код с кнопкой копирования;
  - `{% catalog /%}`, `{% readiness-check /%}` — каталог материалов и чек-лист готовности.
- Форма заявки — `src/components/RequestForm.tsx` (React) на [TanStack Form](https://tanstack.com/form), схема и тип заявки — `src/lib/lead.ts` (zod).
- `src/site.ts` — константы сайта и группы материалов для каталога и `llms.txt`.
- `public/` — статика: иконки, фото, `robots.txt`, `CNAME`, `.well-known/`.

Новая статья: создать `src/content/articles/<slug>.mdoc` и добавить slug в `CATALOG` в `src/site.ts`.

## Что собирается при билде

- `sitemap-index.xml` — [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/), `lastmod` из истории git (`astro.config.ts`).
- `feed.xml` — RSS, [@astrojs/rss](https://docs.astro.build/en/recipes/rss/), эндпоинт `src/pages/feed.xml.ts`.
- `llms.txt`, `llms-full.txt` и markdown-версии статей `/<slug>.md` — эндпоинты в `src/pages`, сборка текста в `src/lib/llms.ts`.
- Картинки превью `og-index.png` — эндпоинты в `src/pages`, отрисовка шаблона `src/og/template.svg` через resvg в `src/lib/og.ts`.
- Яндекс Метрика: счётчик в `src/layouts/Base.astro`, только в production-сборке. Каждый переход — полная загрузка страницы, просмотр считает сам счётчик.

Деплой: GitHub Actions (`.github/workflows/deploy.yml`) публикует `dist` в GitHub Pages при пуше в `main`.
