import { createRouter, createWebHistory } from 'vue-router'
import AboutPage from '@/components/AboutPage.vue'
import ApiPage from '@/components/ApiPage.vue'
import ContactForm from '@/components/ContactForm.vue'

const routes = [
  {
    path: '/',
    name: 'About',
    component: AboutPage
  },
  {
    path: '/api',
    name: 'Api',
    component: ApiPage
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactForm
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router