import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CityExperiencesView from '../views/CityExperiencesView.vue'
import ExperienceDetailView from '../views/ExperienceDetailView.vue'
import MyPageView from '../views/MyPageView.vue'
import PaymentView from '../views/PaymentView.vue'
import AdminView from '../views/AdminView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/city/fukuoka',
    name: 'city-fukuoka',
    component: CityExperiencesView,
  },
  {
    path: '/experience/fukuoka-highball',
    name: 'experience-detail',
    component: ExperienceDetailView,
  },
  {
    path: '/my',
    name: 'my',
    component: MyPageView,
  },
  {
    path: '/pay/:id',
    name: 'payment',
    component: PaymentView,
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminView,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
