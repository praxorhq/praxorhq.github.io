export {}

declare global {
  interface Window {
    // счётчик Яндекс Метрики, появляется после загрузки tag.js
    ym?: (id: number, method: string, ...args: unknown[]) => void
  }
}
