# praxor.ru

Сайт Праксора на [VitePress](https://vitepress.dev) со своей темой.

```sh
pnpm install
pnpm dev      # локальный сервер
pnpm build    # сборка в .vitepress/dist
pnpm preview  # просмотр сборки
pnpm typecheck  # проверка типов (vue-tsc), идёт и в CI перед сборкой
```

## Где что лежит

- `src/index.md` — лендинг, вёрстка в `.vitepress/theme/components/Landing.vue`.
- `src/<slug>/index.md` — статьи. Во frontmatter: `title`, `h1`, `crumb`, `description`, `lead`, `date`, `modified`, `read`, `about`, `related`.
- Блоки в статьях: `::: faq` (вопросы, из них собирается FAQPage), `::: prx`, `::: note`, `::: copy` (код с кнопкой копирования), компоненты `<Catalog />` и `<ReadinessCheck />`.
- Форма заявки — `.vitepress/theme/components/RequestForm.vue` на [TanStack Form](https://tanstack.com/form), схема и тип заявки — `.vitepress/theme/lead.ts` (zod).
- `.vitepress/site.ts` — группы материалов для каталога, `llms.txt` и картинок превью.
- `src/public/` — статика: иконки, фото, `robots.txt`, `CNAME`, `.well-known/`.

Новая статья: создать `src/<slug>/index.md` и добавить slug в `CATALOG` в `.vitepress/site.ts`.

## Что собирается при билде

- `sitemap.xml` — встроенный sitemap VitePress, `lastmod` из истории git.
- `feed.xml` — RSS, [vitepress-plugin-rss](https://github.com/ATQQ/sugar-blog/tree/master/packages/vitepress-plugin-rss).
- `llms.txt`, `llms-full.txt` и markdown-версии статей — [vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms).
- Картинки превью `og-index.png` — [@nolebase/vitepress-plugin-og-image](https://nolebase-integrations.ayaka.io/pages/en/integrations/vitepress-plugin-og-image/) по шаблону `.vitepress/og-template.svg`.
- Яндекс Метрика: счётчик вставляется в HTML при сборке (`transformHtml`), переходы между страницами считает `.vitepress/theme/metrika.ts`. В `pnpm dev` счётчика нет.

Деплой: GitHub Actions (`.github/workflows/deploy.yml`) публикует `.vitepress/dist` в GitHub Pages при пуше в `main`.
