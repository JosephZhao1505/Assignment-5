import { createWebHistory, createRouter } from 'vue-router'
import homeview from '../views/homeview.vue';
import Moviesview from '../views/moviesview.vue';
import Registerview from '../views/registerview.vue';


const routes = [
    { path: '/', component: homeview },
    {path: '/home', component: Moviesview},
    {path:'/register', component: Registerview},

]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;