import fs from 'node:fs'
import path from 'node:path'
import { Resvg, initWasm } from '@resvg/resvg-wasm'

// Картинки превью og-index.png: SVG-шаблон src/og/template.svg, отрисовка resvg.
// Сборка resvg под wasm: нативная @resvg/resvg-js не находит в шаблоне JetBrains Mono.
await initWasm(fs.readFileSync(path.resolve('node_modules/@resvg/resvg-wasm/index_bg.wasm')))

const OG_DIR = path.resolve('src/og')
const TEMPLATE = fs.readFileSync(path.join(OG_DIR, 'template.svg'), 'utf8')
// resvg не умеет выбирать толщину у вариативного шрифта, поэтому Geist — статический файл из пакета geist.
// Пакет не экспортирует файлы шрифтов через exports, берём их прямо из node_modules.
const GEIST = path.resolve('node_modules/geist/dist/fonts/geist-sans')
const FONTS = [path.join(GEIST, 'Geist-Regular.ttf'), path.join(OG_DIR, 'JetBrainsMono.ttf')].map((f) =>
  fs.readFileSync(f),
)

const MAX_LINE = 28

// Заголовок по словам в строки до MAX_LINE символов, в шаблоне три строки
function lines(title: string): string[] {
  const out: string[] = []
  for (const word of title.trim().split(' ')) {
    const last = out.at(-1)
    if (last !== undefined && `${last} ${word}`.length <= MAX_LINE) out[out.length - 1] = `${last} ${word}`
    else out.push(word)
  }
  if (out.length > 3) out.splice(2, Infinity, `${out[2]}...`)
  return out
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export function ogImage(title: string, category: string): Response {
  const [line1 = '', line2 = '', line3 = ''] = lines(title)
  const data: Record<string, string> = { category, line1, line2, line3 }
  const svg = TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, key: string) => escape(data[key] ?? ''))
  const png = new Resvg(svg, { font: { fontBuffers: FONTS, loadSystemFonts: false } }).render().asPng()
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
