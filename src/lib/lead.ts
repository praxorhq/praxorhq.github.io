import { z } from 'zod'

// Схема заявки. Из неё выводятся тип формы и проверка; позже ей же будет
// проверять заявку серверная функция.

export const INTENTS = [
  { value: 'Диагностика', title: 'Диагностика', text: '2 недели: архитектура, процессы, стартовые метрики' },
  { value: 'Воркшоп', title: 'Воркшоп с командой', text: 'Запуск на реальных задачах из вашего бэклога' },
  { value: 'Консультация', title: 'Консультация', text: 'Разобрать ситуацию и понять, с чего начинать' },
] as const

const REQUIRED = 'Заполните имя и контакт для связи.'

export const leadSchema = z.object({
  intent: z.enum(['Диагностика', 'Воркшоп', 'Консультация']),
  name: z.string().trim().min(1, REQUIRED),
  company: z.string().trim(),
  contact: z.string().trim().min(1, REQUIRED),
  note: z.string().trim(),
})

export type LeadInput = z.input<typeof leadSchema>
export type Lead = z.output<typeof leadSchema>

// Тело запроса к webhook: имена полей, которые ждёт сценарий в Make
export interface LeadPayload {
  name: string
  company_role: string
  contact: string
  request_type: Lead['intent']
  message: string
  page_url: string
  landing_version: string
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_content: string
}

export function toPayload(
  lead: Lead,
  meta: { pageUrl: string; landingVersion: string; utm: Record<string, string> },
): LeadPayload {
  return {
    name: lead.name,
    company_role: lead.company,
    contact: lead.contact,
    request_type: lead.intent,
    message: lead.note,
    page_url: meta.pageUrl,
    landing_version: meta.landingVersion,
    utm_source: meta.utm.utm_source ?? '',
    utm_medium: meta.utm.utm_medium ?? '',
    utm_campaign: meta.utm.utm_campaign ?? '',
    utm_content: meta.utm.utm_content ?? '',
  }
}
