import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Index',
    component: () => import("@/views/Index.vue")
  },
  {
    path: '/song/:id',
    name: 'Song',
    component: () => import("@/views/Song.vue")
  },
  {
    path: '/artist/:id',
    name: 'Artist',
    component: () => import("@/views/Artist.vue")
  },
  {
    path: '/rest',
    name: 'Rest',
    component: () => import("@/views/Rest.vue")
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
