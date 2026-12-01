import Markdoc, { type Node } from '@markdoc/markdoc'
import type { Article } from '../content.config'
import { SITE, HUB } from '../site'

// Разметка schema.org для главной и статей

const ORG = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#org`,
  name: 'Праксор',
  url: `${SITE}/`,
}

export const HOME_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...ORG,
      email: 'hello@praxor.ru',
      logo: `${SITE}/icon-512.png`,
      image: `${SITE}/og-index.png`,
      description:
        'Выстраиваем AI SDLC: за 3 месяца внедряем AI-агентов в процесс разработки на пилотной команде и измеряем влияние на скорость и качество.',
      areaServed: 'RU',
      knowsAbout: ['AI SDLC', 'Harness engineering', 'Агентная разработка', 'Spec-driven development', 'DORA-метрики'],
      founder: [
        { '@type': 'Person', name: 'Асхат Уразбаев', jobTitle: 'Сооснователь, стратегия и работа с топ-менеджментом' },
        {
          '@type': 'Person',
          name: 'Кирилл Мокевнин',
          jobTitle: 'Сооснователь, инженерные практики и подготовка команд',
        },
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

// Текст узла Markdoc: обычный текст и инлайновый код, переносы строк как в HTML
function text(node: Node): string {
  if (node.type === 'text' || node.type === 'code') return String(node.attributes.content)
  if (node.type === 'softbreak') return '\n'
  return node.children.map(text).join('')
}

// Вопросы для FAQPage — из блоков {% faq %}: заголовок h3 и первый абзац после него
export function faq(body: string) {
  const items: { q: string; a: string }[] = []
  for (const node of Markdoc.parse(body).walk()) {
    if (node.type !== 'tag' || node.tag !== 'faq') continue
    node.children.forEach((h, i) => {
      const answer = node.children[i + 1]
      if (h.type === 'heading' && h.attributes.level === 3 && answer?.type === 'paragraph') {
        items.push({ q: text(h).trim(), a: text(answer).trim() })
      }
    })
  }
  return items
}

export function articleLd({ id, data: p, body = '' }: Article) {
  const url = `${SITE}/${id}/`
  const crumbs: object[] = [{ '@type': 'ListItem', position: 1, name: 'Праксор', item: `${SITE}/` }]
  if (id !== HUB) crumbs.push({ '@type': 'ListItem', position: 2, name: 'AI SDLC', item: `${SITE}/${HUB}/` })
  crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: p.crumb, item: url })
  const graph: object[] = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: p.h1,
      description: p.description,
      inLanguage: 'ru',
      datePublished: p.date,
      dateModified: p.modified ?? p.date,
      mainEntityOfPage: url,
      author: { '@id': `${SITE}/#org` },
      publisher: { '@id': `${SITE}/#org` },
      about: p.about,
    },
    { '@type': 'BreadcrumbList', itemListElement: crumbs },
    ORG,
  ]
  const qa = faq(body)
  if (qa.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: qa.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
