import { useState, type ReactNode } from 'react'

// Чек-лист готовности команды из гайда по внедрению
const ITEMS: ReactNode[] = [
  <>
    <strong>У компании есть понятная позиция по AI.</strong> Разработчики знают, какие инструменты разрешены, какие
    данные нельзя отправлять наружу и что от них ждут.
  </>,
  <>
    <strong>ИБ согласовала, куда уходит код:</strong> облачный провайдер, корпоративный шлюз или модель на своих
    серверах.
  </>,
  <>
    <strong>Изменения небольшие.</strong> Типичный MR проверяют за день, в релиз попадает немного изменений.
  </>,
  <>
    <strong>Тесты запускаются одной командой</strong> и проходят за несколько минут.
  </>,
  <>
    <strong>CI проверяет каждый MR:</strong> сборка, тесты, линтер.
  </>,
  <>
    <strong>Релиз можно откатить быстро</strong> и без ручной работы на полдня.
  </>,
  <>
    <strong>Требования записаны текстом</strong> в Jira, Confluence или репозитории, и к ним можно дать доступ агенту.
  </>,
  <>
    <strong>Метрики можно снять из Git и CI</strong> за последние 2–3 месяца: время от коммита до релиза, частота
    релизов, откаты.
  </>,
  <>
    <strong>Есть команда-кандидат</strong> со своим сервисом, понятным бэклогом и лидом, который хочет менять процесс.
  </>,
  <>
    <strong>Руководитель готов на время пилота снять KPI по дефектам</strong> и принять просадку скорости в первую
    неделю.
  </>,
  <>
    <strong>Есть 1–3 инженера,</strong> которым выделят время на правила и проверки для агентов и которые останутся
    владельцами процесса после пилота.
  </>,
]

function verdict(n: number): string {
  if (n === 0) return 'Отметьте пункты, которые уже выполнены.'
  if (n >= 9) return 'Можно запускать пилот. Пробелы закроются на диагностике.'
  if (n >= 5) return 'Пилот возможен, но первый месяц уйдёт на инженерную базу.'
  return 'Сначала стоит навести порядок в CI, тестах и размере изменений.'
}

export default function ReadinessCheck() {
  const [checked, setChecked] = useState<ReadonlySet<number>>(new Set())
  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = new Set(prev)
      if (!next.delete(i)) next.add(i)
      return next
    })

  return (
    <div className="a-check" id="readiness">
      {ITEMS.map((item, i) => (
        <label key={i}>
          <input type="checkbox" value={i + 1} checked={checked.has(i)} onChange={() => toggle(i)} />{' '}
          <span>{item}</span>
        </label>
      ))}
      <div className="a-check-res" aria-live="polite">
        <strong>
          Отмечено: <span>{checked.size}</span> из {ITEMS.length}.
        </strong>{' '}
        <span>{verdict(checked.size)}</span>
      </div>
    </div>
  )
}
