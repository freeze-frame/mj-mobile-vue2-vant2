import Vue from 'vue'
import VueRouter from 'vue-router'

// 项目路由搭建
Vue.use(VueRouter)

// 路由配置
const routes = [
  {
    // 登录页面
    path: '/login',
    component: () => import('@/views/Login')
  },
  {
    // 注册页面
    path: '/register',
    component: () => import('@/views/Register')
  },
  {
    // 主页
    path: '/',
    redirect: '/article',
    component: () => import('@/views/Home'),
    // 子路由
    children: [
      {
        // 面经列表
        name: 'articleList',
        path: 'article',
        component: () => import('@/views/Layout/Article')
      },
      {
        // 收藏
        name: 'collect',
        path: 'collect',
        component: () => import('@/views/Layout/Collect')
      },
      {
        // 喜欢
        name: 'like',
        path: 'like',
        component: () => import('@/views/Layout/Like')
      },
      {
        // 我的
        name: 'user',
        path: 'user',
        component: () => import('@/views/Layout/User')
      }
    ]
  },
  {
    // 面经详情
    path: '/detail',
    component: () => import('@/views/Detail')
  }
]

// 创建路由实例
const router = new VueRouter({
  routes
})

export default router
