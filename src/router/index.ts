import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/componenets//views/dashboardView.vue'
import LeaveListView from '@/componenets/views/LeaveListView.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: DashboardView },
  { path: '/leaves', name: 'Leaves', component: LeaveListView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
