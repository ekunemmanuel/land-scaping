<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed } from 'vue';
import { projects } from '../data/projects';
import ContactWithFooter from '../components/ContactWithFooter.vue';
import { RouterLink } from 'vue-router';
import { useHead } from '@vueuse/head';

const route = useRoute();
const project = computed(() => projects.find(p => p.id === route.params.id));

useHead({
    title: computed(() => project.value ? `${project.value.title} - Elysian Landscapes` : 'Project Not Found'),
    meta: [
        {
            name: 'description',
            content: computed(() => project.value ? project.value.description : 'Explore our portfolio of luxury landscape projects.')
        },
        { property: 'og:title', content: computed(() => project.value ? project.value.title : 'Project Detail') },
        { property: 'og:description', content: computed(() => project.value ? project.value.description : '') },
        { property: 'og:image', content: computed(() => project.value ? project.value.mainImage : '') },
    ]
});
</script>

<template>
    <div v-if="project" class="bg-cream min-h-screen">
        <!-- Hero Header -->
        <div class="relative h-[80vh] w-full mt-0">
            <img :src="project.mainImage" :alt="project.title" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-black/20"></div>
            <div class="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
                <div class="max-w-7xl mx-auto">
                    <p class="uppercase tracking-widest text-sm mb-4 opacity-80">{{ project.category }} • {{
                        project.year }}</p>
                    <h1 class="text-5xl md:text-7xl font-serif max-w-3xl leading-tight">{{ project.title }}</h1>
                </div>
            </div>
        </div>

        <!-- Content Grid -->
        <div class="max-w-7xl mx-auto px-6 md:px-12 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <!-- Sidebar -->
            <div class="lg:col-span-3 space-y-8 sticky top-32 h-fit">
                <div>
                    <h4 class="text-xs uppercase tracking-widest text-slate-400 mb-2">Location</h4>
                    <p class="text-primary text-lg font-serif">{{ project.location }}</p>
                </div>
                <div>
                    <h4 class="text-xs uppercase tracking-widest text-slate-400 mb-2">Services</h4>
                    <ul class="text-slate-600 font-light space-y-1">
                        <li v-for="service in project.services" :key="service">{{ service }}</li>
                    </ul>
                </div>
                <div>
                    <RouterLink to="/work"
                        class="text-sm border-b border-primary/30 pb-1 text-primary hover:border-primary transition-colors uppercase tracking-widest">
                        ← Back to Archive
                    </RouterLink>
                </div>
            </div>

            <!-- Main Narrative -->
            <div class="lg:col-span-8 lg:col-start-5 space-y-16">
                <div>
                    <h3 class="text-3xl font-serif text-primary mb-6">The Concept</h3>
                    <p class="text-slate-600 text-lg leading-relaxed font-light">{{ project.description }}</p>
                </div>

                <!-- Detail Images 1 -->
                <div class="aspect-video w-full overflow-hidden">
                    <img :src="project.galleryImages[0]" class="w-full h-full object-cover" />
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h3 class="text-2xl font-serif text-primary mb-4">The Challenge</h3>
                        <p class="text-slate-600 leading-relaxed font-light">{{ project.challenge }}</p>
                    </div>
                    <div>
                        <h3 class="text-2xl font-serif text-primary mb-4">The Solution</h3>
                        <p class="text-slate-600 leading-relaxed font-light">{{ project.solution }}</p>
                    </div>
                </div>

                <!-- Detail Images 2 -->
                <div class="aspect-4/5 md:aspect-video w-full overflow-hidden">
                    <img :src="project.galleryImages[1]" class="w-full h-full object-cover" />
                </div>
            </div>
        </div>

        <ContactWithFooter />
    </div>
    <div v-else class="h-screen flex items-center justify-center text-primary">
        Project not found.
    </div>
</template>
