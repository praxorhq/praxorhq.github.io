<script setup lang="ts">
import Logo from './Logo.vue'

// На лендинге ссылки ведут к секциям этой же страницы, на остальных — на главную
const props = defineProps<{ home?: boolean; requestHref: string }>()

const wide = props.home
  ? [['#problem', 'Проблемы'], ['#maturity', 'Зрелость'], ['#harness', 'Harness'], ['#program', 'Программа'], ['#cases', 'Кейсы'], ['#team', 'Команда'], ['/ai-sdlc/', 'Материалы']]
  : [['/#harness', 'Harness'], ['/#program', 'Программа'], ['/#cases', 'Кейсы'], ['/#team', 'Команда'], ['/ai-sdlc/', 'Материалы']]
const slim = props.home
  ? [['#maturity', 'Зрелость'], ['#cases', 'Кейсы'], ['#team', 'Команда']]
  : [['/#program', 'Программа'], ['/ai-sdlc/', 'Материалы']]
</script>

<template>
  <div style="position: sticky; top: 0; z-index: 60; background: rgba(251,250,248,0.88); backdrop-filter: blur(10px); border-bottom: 1px solid #E2DFDA;">
    <div class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; display: flex; align-items: center; height: 60px; gap: 40px;">
      <a :href="home ? '#top' : '/'" aria-label="Праксор — на главную" style="display: flex; align-items: center; color: #0E1116;">
        <Logo />
      </a>
      <div class="v2-nav-wide" style="display: flex; align-items: center; gap: 28px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #3A4149;">
        <a v-for="[href, text] in wide" :key="href" :href="href" style="color: #3A4149;">{{ text }}</a>
      </div>
      <div class="v2-nav-slim" style="display: flex; align-items: center; gap: 20px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #3A4149;">
        <a v-for="[href, text] in slim" :key="href" :href="href" style="color: #3A4149;">{{ text }}</a>
      </div>
      <a class="nav-cta" :href="requestHref" style="margin-left: auto; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #0E1116; border: 1px solid #0E1116; padding: 9px 16px; white-space: nowrap;">Оставить заявку</a>
    </div>
  </div>
</template>
