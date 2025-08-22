import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../components/Dashboard.vue';

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
  },
  {
    path: '/persona/:id', // :id è un parametro dinamico
    name: 'DettaglioPersona',
    // Carichiamo questo componente solo quando serve (lazy loading)
    component: () => import('../components/DettaglioPersona.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;