<script setup lang="ts">
import { useMotion } from '@vueuse/motion';
</script>

<template>
    <section id="studio" class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 items-center">

            <!-- Image Grid -->
            <div class="w-full md:w-1/2 grid grid-cols-2 gap-4">
                <div v-motion-fade-visible-once class="space-y-4 mt-8">
                    <img src="/studio_portrait_team.png" alt="Our Studio" class="w-full h-64 object-cover" />
                    <div class="p-6 bg-stone-100 h-48 flex flex-col justify-center">
                        <h4 class="text-3xl font-serif text-primary">15+</h4>
                        <p class="text-sm text-slate-500 uppercase tracking-widest mt-2">Years of Experience</p>
                    </div>
                </div>
                <div v-motion-fade-visible-once :delay="200" class="space-y-4">
                    <div class="p-6 bg-primary text-cream h-48 flex flex-col justify-center">
                        <h4 class="text-3xl font-serif">50+</h4>
                        <p class="text-sm text-white/70 uppercase tracking-widest mt-2">Awards Won</p>
                    </div>
                    <img src="/project_garden_detail_1.png" alt="Detail" class="w-full h-64 object-cover grayscale" />
                </div>
            </div>

            <!-- Content -->
            <div v-motion-fade-visible-once class="w-full md:w-1/2">
                <p class="text-primary/70 tracking-widest uppercase text-xs font-bold mb-4">The Studio</p>
                <h2 class="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                    Cultivating <span class="italic text-accent">connection.</span>
                </h2>
                <p class="text-slate-600 leading-relaxed mb-6 font-light text-lg">
                    Elysian Landscapes was founded on a simple premise: that the spaces outside our walls are just as
                    important as the ones within.
                </p>
                <p class="text-slate-600 leading-relaxed mb-8 font-light text-lg">
                    We are a team of architects, horticulturists, and artisans dedicated to the craft of place-making.
                    Our studio in Los Angeles serves as a laboratory for living design, where we experiment with native
                    palettes and sustainable materials.
                </p>

                <RouterLink to="/team"
                    class="group inline-flex items-center space-x-2 text-primary border-b border-primary/30 pb-1 hover:border-primary transition-all">
                    <span class="text-sm tracking-widest uppercase">Meet the Team</span>
                    <span class="group-hover:translate-x-1 transition-transform">→</span>
                </RouterLink>
            </div>

        </div>
    </section>
</template>
