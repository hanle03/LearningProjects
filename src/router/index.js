import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '@/store'

import Layout from '@/views/layout'
import Home from '@/views/layout/home'
import Category from '@/views/layout/category'
import Cart from '@/views/layout/cart'
import User from '@/views/layout/user'

const Search = () => import('@/views/search')
const SearchList = () => import('@/views/search/list')
const ProDetail = () => import('@/views/prodetail')
const Login = () => import('@/views/login')
const Pay = () => import('@/views/pay')
const Myorder = () => import('@/views/myorder')
const Address = () => import('@/views/address')
const AddressEdit = () => import('@/views/address/addressEdit')

Vue.use(VueRouter)

const routes = [
  { path: '/login', component: Login },
  {
    path: '/',
    redirect: '/home',
    component: Layout,
    children: [
      { path: '/home', component: Home },
      { path: '/category', component: Category },
      { path: '/cart', component: Cart },
      { path: '/user', component: User }
    ]
  },
  { path: '/search', component: Search },
  { path: '/searchList', component: SearchList },
  { path: '/prodetail/:id', component: ProDetail },
  { path: '/pay', component: Pay },
  { path: '/myorder', component: Myorder },
  { path: '/address', component: Address },
  { path: '/address/edit', component: AddressEdit }
]

const router = new VueRouter({
  routes
})

const authUrl = ['/pay', '/myorder']
// vue router 导航守卫，每次页面访问请求都会经过导航守卫
// 1.to：route对象，到哪去，页面跳转的目标位置
// 2.from：route对象，从哪来，页面跳转前的初始位置
// 3.next：执行跳转的方法
//        next() 调用就是放行
//        next(路径) 跳转到传入的拦截页面
router.beforeEach((to, from, next) => {
  // console.log(to, from, next)
  if (!authUrl.includes(to.path)) {
    next()
    return
  }
  const token = store.getters.token
  if (token) {
    next()
    return
  }
  next('/login')
})

export default router
