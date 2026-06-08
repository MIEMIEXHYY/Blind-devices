import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/weekly-work',
    name: 'WeeklyWork',
    component: () => import('../views/WeeklyWork.vue')
  },
  {
    path: '/final-project',
    name: 'FinalProject',
    component: () => import('../views/FinalProject.vue')
  },
  {
    path: '/device-control',
    name: 'DeviceControl',
    component: () => import('../views/DeviceControl.vue')
  },
  {
    path: '/about-us',
    name: 'AboutUs',
    component: () => import('../views/AboutUs.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

export default router
