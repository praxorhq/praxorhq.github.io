import { nextTick } from 'vue'
import type { Router } from 'vitepress'
import { METRIKA_ID } from '../site'

// Счётчик вставляется в HTML при сборке (transformHtml в config.mts), init
// считает первый просмотр. Дальше VitePress переходит между страницами без
// перезагрузки, поэтому каждый переход отправляем как hit. Переходы по
// якорям внутри страницы не считаем, как и на старом сайте.
export function trackPageViews(router: Router) {
  const page = (href: string) => href.split('#')[0]
  let current = page(location.href)

  const prev = router.onAfterRouteChange
  router.onAfterRouteChange = async (to) => {
    await prev?.(to)
    const url = page(location.href)
    if (url === current) return // первая загрузка и якоря
    const referer = current
    current = url
    await nextTick() // VitePress к этому моменту обновит document.title
    const ym = (window as any).ym
    if (typeof ym === 'function') ym(METRIKA_ID, 'hit', url, { title: document.title, referer })
  }
}
