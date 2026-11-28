<script setup lang="ts">
import { computed, ref } from 'vue'

// Чек-лист готовности команды из гайда по внедрению
const checked = ref<number[]>([])
const n = computed(() => checked.value.length)
const msg = computed(() => {
  if (n.value === 0) return 'Отметьте пункты, которые уже выполнены.'
  if (n.value >= 9) return 'Можно запускать пилот. Пробелы закроются на диагностике.'
  if (n.value >= 5) return 'Пилот возможен, но первый месяц уйдёт на инженерную базу.'
  return 'Сначала стоит навести порядок в CI, тестах и размере изменений.'
})
</script>

<template>
<div class="a-check" id="readiness">
  <label><input v-model="checked" type="checkbox" :value="1" /> <span><strong>У компании есть понятная позиция по AI.</strong> Разработчики знают, какие инструменты разрешены, какие данные нельзя отправлять наружу и что от них ждут.</span></label>
  <label><input v-model="checked" type="checkbox" :value="2" /> <span><strong>ИБ согласовала, куда уходит код:</strong> облачный провайдер, корпоративный шлюз или модель на своих серверах.</span></label>
  <label><input v-model="checked" type="checkbox" :value="3" /> <span><strong>Изменения небольшие.</strong> Типичный MR проверяют за день, в релиз попадает немного изменений.</span></label>
  <label><input v-model="checked" type="checkbox" :value="4" /> <span><strong>Тесты запускаются одной командой</strong> и проходят за несколько минут.</span></label>
  <label><input v-model="checked" type="checkbox" :value="5" /> <span><strong>CI проверяет каждый MR:</strong> сборка, тесты, линтер.</span></label>
  <label><input v-model="checked" type="checkbox" :value="6" /> <span><strong>Релиз можно откатить быстро</strong> и без ручной работы на полдня.</span></label>
  <label><input v-model="checked" type="checkbox" :value="7" /> <span><strong>Требования записаны текстом</strong> в Jira, Confluence или репозитории, и к ним можно дать доступ агенту.</span></label>
  <label><input v-model="checked" type="checkbox" :value="8" /> <span><strong>Метрики можно снять из Git и CI</strong> за последние 2–3 месяца: время от коммита до релиза, частота релизов, откаты.</span></label>
  <label><input v-model="checked" type="checkbox" :value="9" /> <span><strong>Есть команда-кандидат</strong> со своим сервисом, понятным бэклогом и лидом, который хочет менять процесс.</span></label>
  <label><input v-model="checked" type="checkbox" :value="10" /> <span><strong>Руководитель готов на время пилота снять KPI по дефектам</strong> и принять просадку скорости в первую неделю.</span></label>
  <label><input v-model="checked" type="checkbox" :value="11" /> <span><strong>Есть 1–3 инженера,</strong> которым выделят время на правила и проверки для агентов и которые останутся владельцами процесса после пилота.</span></label>
  <div class="a-check-res" aria-live="polite"><strong>Отмечено: <span>{{ n }}</span> из 11.</strong> <span>{{ msg }}</span></div>
</div>
</template>
