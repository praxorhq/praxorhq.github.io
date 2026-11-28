<script setup lang="ts">
import Logo from './Logo.vue'

defineProps<{ requestHref: string }>()
</script>

<template>
  <footer class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA;">
    <div style="padding: 56px 0 28px;">
      <div class="v2-split" style="display: grid; grid-template-columns: 5fr 3fr 4fr; gap: 40px; align-items: start;">
        <div>
          <div style="display: flex; align-items: center;">
            <Logo />
          </div>
          <p style="font-size: 15px; line-height: 1.6; color: #3A4149; margin: 16px 0 0; max-width: 42ch;">Внедряем AI SDLC в инженерных командах: диагностика, проектирование, внедрение, сопровождение, замер результата.</p>
          <div style="margin-top: 24px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; line-height: 2; letter-spacing: 0.04em;">
            <div style="color: #8B939C; text-transform: uppercase; letter-spacing: 0.09em;">Материалы</div>
            <div><a href="/vnedrenie-ii-v-razrabotku/">Внедрение ИИ в разработку</a></div>
            <div><a href="/ai-sdlc/">AI SDLC</a></div>
            <div><a href="/harness-engineering/">Harness engineering</a></div>
            <div><a href="/spec-driven-development/">Spec-driven development</a></div>
            <div><a href="/agents-md/">AGENTS.md</a></div>
            <div><a href="/dora-metrics/">DORA-метрики</a></div>
            <div><a href="/ai-sdlc/#all">Все материалы</a></div>
          </div>
        </div>
        <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; line-height: 2; letter-spacing: 0.04em;">
          <div style="color: #8B939C; text-transform: uppercase; letter-spacing: 0.09em;">Связаться</div>
          <div><a href="mailto:hello@praxor.ru">hello@praxor.ru</a></div>
          <div><a :href="requestHref">Оставить заявку</a></div>
        </div>
        <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; line-height: 2; letter-spacing: 0.04em; color: #3A4149;">
          <div style="color: #8B939C; text-transform: uppercase; letter-spacing: 0.09em;">Реквизиты</div>
          <div>ИП Уразбаев Асхат Орынбасарович</div>
          <div>ИНН 502506471139</div>
          <div>ОГРНИП 321774600743669</div>
        </div>
      </div>
      <div style="margin-top: 44px; padding-top: 20px; border-top: 1px solid #E2DFDA; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">© 2026 Праксор</div>
    </div>
  </footer>
</template>
