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
      path: '/blog',
      name: 'blog',
      component: () => import('../views/BlogListView.vue'),
    },
    {
      path: '/blog/:slug',
      name: 'post',
      component: () => import('../views/BlogPostView.vue'),
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
  /**
   * 滚动策略：
   * - 浏览器前进/后退还原原位置
   * - 带 hash 时滚动到对应区块，并留出吸顶导航的高度
   * - 其余情况回到顶部
   */
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, top: 76, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router

/** 静态页面的标题（文章详情页由组件自己接管） */
const titles: Record<string, string> = {
  home: '李一鸣 · 前端工程师',
  blog: '文章 · 李一鸣',
  notfound: '页面未找到 · 李一鸣',
}

router.afterEach((to) => {
  if (to.name && titles[String(to.name)]) {
    document.title = titles[String(to.name)]
  }
})
