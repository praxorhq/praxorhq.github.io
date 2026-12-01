import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import { getCollection, render } from 'astro:content'
import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import reactServerRenderer from '@astrojs/react/server.js'
import { SITE, HUB } from '../site'

// RSS со статьями, новые сверху. Полный текст статьи рендерит Container API:
// у Markdoc-контента нет готовой HTML-строки.
export const GET: APIRoute = async () => {
  const container = await AstroContainer.create()
  // в статьях есть React-компонент (чек-лист готовности)
  container.addServerRenderer({ name: '@astrojs/react', renderer: reactServerRenderer })
  container.addClientRenderer({ name: '@astrojs/react', entrypoint: '@astrojs/react/client.js' })
  const articles = (await getCollection('articles')).sort((a, b) => b.data.date.localeCompare(a.data.date))
  return rss({
    title: 'Праксор — материалы об AI SDLC',
    description: 'Практические руководства по внедрению AI-агентов в разработку',
    site: `${SITE}/${HUB}/`,
    customData: '<language>ru</language><copyright>© Праксор</copyright>',
    items: await Promise.all(
      articles.map(async (article) => {
        const { Content } = await render(article)
        return {
          title: article.data.title,
          link: `${SITE}/${article.id}/`,
          pubDate: new Date(article.data.date),
          description: article.data.description,
          content: await container.renderToString(Content),
        }
      }),
    ),
  })
}
