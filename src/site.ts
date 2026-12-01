// Общие константы сайта: нужны и страницам, и сборке (sitemap, llms.txt, лента)

export const SITE = 'https://praxor.ru'
export const METRIKA_ID = 112577477

// Обзорная статья: от неё строятся крошки и ссылка ленты
export const HUB = 'ai-sdlc'

// Группы материалов: каталог на /ai-sdlc/, страница 404 и llms.txt
export const CATALOG: [string, string[]][] = [
  ['Внедрение', ['vnedrenie-ii-v-razrabotku', 'ai-pilot-templates']],
  [
    'Подход',
    [
      'harness-engineering',
      'spec-driven-development',
      'agentic-development',
      'context-engineering',
      'multi-agent-development',
    ],
  ],
  [
    'Практики',
    ['agents-md', 'agents-md-templates', 'claude-md', 'ai-code-review', 'ai-test-generation', 'llm-gateway'],
  ],
  ['Метрики', ['dora-metrics', 'ai-impact-metrics']],
]

export const HOME = {
  title: 'Праксор — AI SDLC для инженерных команд',
  description:
    'Праксор выстраивает AI SDLC: за 3 месяца внедряем AI-агентов в процесс разработки на пилотной команде, измеряем влияние на скорость и качество и готовим систему к масштабированию.',
  ogDescription:
    'За 3 месяца выстраиваем AI SDLC на пилотной команде: внедряем AI-агентов в процесс разработки, измеряем влияние на скорость и качество.',
  ogTitle: 'Выстраиваем AI SDLC на пилотной команде за 3 месяца',
}
