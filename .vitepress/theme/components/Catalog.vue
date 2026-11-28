<script setup lang="ts">
import { CATALOG } from '../../site'
import { data as articles } from '../articles.data'

// Все материалы по группам. Без обёртки: стили опираются на соседство с h2#all
</script>

<template>
  <div v-for="[title, slugs] in CATALOG" :key="title" class="a-next">
    <div class="a-next-t">{{ title }}</div>
    <a v-for="s in slugs.filter((s) => articles[s])" :key="s" :href="`/${s}/`">{{ articles[s].h1 }}<span>{{ articles[s].description }}</span></a>
  </div>
</template>
