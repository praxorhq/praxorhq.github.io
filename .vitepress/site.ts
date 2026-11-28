// Общие константы сайта: нужны и теме, и сборке (head, llms.txt, лента)

export const SITE = 'https://praxor.ru'
export const METRIKA_ID = 112577477

// Группы материалов: каталог на /ai-sdlc/, страница 404 и llms.txt
export const CATALOG: [string, string[]][] = [
  ['Внедрение', ['vnedrenie-ii-v-razrabotku', 'ai-pilot-templates']],
  ['Подход', ['harness-engineering', 'spec-driven-development', 'agentic-development', 'context-engineering', 'multi-agent-development']],
  ['Практики', ['agents-md', 'agents-md-templates', 'claude-md', 'ai-code-review', 'ai-test-generation', 'llm-gateway']],
  ['Метрики', ['dora-metrics', 'ai-impact-metrics']],
]

export interface ArticleMeta {
  slug: string
  title: string
  h1: string
  crumb: string
  description: string
  lead: string
  date: string
  modified?: string
  read: number
  about?: string[]
  related?: string[]
}
