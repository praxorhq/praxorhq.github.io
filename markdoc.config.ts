import { defineMarkdocConfig, component, nodes, Markdoc } from '@astrojs/markdoc/config'
import type { Schema } from '@markdoc/markdoc'

// {% faq %}, {% prx %}, {% note %} — обёртка с классом
const box = (cls: string): Schema => ({
  transform: (node, config) => new Markdoc.Tag('div', { class: cls }, node.transformChildren(config)),
})

export default defineMarkdocConfig({
  tags: {
    // вопросы из faq попадают ещё и в FAQPage (src/lib/seo.ts)
    faq: box('a-faq'),
    prx: box('a-prx'),
    note: box('a-note'),
    // код с кнопкой копирования
    copy: { render: component('./src/components/CopyBlock.astro') },
    catalog: { render: component('./src/components/Catalog.astro'), selfClosing: true },
    'readiness-check': { render: component('./src/components/Readiness.astro'), selfClosing: true },
  },
  nodes: {
    // широкие таблицы прокручиваются внутри обёртки
    table: {
      ...nodes.table,
      transform: (node, config) =>
        new Markdoc.Tag('div', { class: 'a-tbl' }, [
          new Markdoc.Tag('table', node.transformAttributes(config), node.transformChildren(config)),
        ]),
    },
    // внешние ссылки открываются в новой вкладке
    link: {
      ...nodes.link,
      transform(node, config) {
        const attrs = node.transformAttributes(config)
        const external = /^https?:\/\//.test(attrs.href) ? { target: '_blank', rel: 'noopener' } : {}
        return new Markdoc.Tag('a', { ...attrs, ...external }, node.transformChildren(config))
      },
    },
  },
})
