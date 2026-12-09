import { createRouter, createWebHistory } from 'vue-router';
import PersonajesView from '../views/PersonajesView.vue';
import CatalogosView from '../views/CatalogosView.vue';
import ComprasView from '../views/ComprasView.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/personajes' },
    { path: '/personajes', component: PersonajesView },
    { path: '/catalogos', component: CatalogosView },
    { path: '/compras', component: ComprasView }
  ]
});