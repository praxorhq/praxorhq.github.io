<script setup lang="ts">
import { data as articles } from '../articles.data'

defineProps<{ slugs: string[] }>()
</script>

<template>
  <div v-if="slugs.length" class="a-next">
    <div class="a-next-t">Читать дальше</div>
    <a v-for="s in slugs" :key="s" :href="`/${s}/`">{{ articles[s].h1 }}<span>{{ articles[s].description }}</span></a>
  </div>
</template>
