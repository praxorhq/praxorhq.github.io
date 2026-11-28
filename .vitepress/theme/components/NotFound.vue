<script setup lang="ts">
import Catalog from './Catalog.vue'
</script>

<template>
  <main>
  <div class="a-wrap">
    <h1 class="a-h1">Такой страницы нет</h1>
    <p class="a-lead">Возможно, в адресе опечатка или страницу перенесли. Начните с <a href="/">главной</a> или выберите материал ниже.</p>
    <article class="a-body" style="max-width: 70ch; margin-top: 48px;">
      <h2 id="all">Все материалы</h2>
      <Catalog />
    </article>
  </div>
  </main>
</template>
