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
    path: '/account',
    component: () => import('../views/auth/account.vue'),
    meta: { requiresAuth: true, hideFooter: true },
    children: [
      {
        path: '',
        name: 'account',
        redirect: '/dashboard'
      },
      {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('../views/auth/dashboard.vue') 
      },
      {
        path: '/categories',
        name: 'categories',
        component: () => import('../views/auth/categories.vue') 
      },
      {
        path: '/payments',
        name: 'payments',
        component: () => import('../views/auth/payments.vue') 
      },
      {
        path: '/stats',
        name: 'stats',
        component: () => import('../views/auth/stats.vue') 
      },
      {
        path: '/users',
        name: 'users',
        component: () => import('../views/auth/users.vue') 
      }
    ]
  }
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach(async(to)=>{
  const isAuth=localStorage.getItem('token');

  if(to.meta.requiresAuth && !isAuth){
    return {name:'login'}
  }
  if ((to.name === 'login' || to.name === 'register') && isAuth) {
    return { name: 'account' };
  }

});

export default router;

