<script setup lang="ts">
import ContactWithFooter from '../components/ContactWithFooter.vue';
import { useHead } from '@vueuse/head';

useHead({
    title: 'The Team | Elysian Landscapes',
    meta: [
        {
            name: 'description',
            content: 'Meet the architects, horticulturists, and designers behind Elysian Landscapes. Led by Principal Architect James Sterling.'
        },
        { property: 'og:title', content: 'The Team | Elysian Landscapes' },
        { property: 'og:description', content: 'Meet the architects, horticulturists, and designers behind Elysian Landscapes.' },
        { property: 'og:image', content: '/team_james_sterling.png' },
    ]
});


const team = [
    {
        name: "James Sterling",
        role: "Principal Architect",
        bio: "With over 20 years of experience, James leads the studio with a philosophy rooted in the intersection of architecture and ecology.",
        image: "/team_james_sterling.png"
    },
    {
        name: "Elena Rossi",
        role: "Head Horticulturist",
        bio: "Elena's encyclopedic knowledge of native flora ensures every project is not just beautiful, but resilient and sustainable.",
        image: "/team_elena_rossi.png"
    },
    {
        name: "Marcus Chen",
        role: "Project Lead",
        bio: "Marcus bridges the gap between the studio's vision and the reality of construction, overseeing every detail on site.",
        image: "/project_garden_detail_2.png" // Reusing
    }
];
</script>

<template>
    <div class="pt-32 min-h-screen bg-cream">
        <div class="max-w-7xl mx-auto px-6 md:px-12 mb-24">
            <h1 class="text-5xl md:text-7xl font-serif text-primary mb-6">The Team</h1>
            <p class="text-slate-500 max-w-xl text-lg font-light">
                Meet the architects, designers, and horticulturists dedicated to crafting your sanctuary.
            </p>
        </div>

        <div class="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-24">
            <div v-for="member in team" :key="member.name" class="group">
                <div
                    class="overflow-hidden aspect-4/5 mb-6 grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img :src="member.image" :alt="member.name" class="w-full h-full object-cover" />
                </div>
                <h3 class="text-2xl font-serif text-primary">{{ member.name }}</h3>
                <p class="text-xs uppercase tracking-widest text-accent mb-4">{{ member.role }}</p>
                <p class="text-slate-600 font-light text-sm leading-relaxed">{{ member.bio }}</p>
            </div>
        </div>

        <ContactWithFooter />
    </div>
</template>
