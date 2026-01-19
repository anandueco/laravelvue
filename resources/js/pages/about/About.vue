<template>

    <Banner
            title="Welcome to Our about page"
            subtitle="We building......"
        />
        <AboutTableSection />
</template>



<script>
import Banner from '../../sections/Banner.vue';
import AboutTableSection from '../../sections/AboutTableSection.vue';

export default {
    components: {
        Banner,
        AboutTableSection,
    },
};
</script>
