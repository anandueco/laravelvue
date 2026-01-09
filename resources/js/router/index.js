import { createRouter, createWebHistory } from 'vue-router';

import webRoutes from './webRoute';
import adminRoutes from './adminRoute';

const routes = [
    ...webRoutes,
    ...adminRoutes,
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;


