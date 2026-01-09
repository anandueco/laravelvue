<template>
    <div>
        <Banner
            title="Welcome to Our Website"
            subtitle="We build amazing things"
        />

        <Bold />
    </div>
</template>

<script>
import Banner from '../../sections/Banner.vue';
import Bold from '../../sections/Bold.vue';


export default {
    components: {
        Banner,
        Bold,
    },
};
</script>
