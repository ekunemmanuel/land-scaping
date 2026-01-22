<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue';
import ProjectGallery from '../components/ProjectGallery.vue';
import StudioSection from '../components/StudioSection.vue';
import PhilosophySection from '../components/PhilosophySection.vue';
import ContactWithFooter from '../components/ContactWithFooter.vue';
import { useHead } from '@vueuse/head';

useHead({
    title: 'Elysian Landscapes | Luxury Sustainable Design',
    meta: [
        {
            name: 'description',
            content: 'Elysian Landscapes creates bespoke, sustainable outdoor sanctuaries that blend modern architecture with native ecology. Specializing in luxury garden design, pools, and hardscaping.'
        },
        { property: 'og:title', content: 'Elysian Landscapes | Luxury Sustainable Design' },
        { property: 'og:description', content: 'Crafting bespoke outdoor sanctuaries where architecture meets ecology.' },
        { property: 'og:image', content: '/hero_luxury_estate.png' },
    ]
});
</script>

<template>
    <main>
        <HeroSection />
        <ProjectGallery />
        <StudioSection />
        <PhilosophySection />
        <ContactWithFooter />
    </main>
</template>
