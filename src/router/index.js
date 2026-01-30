import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import CertificateGenerate from '../views/CertificateGenerate.vue'
import ResourceManagement from '../views/ResourceManagement.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home
  },
  {
    path: '/certificate-generate',
    name: 'certificate-generate',
    component: CertificateGenerate
  },
  {
    path: '/resource-management',
    name: 'resource-management',
    component: ResourceManagement
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
