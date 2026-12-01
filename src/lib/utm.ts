// UTM-метки первого визита: запоминаем при входе на сайт, отправляем вместе с заявкой

const UTM_KEY = 'praxor_utm'
const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']

export function rememberUtm() {
  try {
    const q = new URLSearchParams(location.search)
    const fromUrl: Record<string, string> = {}
    let any = false
    for (const f of UTM_FIELDS) {
      const v = q.get(f)
      if (v) {
        fromUrl[f] = v
        any = true
      }
    }
    if (any && !localStorage.getItem(UTM_KEY)) localStorage.setItem(UTM_KEY, JSON.stringify(fromUrl))
  } catch (e) {}
}

export function storedUtm(): Record<string, string> {
  let stored: Record<string, string> = {}
  try {
    stored = JSON.parse(localStorage.getItem(UTM_KEY) || '{}') || {}
  } catch (e) {}
  const out: Record<string, string> = {}
  for (const f of UTM_FIELDS) out[f] = stored[f] || ''
  return out
}
