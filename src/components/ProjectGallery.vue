<script setup lang="ts">
import { useMotion } from '@vueuse/motion';
import { ref } from 'vue';
import { projects } from '../data/projects';
import { RouterLink } from 'vue-router';

// Map the generated projects to the display size logic for the home page gallery
const featuredProjects = [
    { ...projects.find(p => p.id === 'cotswold-estate')!, size: 'large' },
    { ...projects.find(p => p.id === 'sunset-ridge')!, size: 'regular' },
    { ...projects.find(p => p.id === 'vineyard-infinity')!, size: 'regular' }
];

const target = ref();
</script>

<template>
    <section id="work" class="py-24 px-6 md:px-12 bg-cream">
        <div class="max-w-7xl mx-auto">
            <div v-motion-fade-visible-once class="mb-16 md:flex justify-between items-end">
                <div>
                    <p class="text-primary/70 tracking-widest uppercase text-xs font-bold mb-4">Selected Works</p>
                    <h2 class="text-4xl md:text-5xl font-serif text-primary">Curated Landscapes</h2>
                </div>
                <div class="mt-6 md:mt-0">
                    <RouterLink to="/work"
                        class="text-sm border-b border-primary/30 pb-1 text-primary hover:border-primary transition-colors uppercase tracking-widest">
                        View Full Archive
                    </RouterLink>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <RouterLink v-for="(project, index) in featuredProjects" :key="project.id" :to="`/work/${project.id}`"
                    v-motion :initial="{ opacity: 0, y: 50 }"
                    :visibleOnce="{ opacity: 1, y: 0, transition: { delay: index * 100 } }"
                    class="group relative overflow-hidden cursor-pointer aspect-3/4"
                    :class="project.size === 'large' ? 'md:col-span-2 md:aspect-video' : ''">
                    <img :src="project.mainImage" :alt="project.title"
                        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>

                    <div
                        class="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <p class="text-white/80 text-xs tracking-widest uppercase mb-2">{{ project.category }}</p>
                        <h3 class="text-white text-2xl font-serif italic">{{ project.title }}</h3>
                    </div>
                </RouterLink>
            </div>
        </div>
    </section>
</template>
