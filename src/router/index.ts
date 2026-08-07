import { createRouter, createWebHashHistory } from 'vue-router';
import Principal from '../views/Principal.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: Principal 
  },
  {
    path: '/club',
    name: 'club',

    component: () => import('../views/Club.vue') 
  },
  {
    path: '/categorias',
    name: 'categorias',

    component: () => import('../views/Categorias.vue') 
  },
  {
    path: '/contactos',
    name: 'contactos',

    component: () => import('../views/Contactos.vue') 
  },
  {
    path: '/login',
    name: 'login',

    component: () => import('../views/auth/login.vue') 
  },
  {
    path: '/register',
    name: 'register',

    component: () => import('../views/auth/register.vue') 
  },
  {
    path: '/dashboard',
    name: 'dashboard',

    component: () => import('../views/auth/dashboard.vue') 
  }
  
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
});

export default router;

