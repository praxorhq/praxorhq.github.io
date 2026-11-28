<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from '@tanstack/vue-form'
import { METRIKA_ID } from '../../site'
import { storedUtm } from '../utm'
import { INTENTS, leadSchema, toPayload, type LeadInput } from '../lead'

// landing_version отличает заявки с лендинга от заявок со статей
const props = defineProps<{ landingVersion: string }>()

const WEBHOOK = 'https://hook.eu1.make.com/vnnuiexjx76j3f51vrftbgwtefeoscce'

const error = ref('')
const sent = ref(false)

const defaultValues: LeadInput = { intent: 'Диагностика', name: '', company: '', contact: '', note: '' }

const form = useForm({
  defaultValues,
  validators: { onSubmit: leadSchema },
  onSubmitInvalid: ({ formApi }) => {
    const issue = Object.values(formApi.state.fieldMeta).flatMap((m) => m?.errors ?? [])[0]
    error.value = typeof issue === 'string' ? issue : issue?.message ?? 'Проверьте поля формы.'
  },
  onSubmit: async ({ value }) => {
    error.value = ''
    const lead = leadSchema.parse(value) // валидатор формы не применяет trim, берём выход схемы
    const payload = toPayload(lead, { pageUrl: location.href, landingVersion: props.landingVersion, utm: storedUtm() })
    if (await send(JSON.stringify(payload))) {
      window.ym?.(METRIKA_ID, 'reachGoal', 'lead', { request_type: lead.intent })
      sent.value = true
    } else {
      error.value = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите на hello@praxor.ru.'
    }
  },
})

const sending = form.useSelector((s) => s.isSubmitting)

// Отправка как раньше: обычный запрос, затем no-cors, затем sendBeacon
async function send(body: string): Promise<boolean> {
  const headers = { 'Content-Type': 'text/plain;charset=UTF-8' }
  try {
    const res = await fetch(WEBHOOK, { method: 'POST', headers, body })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    return true
  } catch (e) {
    try {
      await fetch(WEBHOOK, { method: 'POST', mode: 'no-cors', headers, body })
      return true
    } catch (e2) {
      try { return !!(navigator.sendBeacon && navigator.sendBeacon(WEBHOOK, new Blob([body], { type: 'text/plain;charset=UTF-8' }))) } catch (e3) { return false }
    }
  }
}
</script>

<template>
  <section id="request" style="background: #0E1116; color: #FBFAF8;">
    <div class="v2-pad v2-sec" style="max-width: 1280px; margin: 0 auto; padding: 128px 40px;">
      <div class="v2-split" style="display: grid; grid-template-columns: 6fr 6fr; gap: 72px; align-items: start;">
        <div>
          <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; max-width: 20ch; text-wrap: pretty;">Начнём с разговора о вашей команде</h2>
          <p style="font-size: 17px; line-height: 1.65; color: rgba(251,250,248,0.68); margin: 28px 0 0; max-width: 52ch; text-wrap: pretty;">На первом созвоне разбираем, как сейчас устроена постановка задач и разработка, где AI уже используется, и что можно измерить. После созвона будет понятно, какой Harness собирать и с какой команды начать.</p>
          <div style="margin-top: 40px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(251,250,248,0.8);">
            <div style="padding: 14px 0; border-top: 1px solid rgba(251,250,248,0.2);">Созвон 45 минут, без обязательств</div>
            <div style="padding: 14px 0; border-top: 1px solid rgba(251,250,248,0.2);">Отвечает один из основателей</div>
            <div style="padding: 14px 0; border-top: 1px solid rgba(251,250,248,0.2); border-bottom: 1px solid rgba(251,250,248,0.2);">Можно под NDA</div>
          </div>
        </div>
        <div style="background: #FBFAF8; color: #0E1116; padding: 40px;">
          <div v-if="sent" style="padding: 40px 0;">
            <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.7px; margin-top: 18px;">Заявка отправлена</div>
            <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 14px 0 0;">Свяжемся в течение одного рабочего дня. Если удобнее сразу написать — <a href="mailto:hello@praxor.ru">hello@praxor.ru</a>.</p>
          </div>
          <form v-else novalidate @submit.prevent="form.handleSubmit()">
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Оставить заявку</div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C; margin-top: 32px;">Что вам нужно</div>
            <div style="margin-top: 12px;">
              <form.Field name="intent">
                <template #default="{ field }">
                  <button v-for="o in INTENTS" :key="o.value" type="button" class="intent-opt" :aria-pressed="field.state.value === o.value ? 'true' : 'false'" @click="field.handleChange(o.value)">
                    <span style="display: block; font-size: 16px; font-weight: 500; letter-spacing: -0.2px;">{{ o.title }}</span>
                    <span style="display: block; font-size: 14px; line-height: 1.45; color: #5B646E; margin-top: 4px;">{{ o.text }}</span>
                  </button>
                </template>
              </form.Field>
            </div>
            <div style="display: grid; gap: 18px; margin-top: 32px;">
              <label style="display: block;">
                <span style="display: block; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C; margin-bottom: 8px;">Имя</span>
                <form.Field name="name">
                  <template #default="{ field }">
                    <input :name="field.name" :value="field.state.value" autocomplete="name" placeholder="Как к вам обращаться" :aria-invalid="field.state.meta.errors.length > 0" @input="field.handleChange(($event.target as HTMLInputElement).value)" @blur="field.handleBlur" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid #0E1116; border-radius: 0; padding: 8px 0; font-size: 16px; color: #0E1116; outline: none;" />
                  </template>
                </form.Field>
              </label>
              <label style="display: block;">
                <span style="display: block; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C; margin-bottom: 8px;">Компания и ваша роль</span>
                <form.Field name="company">
                  <template #default="{ field }">
                    <input :name="field.name" :value="field.state.value" autocomplete="organization" placeholder="Например: финтех, 120 разработчиков, CTO" :aria-invalid="field.state.meta.errors.length > 0" @input="field.handleChange(($event.target as HTMLInputElement).value)" @blur="field.handleBlur" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid #0E1116; border-radius: 0; padding: 8px 0; font-size: 16px; color: #0E1116; outline: none;" />
                  </template>
                </form.Field>
              </label>
              <label style="display: block;">
                <span style="display: block; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C; margin-bottom: 8px;">Email или Telegram</span>
                <form.Field name="contact">
                  <template #default="{ field }">
                    <input :name="field.name" :value="field.state.value" autocomplete="email" placeholder="для связи" :aria-invalid="field.state.meta.errors.length > 0" @input="field.handleChange(($event.target as HTMLInputElement).value)" @blur="field.handleBlur" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid #0E1116; border-radius: 0; padding: 8px 0; font-size: 16px; color: #0E1116; outline: none;" />
                  </template>
                </form.Field>
              </label>
              <label style="display: block;">
                <span style="display: block; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C; margin-bottom: 8px;">Контекст задачи, необязательно</span>
                <form.Field name="note">
                  <template #default="{ field }">
                    <textarea :name="field.name" :value="field.state.value" rows="3" placeholder="Что уже пробовали, что не складывается" @input="field.handleChange(($event.target as HTMLTextAreaElement).value)" @blur="field.handleBlur" style="width: 100%; background: transparent; border: 1px solid #E2DFDA; border-radius: 0; padding: 12px; font-size: 16px; color: #0E1116; outline: none; resize: vertical;"></textarea>
                  </template>
                </form.Field>
              </label>
            </div>
            <div v-if="error" aria-live="polite" style="margin-top: 24px; border-left: 3px solid #B45309; padding: 12px 0 12px 15px; font-size: 14px; line-height: 1.5; color: #0E1116;">{{ error }}</div>
            <button type="submit" class="cta-dark" style="width: 100%; margin-top: 32px; background: #0E1116; color: #FBFAF8; border: none; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; padding: 17px 24px; cursor: pointer;">{{ sending ? 'Отправляем…' : 'Отправить заявку' }}</button>
            <div style="font-size: 13px; line-height: 1.5; color: #5B646E; margin-top: 14px;">Отправляя форму, вы соглашаетесь на обработку контактных данных для связи по вашему запросу.</div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
