import Home from '../components/home/Home.vue';
import About from '../components/about/About.vue';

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


