import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/foundation/organization/merchant',
    name: 'Merchant',
    component: () => import('../views/foundation/organization/merchant/index.vue'),
    meta: {
      title: 'Merchant'
    }
  },
  {
    path: '/carrier',
    name: 'Carrier',
    component: () => import('../views/carrier/index.vue'),
    meta: {
      title: 'Carrier'
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router 