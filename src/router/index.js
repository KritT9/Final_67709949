import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/employees',
    name: 'employees',
    component: () => import('../views/employee.vue')
  },
 {
    path: '/emp_edit',
    name: 'emp_edit',
    component: () => import('../views/employee_edit.vue')
  },
   {
    path: '/add_emp',
    name: 'add_emp',
    component: () => import('../views/add_employee.vue')
  }



]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router;