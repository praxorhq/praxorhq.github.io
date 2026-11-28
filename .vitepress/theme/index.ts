import type { Theme } from 'vitepress'
import { inBrowser } from 'vitepress'
import Layout from './Layout.vue'
import Catalog from './components/Catalog.vue'
import ReadinessCheck from './components/ReadinessCheck.vue'
import { rememberUtm } from './utm'
import { yandexMetrika } from '@hywax/vitepress-yandex-metrika'
import { METRIKA_ID } from '../site'
import './style.css'

export default {
  Layout,
  enhanceApp({ app, router }) {
    // компоненты, которые вставляются прямо в markdown статей
    app.component('Catalog', Catalog)
    app.component('ReadinessCheck', ReadinessCheck)
    if (inBrowser) rememberUtm()
    // в dev-режиме просмотры не отправляем
    if (inBrowser && import.meta.env.PROD) {
      yandexMetrika(router, {
        counter: {
          id: METRIKA_ID,
          initParams: { webvisor: true, clickmap: true, ecommerce: 'dataLayer', accurateTrackBounce: true, trackLinks: true },
        },
      })
    }
  },
} satisfies Theme
