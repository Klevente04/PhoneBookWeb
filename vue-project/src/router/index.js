import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PhonebookView from '../views/PhoneBookView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/phonebook', name: 'phonebook', component: PhonebookView }
  ]
})

export default router