<script setup lang="ts">
import { useMotion } from '@vueuse/motion';
</script>

<template>
    <section id="philosophy" class="py-24 bg-stone-100">
        <div class="max-w-7xl mx-auto px-6 md:px-12">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <!-- Content -->
                <div v-motion-fade-visible-once>
                    <span class="block w-12 h-0.5 bg-primary/30 mb-8"></span>
                    <h2 class="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                        We believe in the<br />
                        <span class="italic text-accent">art of slowing down.</span>
                    </h2>
                    <p class="text-slate-600 leading-relaxed mb-6 font-light text-lg">
                        In a world that moves too fast, your garden should be a place where time stands still. We design
                        landscapes that invite you to pause, breathe, and reconnect with the rhythms of nature.
                    </p>
                    <p class="text-slate-600 leading-relaxed mb-8 font-light text-lg">
                        From the structured elegance of English gardens to the wild beauty of native meadows, our
                        approach is rooted in sustainability and defined by craftsmanship.
                    </p>

                    <div class="grid grid-cols-2 gap-8 mt-12 border-t border-stone-200 pt-8">
                        <div>
                            <h4 class="font-serif text-xl mb-2 text-primary">Native First</h4>
                            <p class="text-sm text-slate-500">Supporting local ecology through thoughtful plant
                                selection and seasonal resilience.</p>
                        </div>
                        <div>
                            <h4 class="font-serif text-xl mb-2 text-primary">Living Design</h4>
                            <p class="text-sm text-slate-500">Spaces that evolve and grow more beautiful with every
                                passing year.</p>
                        </div>
                    </div>
                </div>

                <!-- Image -->
                <div v-motion :initial="{ opacity: 0, x: 50 }"
                    :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 800 } }"
                    class="relative h-[600px] w-full">
                    <div class="absolute inset-0 bg-primary/5 -translate-x-4 translate-y-4"></div>
                    <img src="/philosophy_nature_detail.png" alt="Nature Detail"
                        class="absolute inset-0 w-full h-full object-cover shadow-xl grayscale-20" />
                </div>
            </div>
        </div>
    </section>
</template>
