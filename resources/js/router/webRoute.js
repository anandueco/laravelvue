import Home from '../pages/home/Home.vue';
import About from '../pages/about/About.vue';
import Test from '../pages/test/Test.vue';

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
    {
        path: '/test',
        name: 'test',
        component: Test,
    },
];


