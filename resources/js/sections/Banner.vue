<template>
    <section class="hero-section">
        <div class="container">
            <h1>{{ title }}</h1>
            <p>{{ subtitle }}</p>
        </div>
    </section>
</template>

<script>
export default {
    props: {
        title: String,
        subtitle: String,
    },
};
</script>
