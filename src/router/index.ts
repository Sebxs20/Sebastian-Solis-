import { createRouter, createWebHistory } from 'vue-router'

// Páginas
import Login from '@/pages/Login.vue'
import Productos from '@/pages/Productos.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: Login
  },
  {
    path: '/productos',
    name: 'productos',
    component: Productos,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 🔒 PROTEGER RUTAS
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/') // manda al login
  } else {
    next()
  }
})

export default router