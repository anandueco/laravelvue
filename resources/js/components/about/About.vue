<template>
    <div class="container mt-4">
        <h2>About Page</h2>
        <p>This is About</p>
    </div>

    <Banner
            title="Welcome to Our about page"
            subtitle="We building......"
        />
</template>



<script>
import Banner from '../../sections/Banner.vue';

export default {
    components: {
        Banner,
    },
};
</script>