<script setup>
const modules = [
  { title: 'Telefonkönyv', desc: 'Ügyfelek kezelése és vCard export', path: '/phonebook' },
  { title: 'PDF Anonimizáló', desc: 'Coming Soon', path: '/' },
  { title: 'AI Autó Evolúció', desc: 'Coming Soon', path: '/' }
]
</script>

<template>
  <div class="container">
    <h2>Home Page</h2>
    <div class="card-grid">
      <RouterLink
        v-for="mod in modules"
        :key="mod.path"
        :to="mod.path"
        class="card module-card"
      >
        <div>
          <h3>{{ mod.title }}</h3>
          <p class="module-desc">{{ mod.desc }}</p>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 25px;
}
.module-card {
  display: block;
  padding: 20px;
  text-decoration: none;
  color: inherit;
}
.module-card:hover {
  transform: translateY(-3px);
}
.module-card h3 {
  margin: 0 0 8px 0;
  font-size: 1.5em;
}
.module-desc {
  margin: 0;
  font-size: 1.05em;
  color: var(--text-muted);
}
</style>