import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      redirect: '/design-system',
    },
    {
      path: '/design-system',
      name: 'design-system',
      component: () => import('@/modules/playground/pages/UIPlayground.vue'),
    },
  ],
})

export default router
