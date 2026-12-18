<script setup>
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const { locale } = useI18n()

function toggleLanguage() {
  locale.value = locale.value === 'hu' ? 'en' : 'hu'
  localStorage.setItem('lang', locale.value)
}
</script>

<template>
  <RouterLink
    v-if="route.path !== '/'"
    to="/"
    class="home-btn"
  >
    <i class="pi pi-home"></i>
  </RouterLink>

  <button @click="toggleLanguage" class="lang-btn">
    {{ locale.toUpperCase() }}
  </button>

  <main>
    <RouterView />
  </main>
</template>