import { getCollection } from 'astro:content'
import type { Article } from '../content.config'
import { SITE, HUB, CATALOG } from '../site'

// llms.txt, llms-full.txt и markdown-версии статей (/<slug>.md) для LLM

const LLMS = {
  title: 'Праксор',
  description:
    'Праксор выстраивает AI SDLC в инженерных командах: за 3 месяца внедряет AI-агентов в процесс разработки на пилотной команде и измеряет эффект DORA-метриками и AI-метриками против стартового замера.',
  details:
    'Сайт на русском языке. Основатели: Асхат Уразбаев, Кирилл Мокевнин, Алексей Могильников, Сергей Липчанский. Связаться: hello@praxor.ru.',
}

const mdUrl = (id: string) => `${SITE}/${id}.md`

// Текст статьи без разметки Markdoc: теги-обёртки и якоря заголовков LLM не нужны
const plain = (body: string) =>
  body
    .replace(/^\{%.*%\}\s*$/gm, '')
    .replace(/ \{% #[\w-]+ %\}$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, '')

// В markdown-версии нет якорей заголовков, поэтому ссылки на разделы (#id) ведут на HTML-страницу
const absoluteAnchors = (md: string, id: string) => md.replaceAll('](#', `](${SITE}/${id}/#`)

export function articleMarkdown({ id, data, body = '' }: Article) {
  return [
    '---',
    `url: ${mdUrl(id)}`,
    `description: ${JSON.stringify(data.description)}`,
    '---',
    '',
    `# ${data.h1}`,
    '',
    stripHtml(data.lead),
    '',
    absoluteAnchors(plain(body), id),
    '',
  ].join('\n')
}

// Статьи в порядке каталога: сначала обзор, потом группы
async function catalogGroups() {
  const articles = new Map((await getCollection('articles')).map((a) => [a.id, a]))
  const groups: [string, string[]][] = [['Компания', [HUB]], ...CATALOG]
  return groups.map(([title, ids]) => ({ title, articles: ids.flatMap((id) => articles.get(id) ?? []) }))
}

export async function llmsTxt() {
  const sections = (await catalogGroups()).map(({ title, articles }) =>
    [`### ${title}`, '', ...articles.map((a) => `- [${a.data.title}](${mdUrl(a.id)}): ${a.data.description}`)].join(
      '\n',
    ),
  )
  return [`# ${LLMS.title}`, `> ${LLMS.description}`, LLMS.details, '## Материалы', ...sections].join('\n\n') + '\n'
}

export async function llmsFullTxt() {
  const articles = (await catalogGroups()).flatMap((g) => g.articles)
  return articles.map(articleMarkdown).join('\n---\n\n')
}
