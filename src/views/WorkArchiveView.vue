<script setup lang="ts">
import { projects } from '../data/projects';
import { RouterLink } from 'vue-router';
import ContactWithFooter from '../components/ContactWithFooter.vue';
import { useHead } from '@vueuse/head';

useHead({
    title: 'Work Archive | Elysian Landscapes',
    meta: [
        {
            name: 'description',
            content: 'Browse our extensive portfolio of luxury residential and commercial landscape projects. From English gardens to modern rooftop terraces.'
        },
        { property: 'og:title', content: 'Work Archive | Elysian Landscapes' },
        { property: 'og:description', content: 'Browse our extensive portfolio of luxury landscape projects.' },
        { property: 'og:image', content: '/project_garden_path.png' },
    ]
});
</script>

<template>
    <div class="pt-32 min-h-screen bg-cream">
        <div class="max-w-7xl mx-auto px-6 md:px-12 mb-24">
            <h1 class="text-5xl md:text-7xl font-serif text-primary mb-6">Archive</h1>
            <p class="text-slate-500 max-w-xl text-lg font-light">
                A collection of our residential and commercial landscape commissions, spanning restoration, outdoor
                living, and water features.
            </p>
        </div>

        <div class="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 mb-24">
            <RouterLink v-for="project in projects" :key="project.id" :to="`/work/${project.id}`"
                class="group cursor-pointer block">
                <div class="overflow-hidden aspect-4/3 mb-6">
                    <img :src="project.mainImage" :alt="project.title"
                        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div
                    class="flex justify-between items-baseline border-b border-primary/20 pb-4 group-hover:border-primary transition-colors">
                    <h2 class="text-2xl font-serif text-primary">{{ project.title }}</h2>
                    <span class="text-xs uppercase tracking-widest text-slate-500">{{ project.location }}</span>
                </div>
                <p class="mt-4 text-slate-600 font-light line-clamp-2">
                    {{ project.description }}
                </p>
            </RouterLink>
        </div>

        <ContactWithFooter />
    </div>
</template>
