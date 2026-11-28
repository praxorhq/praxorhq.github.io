<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import Related from './Related.vue'

const { frontmatter, page } = useData()

const slug = computed(() => page.value.relativePath.replace(/\/index\.md$/, ''))
const isHub = computed(() => slug.value === 'ai-sdlc')
const updated = computed(() => frontmatter.value.modified || frontmatter.value.date)

const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
function ruDate(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`
}
</script>

<template>
  <main>
  <div class="a-wrap">
    <nav class="a-crumbs" aria-label="Хлебные крошки"><a href="/">Праксор</a> / <template v-if="!isHub"><a href="/ai-sdlc/">AI SDLC</a> / </template><span>{{ frontmatter.crumb }}</span></nav>
    <h1 class="a-h1">{{ frontmatter.h1 }}</h1>
    <!-- в lead бывают ссылки -->
    <p class="a-lead" v-html="frontmatter.lead"></p>
    <div class="a-meta">Обновлено {{ ruDate(updated) }}, {{ frontmatter.read }} мин чтения</div>
    <div class="a-grid">
    <nav class="a-toc" aria-label="Содержание">
      <div class="a-toc-t">Содержание</div>
      <a v-for="h in page.headers" :key="h.slug" :href="`#${h.slug}`">{{ h.title }}</a>
    </nav>
    <article class="a-body">
      <Content />
      <Related v-if="!isHub" :slugs="frontmatter.related || []" />
    </article>
    </div>
  </div>
  </main>
</template>
