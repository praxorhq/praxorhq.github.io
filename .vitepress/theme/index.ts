import type { Theme } from 'vitepress'
import { inBrowser } from 'vitepress'
import Layout from './Layout.vue'
import Catalog from './components/Catalog.vue'
import ReadinessCheck from './components/ReadinessCheck.vue'
import { rememberUtm } from './utm'
import { trackPageViews } from './metrika'
import './style.css'

export default {
  Layout,
  enhanceApp({ app, router }) {
    // компоненты, которые вставляются прямо в markdown статей
    app.component('Catalog', Catalog)
    app.component('ReadinessCheck', ReadinessCheck)
    if (inBrowser) {
      rememberUtm()
      trackPageViews(router)
    }
  },
} satisfies Theme
