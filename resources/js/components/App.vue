<template>
    <div>
        <nav class="navbar navbar-expand navbar-dark bg-dark px-3">
            <a class="navbar-brand" href="#">Laravel Vue</a>

            <ul class="navbar-nav">
                <li class="nav-item">
                    <router-link class="nav-link" to="/">Home</router-link>
                </li>
                <li class="nav-item">
                    <router-link class="nav-link" to="/about">About</router-link>
                </li>
            </ul>
        </nav>

        <router-view />
    </div>
</template>
