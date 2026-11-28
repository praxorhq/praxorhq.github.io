<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
import RequestForm from './components/RequestForm.vue'
import Landing from './components/Landing.vue'
import Article from './components/Article.vue'
import NotFound from './components/NotFound.vue'

const { page, frontmatter } = useData()

const home = computed(() => frontmatter.value.layout === 'home')
// при сборке 404.html рендерится из src/404.md, в браузере — как ненайденная страница
const notFound = computed(() => page.value.isNotFound || page.value.relativePath === '404.md')
// На 404 формы нет, поэтому «Оставить заявку» ведёт на главную
const requestHref = computed(() => (notFound.value ? '/#request' : '#request'))
</script>

<template>
<div style="font-family: 'Geist', -apple-system, system-ui, 'Segoe UI', Helvetica, sans-serif; background: #FBFAF8; color: #0E1116; min-height: 100vh; overflow-x: hidden;">
  <SiteNav :home="home" :request-href="requestHref" />

  <NotFound v-if="notFound" />
  <template v-else>
    <Landing v-if="home" />
    <Article v-else />
    <RequestForm :landing-version="home ? 'praxxor_v1' : 'praxxor_v1_article'" />
  </template>

  <SiteFooter :request-href="requestHref" />
</div>
</template>
