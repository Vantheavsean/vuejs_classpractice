import SignIn from '@/components/auth/signin.vue';
import SignUp from '@/components/auth/signup.vue';
import Dashboard from '@/components/pages/dashboard.vue';


import { createRouter, createWebHistory } from 'vue-router';
const routes = [
    {
        path: '/signin',
        name: 'SignIn',
        component: SignIn,
    },
    {
        path: '/signup',
        name: 'SignUp',
        component: SignUp,
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
    },
    { path: '/:pathMatch(.*)*', redirect: { name: 'SignIn' } },
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes,
});

export default router;