import { createWebHistory, createRouter } from 'vue-router'
import Homeview from '../views/homeview.vue';
import Moviesview from '../views/moviesview.vue';
import Registerview from '../views/registerview.vue';
import Loginview from '../views/loginview.vue';
import Detailview from '../views/detailview.vue';

const routes = [
    {path: '/', component: Homeview},
    {path: '/movies', component: Moviesview},
    {path: '/register', component: Registerview},
    {path: '/login', component: Loginview},
    { path: '/movies/:id', component: Detailview},
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;