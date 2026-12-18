<template>
  <div class="container">
    <h2>{{ $t('home.title') }}</h2>
    <div class="card-grid">
      <RouterLink
        key="/phonebook"
        to="/phonebook"
        class="card module-card"
      >
        <div>
          <h3>{{ $t('home.phonebook.title') }}</h3>
          <p class="module-desc">{{ $t('home.phonebook.desc') }}</p>
        </div>
      </RouterLink>
      <RouterLink
        key="/phonebook"
        to="/phonebook"
        class="card module-card"
      >
        <div>
          <h3>{{ $t('home.ocr.title') }}</h3>
          <p class="module-desc">{{ $t('home.ocr.desc') }}</p>
        </div>
      </RouterLink>
      <RouterLink
        key="/phonebook"
        to="/phonebook"
        class="card module-card"
      >
        <div>
          <h3>{{ $t('home.evolution.title') }}</h3>
          <p class="module-desc">{{ $t('home.evolution.desc') }}</p>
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