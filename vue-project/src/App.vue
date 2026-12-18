<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <RouterLink
    v-if="route.path !== '/'"
    to="/"
    class="home-btn"
    title="Vissza a főoldalra"
    aria-label="Vissza a főoldalra"
  >
    <i class="pi pi-home"></i>
  </RouterLink>

  <main>
    <RouterView />
  </main>
</template>