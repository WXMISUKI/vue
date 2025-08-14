import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
  
      // 路由懒加载，什么时候用，就加载
      // 不经常打开的页面使用懒加载
      component: () => import('../views/Login.vue'),
    },
    
  ],
})

export default router
