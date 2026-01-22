<script setup lang="ts">
import { useMotion } from '@vueuse/motion';
import { ref } from 'vue';

const target = ref();

useMotion(target, {
    initial: { opacity: 0, y: 50 },
    enter: {
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 50,
            damping: 20,
            delay: 200
        }
    },
})
</script>

<template>
    <section class="relative h-screen w-full overflow-hidden">
        <!-- Background Image -->
        <div class="absolute inset-0">
            <!-- Placeholder for generated image -->
            <img src="/hero_luxury_estate.png" alt="Luxury Estate Garden" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-black/30"></div>
        </div>

        <!-- Content -->
        <div class="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
            <div ref="target" class="max-w-4xl">
                <p class="text-cream/90 tracking-[0.2em] uppercase text-sm mb-6 font-medium">Residential & Estate
                    Landscape Design</p>
                <h1 class="text-5xl md:text-7xl lg:text-8xl font-serif text-cream mb-8 leading-tight">
                    Transforming Spaces<br />Into Sanctuaries
                </h1>
                <div class="mt-8">
                    <a href="#work"
                        class="group inline-flex items-center space-x-2 text-cream border-b border-cream/50 pb-1 hover:border-cream transition-all">
                        <span class="text-sm tracking-widest uppercase">View Our Work</span>
                        <span class="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                </div>
            </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 5v14"></path>
                <path d="m19 12-7 7-7-7"></path>
            </svg>
        </div>
    </section>
</template>
