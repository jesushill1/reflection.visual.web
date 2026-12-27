import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { components, styles, componentPath } from '@/catalog'
const views = import.meta.glob(['../views/*View.vue', '!../views/HomeView.vue'])
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      alias: '/dashboard',
      name: 'home',
      component: HomeView,
      meta: { title: 'Dashboard' },
    },
    {
      path: '/example',
      name: 'example',
      component: () => import('@/views/ExampleView.vue'),
      meta: { title: 'Example' },
    },
    {
      path: '/document',
      name: 'document',
      component: () => import('@/views/StartView.vue'),
      meta: { title: 'Getting started' },
    },
    {
      path: '/design/language',
      name: 'design-language',
      component: () => import('@/views/DesignLanguageView.vue'),
      meta: { title: 'Design language' },
    },
    ...styles.map((key) => ({
      path: '/styles/' + key,
      name: 'style-' + key,
      component: () => import('@/views/CssGuideView.vue'),
      meta: { title: key, styleKey: key },
    })),
    ...components.map((item) => ({
      path: componentPath(item.key),
      name: item.key,
      component:
        views['../views/' + item.name + 'View.vue'] ?? (() => import('@/views/ControlView.vue')),
      meta: { title: item.name, control: item.key },
    })),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, saved) {
    return saved ?? (to.hash ? { el: to.hash, top: 84 } : { top: 0 })
  },
})
router.afterEach((to) => {
  document.title = String(to.meta.title) + ' · Reflection Visual'
})
export default router
