import Home from '../pages/home/Home.vue';
import About from '../pages/about/About.vue';

export default [
    {
        path: '/',
        name: 'home',
        component: Home,
    },
    {
        path: '/about',
        name: 'about',
        component: About,
    },
];


