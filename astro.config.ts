import { execFileSync } from 'node:child_process'
import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'
import markdoc from '@astrojs/markdoc'
import sitemap from '@astrojs/sitemap'
import { SITE } from './src/site'

// lastmod в sitemap.xml — дата последнего коммита в исходник страницы
function lastCommit(url: string): string | undefined {
  const slug = new URL(url).pathname.replace(/^\/|\/$/g, '')
  const file = slug ? `src/content/articles/${slug}.mdoc` : 'src/pages/index.astro'
  const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim()
  return date ? new Date(date).toISOString() : undefined
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Сжатие без потерь: лендинг свёрстан инлайновыми элементами, переносы строк между ними
  // значимы. Режим 'jsx' (по умолчанию с Astro 7) их бы съел.
  compressHTML: true,
  integrations: [
    vue({
      // тот же режим, что был в VitePress: пробелы между инлайновыми элементами значимы
      template: { compilerOptions: { whitespace: 'preserve' } },
    }),
    // ссылки на скачивание в ai-pilot-templates — обычный HTML
    markdoc({ allowHTML: true }),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize: (item) => ({ ...item, lastmod: lastCommit(item.url) }),
    }),
  ],
})
