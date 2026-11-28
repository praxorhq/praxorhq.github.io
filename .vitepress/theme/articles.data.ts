import { createContentLoader } from 'vitepress'
import type { ArticleMeta } from '../site'

declare const data: Record<string, ArticleMeta>
export { data }

// Метаданные всех статей по slug: для «Читать дальше» и каталога
export default createContentLoader('*/index.md', {
  transform(raw) {
    const out: Record<string, ArticleMeta> = {}
    for (const { url, frontmatter } of raw) {
      const slug = url.replace(/^\/|\/$/g, '')
      out[slug] = { ...(frontmatter as ArticleMeta), slug }
    }
    return out
  },
})
