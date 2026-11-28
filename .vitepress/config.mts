import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import container from 'markdown-it-container'
import { defineConfig, type DefaultTheme, type HeadConfig } from 'vitepress'
import llmstxt from 'vitepress-plugin-llms'
import { RssPlugin } from 'vitepress-plugin-rss'
import { buildEndGenerateOpenGraphImages } from '@nolebase/vitepress-plugin-og-image/vitepress'
import { SITE, CATALOG, METRIKA_ID, type ArticleMeta } from './site'

// пакет geist не экспортирует файлы шрифтов через exports, берём их прямо из node_modules
const GEIST = path.resolve(__dirname, '../node_modules/geist/dist/fonts/geist-sans')
const HUB = 'ai-sdlc'
const SRC = path.resolve(__dirname, '../src')
const HOME_OG_TITLE = 'Выстраиваем AI SDLC на пилотной команде за\u00a03\u00a0месяца'

const fm = (slug: string) => matter.read(path.join(SRC, slug, 'index.md')).data as ArticleMeta
const item = (slug: string): DefaultTheme.SidebarItem => ({ text: fm(slug).h1, link: `/${slug}/` })

// Карта сайта для плагинов: по ней vitepress-plugin-llms собирает оглавление llms.txt,
// а og-image рисует картинки превью (заголовок берётся из text). Сама тема sidebar не показывает.
const SIDEBAR: DefaultTheme.SidebarItem[] = [
  { text: 'Компания', items: [{ text: HOME_OG_TITLE, link: '/' }, item(HUB)] },
  ...CATALOG.map(([text, slugs]) => ({ text, items: slugs.map(item) })),
]

// Счётчик Метрики вставляем в HTML при сборке, а не через head: теги из head
// VitePress пересобирает на клиенте и мог бы выполнить init повторно.
// Просмотры при переходах между страницами считает theme/metrika.ts.
const METRIKA = `<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}', 'ym');

    ym(${METRIKA_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>`
// noscript — в начале body: в head его <div> при разборе HTML без JS (так разбирает
// rehype в og-image) выносится наружу, и пиксель срабатывает у всех
const METRIKA_NOSCRIPT = `<noscript><div><img src="https://mc.yandex.ru/watch/${METRIKA_ID}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`

const ORG = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#org`,
  name: 'Праксор',
  url: `${SITE}/`,
}

const HOME_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...ORG,
      email: 'hello@praxor.ru',
      logo: `${SITE}/icon-512.png`,
      image: `${SITE}/og-index.png`,
      description: 'Выстраиваем AI SDLC: за 3 месяца внедряем AI-агентов в процесс разработки на пилотной команде и измеряем влияние на скорость и качество.',
      areaServed: 'RU',
      knowsAbout: ['AI SDLC', 'Harness engineering', 'Агентная разработка', 'Spec-driven development', 'DORA-метрики'],
      founder: [
        { '@type': 'Person', name: 'Асхат Уразбаев', jobTitle: 'Сооснователь, стратегия и работа с топ-менеджментом' },
        { '@type': 'Person', name: 'Кирилл Мокевнин', jobTitle: 'Сооснователь, инженерные практики и подготовка команд' },
        { '@type': 'Person', name: 'Алексей Могильников', jobTitle: 'Сооснователь, архитектура AI-внедрений' },
        { '@type': 'Person', name: 'Сергей Липчанский', jobTitle: 'Сооснователь, управление внедрением' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Праксор',
      inLanguage: 'ru',
      publisher: { '@id': `${SITE}/#org` },
    },
  ],
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' }
const text = (html: string) =>
  html.replace(/<[^>]+>/g, '').replace(/&(#?\w+);/g, (m, e) => ENTITIES[e] ?? m).trim()

// Вопросы для FAQPage берём из отрендеренного блока ::: faq
function faq(content: string) {
  const items: { q: string; a: string }[] = []
  for (const [, block] of content.matchAll(/<div class="a-faq">([\s\S]*?)<\/div>/g)) {
    for (const [, q, a] of block.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
      items.push({ q: text(q), a: text(a) })
    }
  }
  return items
}

function articleLd(p: ArticleMeta, content: string) {
  const url = `${SITE}/${p.slug}/`
  const crumbs: object[] = [{ '@type': 'ListItem', position: 1, name: 'Праксор', item: `${SITE}/` }]
  if (p.slug !== HUB) crumbs.push({ '@type': 'ListItem', position: 2, name: 'AI SDLC', item: `${SITE}/${HUB}/` })
  crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: p.crumb, item: url })
  const graph: object[] = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: p.h1,
      description: p.description,
      inLanguage: 'ru',
      datePublished: p.date,
      dateModified: p.modified || p.date,
      mainEntityOfPage: url,
      author: { '@id': `${SITE}/#org` },
      publisher: { '@id': `${SITE}/#org` },
      about: p.about || [],
    },
    { '@type': 'BreadcrumbList', itemListElement: crumbs },
    ORG,
  ]
  const qa = faq(content)
  if (qa.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: qa.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const meta = (property: string, content: string): HeadConfig => ['meta', { property, content }]
const ld = (data: object): HeadConfig => ['script', { type: 'application/ld+json' }, JSON.stringify(data, null, 1)]

const updated = (p: ArticleMeta) => p.modified || p.date

export default defineConfig({
  srcDir: 'src',
  lang: 'ru',
  title: 'Праксор',
  titleTemplate: ':title — Праксор',
  appearance: false,
  // отступ при переходе к якорю: под шапкой 60px, как scroll-margin-top у заголовков статей
  scrollOffset: 84,
  description: '',

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#FBFAF8' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Праксор — материалы об AI SDLC', href: `${SITE}/feed.xml` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap' }],
  ],

  vue: {
    // лендинг свёрстан инлайновыми элементами, пробелы между ними значимы
    template: { compilerOptions: { whitespace: 'preserve' } },
  },

  markdown: {
    // «AGENTS.md» и «CLAUDE.md» в тексте не должны становиться ссылками
    linkify: false,
    headers: { level: [2] },
    // id только у h2, без ссылок-якорей рядом с заголовками
    anchor: { level: [2], permalink: () => {}, tabIndex: false },
    externalLinks: { target: '_blank', rel: 'noopener' },
    codeCopyButtonTitle: 'Скопировать',
    config(md) {
      const blocks: Record<string, string> = { faq: 'a-faq', prx: 'a-prx', note: 'a-note', copy: 'a-copyblock' }
      for (const [name, cls] of Object.entries(blocks)) {
        md.use(container, name, {
          render: (tokens: { nesting: number }[], idx: number) => (tokens[idx].nesting === 1 ? `<div class="${cls}">\n` : '</div>\n'),
        })
      }
      md.renderer.rules.table_open = () => '<div class="a-tbl"><table>\n'
      md.renderer.rules.table_close = () => '</table></div>\n'
    },
  },

  transformHead({ pageData, content }) {
    const fm = pageData.frontmatter
    if (pageData.relativePath === '404.md') {
      return [['meta', { name: 'robots', content: 'noindex' }]]
    }
    if (fm.layout === 'home') {
      return [
        meta('og:title', fm.title),
        meta('og:description', fm.ogDescription),
        meta('og:type', 'website'),
        meta('og:url', `${SITE}/`),
        meta('og:site_name', 'Праксор'),
        meta('og:locale', 'ru_RU'),
        ['link', { rel: 'canonical', href: `${SITE}/` }],
        ld(HOME_LD),
      ]
    }
    const p = { ...(fm as ArticleMeta), slug: pageData.relativePath.replace(/\/index\.md$/, '') }
    const url = `${SITE}/${p.slug}/`
    return [
      ['link', { rel: 'canonical', href: url }],
      meta('og:title', `${p.title} — Праксор`),
      meta('og:description', p.description),
      meta('og:url', url),
      meta('og:site_name', 'Праксор'),
      meta('og:locale', 'ru_RU'),
      meta('article:published_time', p.date),
      meta('article:modified_time', updated(p)),
      ld(articleLd(p, content)),
    ]
  },

  transformHtml: (html) =>
    html.replace('</head>', `${METRIKA}\n</head>`).replace(/<body[^>]*>/, (body) => `${body}\n${METRIKA_NOSCRIPT}`),

  // lastmod в sitemap.xml берётся из истории git
  lastUpdated: true,
  sitemap: { hostname: SITE, transformItems: (items) => items.filter((i) => !i.url.startsWith('404')) },

  themeConfig: { sidebar: SIDEBAR },

  vite: {
    plugins: [
      llmstxt({
        domain: SITE,
        injectLLMHint: false,
        ignoreFiles: ['404.md'],
        title: 'Праксор',
        customLLMsTxtTemplate: '# {title}\n\n> {description}\n\n{details}\n\n## Материалы\n\n{toc}',
        description: 'Праксор выстраивает AI SDLC в инженерных командах: за 3 месяца внедряет AI-агентов в процесс разработки на пилотной команде и измеряет эффект DORA-метриками и AI-метриками против стартового замера.',
        details: 'Сайт на русском языке. Основатели: Асхат Уразбаев, Кирилл Мокевнин, Алексей Могильников, Сергей Липчанский. Связаться: hello@praxor.ru.',
      }),
      RssPlugin({
        title: 'Праксор — материалы об AI SDLC',
        description: 'Практические руководства по внедрению AI-агентов в разработку',
        baseUrl: SITE,
        link: `${SITE}/${HUB}/`,
        filename: 'feed.xml',
        language: 'ru',
        copyright: '© Праксор',
        author: { name: 'Праксор', email: 'hello@praxor.ru' },
        icon: false,
        log: false,
      }),
    ],
  },

  buildEnd: buildEndGenerateOpenGraphImages({
    baseUrl: SITE,
    templateSvgPath: path.resolve(__dirname, 'og-template.svg'),
    // resvg не умеет выбирать толщину у вариативного шрифта, поэтому Geist — статические файлы из пакета geist
    svgFontBuffers: [
      path.join(GEIST, 'Geist-Regular.ttf'),
      path.resolve(__dirname, 'fonts/JetBrainsMono.ttf'),
    ].map((f) => fs.readFileSync(f)),
    maxCharactersPerLine: 28,
    category: { byCustomGetter: (page) => (page.link === '/' ? 'AI SDLC-КОНСАЛТИНГ' : 'МАТЕРИАЛЫ') },
  }),
})
