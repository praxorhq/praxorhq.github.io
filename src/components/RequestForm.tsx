import { useState, type CSSProperties } from 'react'
import { useForm, useSelector } from '@tanstack/react-form'
import { METRIKA_ID } from '../site'
import { storedUtm } from '../lib/utm'
import { INTENTS, leadSchema, toPayload, type LeadInput } from '../lib/lead'

const WEBHOOK = 'https://hook.eu1.make.com/vnnuiexjx76j3f51vrftbgwtefeoscce'

const MONO = "'JetBrains Mono', ui-monospace, monospace"
const caption: CSSProperties = {
  display: 'block',
  fontFamily: MONO,
  fontSize: 11,
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: '#8B939C',
  marginBottom: 8,
}
const input: CSSProperties = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid #0E1116',
  borderRadius: 0,
  padding: '8px 0',
  fontSize: 16,
  color: '#0E1116',
  outline: 'none',
}
const point: CSSProperties = { padding: '14px 0', borderTop: '1px solid rgba(251,250,248,0.2)' }

const defaultValues: LeadInput = { intent: 'Диагностика', name: '', company: '', contact: '', note: '' }

// Отправка как раньше: обычный запрос, затем no-cors, затем sendBeacon
async function send(body: string): Promise<boolean> {
  const headers = { 'Content-Type': 'text/plain;charset=UTF-8' }
  try {
    const res = await fetch(WEBHOOK, { method: 'POST', headers, body })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    return true
  } catch {
    try {
      await fetch(WEBHOOK, { method: 'POST', mode: 'no-cors', headers, body })
      return true
    } catch {
      try {
        return !!(
          navigator.sendBeacon && navigator.sendBeacon(WEBHOOK, new Blob([body], { type: 'text/plain;charset=UTF-8' }))
        )
      } catch {
        return false
      }
    }
  }
}

// landing_version отличает заявки с лендинга от заявок со статей
export default function RequestForm({ landingVersion }: { landingVersion: string }) {
  const [sendError, setSendError] = useState('')
  const [sent, setSent] = useState(false)

  const form = useForm({
    defaultValues,
    // обязательные поля проверяет браузер (required), схема — последний рубеж и типы
    validators: { onSubmit: leadSchema },
    onSubmit: async ({ value }) => {
      setSendError('')
      const lead = leadSchema.parse(value) // валидатор формы не применяет trim, берём выход схемы
      const payload = toPayload(lead, { pageUrl: location.href, landingVersion, utm: storedUtm() })
      if (await send(JSON.stringify(payload))) {
        window.ym?.(METRIKA_ID, 'reachGoal', 'lead', { request_type: lead.intent })
        setSent(true)
      } else {
        setSendError('Не удалось отправить заявку. Попробуйте ещё раз или напишите на hello@praxor.ru.')
      }
    },
  })

  const sending = useSelector(form.store, (s) => s.isSubmitting)

  return (
    <section id="request" style={{ background: '#0E1116', color: '#FBFAF8' }}>
      <div className="v2-pad v2-sec" style={{ maxWidth: 1280, margin: '0 auto', padding: '128px 40px' }}>
        <div
          className="v2-split"
          style={{ display: 'grid', gridTemplateColumns: '6fr 6fr', gap: 72, alignItems: 'start' }}
        >
          <div>
            <h2
              className="v2-h2"
              style={{
                fontSize: 44,
                fontWeight: 400,
                lineHeight: 1.08,
                letterSpacing: -1.4,
                margin: 0,
                maxWidth: '20ch',
                textWrap: 'pretty',
              }}
            >
              Начнём с разговора о вашей команде
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                color: 'rgba(251,250,248,0.68)',
                margin: '28px 0 0',
                maxWidth: '52ch',
                textWrap: 'pretty',
              }}
            >
              На первом созвоне разбираем, как сейчас устроена постановка задач и разработка, где AI уже используется, и
              что можно измерить. После созвона будет понятно, какой Harness собирать и с какой команды начать.
            </p>
            <div
              style={{
                marginTop: 40,
                fontFamily: MONO,
                fontSize: 12,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgba(251,250,248,0.8)',
              }}
            >
              <div style={point}>Созвон 45 минут, без обязательств</div>
              <div style={point}>Отвечает один из основателей</div>
              <div style={{ ...point, borderBottom: '1px solid rgba(251,250,248,0.2)' }}>Можно под NDA</div>
            </div>
          </div>
          <div style={{ background: '#FBFAF8', color: '#0E1116', padding: 40 }}>
            {sent ? (
              <div style={{ padding: '40px 0' }}>
                <div style={{ fontSize: 28, fontWeight: 400, letterSpacing: -0.7, marginTop: 18 }}>
                  Заявка отправлена
                </div>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: '#3A4149', margin: '14px 0 0' }}>
                  Свяжемся в течение одного рабочего дня. Если удобнее сразу написать —{' '}
                  <a href="mailto:hello@praxor.ru">hello@praxor.ru</a>.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  void form.handleSubmit()
                }}
              >
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: 12,
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: '#8B939C',
                  }}
                >
                  Оставить заявку
                </div>
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: 11,
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: '#8B939C',
                    marginTop: 32,
                  }}
                >
                  Что вам нужно
                </div>
                <div style={{ marginTop: 12 }}>
                  <form.Field name="intent">
                    {(field) =>
                      INTENTS.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          className="intent-opt"
                          aria-pressed={field.state.value === o.value}
                          onClick={() => field.handleChange(o.value)}
                        >
                          <span style={{ display: 'block', fontSize: 16, fontWeight: 500, letterSpacing: -0.2 }}>
                            {o.title}
                          </span>
                          <span
                            style={{ display: 'block', fontSize: 14, lineHeight: 1.45, color: '#5B646E', marginTop: 4 }}
                          >
                            {o.text}
                          </span>
                        </button>
                      ))
                    }
                  </form.Field>
                </div>
                <div style={{ display: 'grid', gap: 18, marginTop: 32 }}>
                  <label style={{ display: 'block' }}>
                    <span style={caption}>Имя</span>
                    <form.Field name="name">
                      {(field) => (
                        <input
                          className="lead-input"
                          name={field.name}
                          value={field.state.value}
                          required
                          autoComplete="name"
                          placeholder="Как к вам обращаться"
                          aria-invalid={field.state.meta.errors.length > 0}
                          onChange={(e) => field.handleChange(e.target.value)}
                          onBlur={field.handleBlur}
                          style={input}
                        />
                      )}
                    </form.Field>
                  </label>
                  <label style={{ display: 'block' }}>
                    <span style={caption}>Компания и ваша роль</span>
                    <form.Field name="company">
                      {(field) => (
                        <input
                          className="lead-input"
                          name={field.name}
                          value={field.state.value}
                          autoComplete="organization"
                          placeholder="Например: финтех, 120 разработчиков, CTO"
                          aria-invalid={field.state.meta.errors.length > 0}
                          onChange={(e) => field.handleChange(e.target.value)}
                          onBlur={field.handleBlur}
                          style={input}
                        />
                      )}
                    </form.Field>
                  </label>
                  <label style={{ display: 'block' }}>
                    <span style={caption}>Email или Telegram</span>
                    <form.Field name="contact">
                      {(field) => (
                        <input
                          className="lead-input"
                          name={field.name}
                          value={field.state.value}
                          required
                          autoComplete="email"
                          placeholder="для связи"
                          aria-invalid={field.state.meta.errors.length > 0}
                          onChange={(e) => field.handleChange(e.target.value)}
                          onBlur={field.handleBlur}
                          style={input}
                        />
                      )}
                    </form.Field>
                  </label>
                  <label style={{ display: 'block' }}>
                    <span style={caption}>Контекст задачи, необязательно</span>
                    <form.Field name="note">
                      {(field) => (
                        <textarea
                          name={field.name}
                          value={field.state.value}
                          rows={3}
                          placeholder="Что уже пробовали, что не складывается"
                          onChange={(e) => field.handleChange(e.target.value)}
                          onBlur={field.handleBlur}
                          style={{
                            width: '100%',
                            background: 'transparent',
                            border: '1px solid #E2DFDA',
                            borderRadius: 0,
                            padding: 12,
                            fontSize: 16,
                            color: '#0E1116',
                            outline: 'none',
                            resize: 'vertical',
                          }}
                        />
                      )}
                    </form.Field>
                  </label>
                </div>
                <button
                  type="submit"
                  className="cta-dark"
                  style={{
                    width: '100%',
                    marginTop: 32,
                    background: '#0E1116',
                    color: '#FBFAF8',
                    border: 'none',
                    fontFamily: MONO,
                    fontSize: 12,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '17px 24px',
                    cursor: 'pointer',
                  }}
                >
                  {sending ? 'Отправляем…' : 'Отправить заявку'}
                </button>
                <div aria-live="polite">
                  {sendError && (
                    <div
                      style={{
                        marginTop: 16,
                        borderLeft: '3px solid #B45309',
                        padding: '12px 0 12px 15px',
                        fontSize: 14,
                        lineHeight: 1.5,
                        color: '#0E1116',
                      }}
                    >
                      {sendError}
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.5, color: '#5B646E', marginTop: 14 }}>
                  Отправляя форму, вы соглашаетесь на обработку контактных данных для связи по вашему запросу.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
