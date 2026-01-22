<script setup lang="ts">
import { ref, onMounted } from 'vue';

const props = defineProps({
    isInitial: {
        type: Boolean,
        default: true
    }
});

const emit = defineEmits(['complete', 'animation-end']);
const isVisible = ref(true);
const progress = ref(0);

onMounted(() => {
    // Disable scroll
    document.body.style.overflow = 'hidden';

    // Faster speed for navigation, slower for initial load
    const intervalTime = props.isInitial ? 200 : 50;
    const increment = props.isInitial ? 15 : 25;

    // Simulate loading progress
    const interval = setInterval(() => {
        progress.value += Math.random() * increment;
        if (progress.value >= 100) {
            progress.value = 100;
            clearInterval(interval);
            setTimeout(() => {
                startExit();
            }, props.isInitial ? 500 : 200); // Shorter pause on nav
        }
    }, intervalTime);
});

const isExiting = ref(false);

const startExit = () => {
    isExiting.value = true;

    // Wait for the last column to finish animating.
    // 5 columns. Last one starts at (5-1)*100 = 400ms delay.
    // Animation duration = 700ms.
    // Total = 1100ms.
    // Let's give it 1500ms to be safe.

    emit('complete');

    setTimeout(() => {
        isVisible.value = false;
    }, 1500);
};

const onTransitionEnd = () => {
    document.body.style.overflow = '';
    // Signal that the component is fully done and can be unmounted
    emit('animation-end');
};
</script>

<template>
    <transition @after-leave="onTransitionEnd">
        <div v-if="isVisible" class="fixed inset-0 z-100 flex flex-col pointer-events-auto">

            <!-- Background Columns -->
            <div class="absolute inset-0 flex w-full h-full z-0">
                <div v-for="i in 5" :key="i"
                    class="flex-1 bg-primary h-full transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] transform origin-top"
                    :class="isExiting ? '-translate-y-full' : 'translate-y-0'"
                    :style="{ transitionDelay: isExiting ? `${(i - 1) * 100}ms` : '0ms' }"></div>
            </div>

            <!-- Content Container -->
            <div class="relative z-10 flex-1 flex flex-col items-center justify-center text-cream w-full h-full">
                <div class="relative overflow-hidden mb-6 transition-all duration-700 ease-out transform pointer-events-none"
                    :class="isExiting ? '-translate-y-8 opacity-0' : 'translate-y-0 opacity-100'">
                    <!-- Text Reveal Animation -->
                    <h1 class="text-4xl md:text-6xl font-serif font-light tracking-widest animate-fade-in-up">
                        ELYSIAN
                    </h1>
                </div>

                <!-- Progress Bar -->
                <div class="w-64 h-px bg-white/20 relative overflow-hidden transition-all duration-700 delay-100 ease-out transform pointer-events-none"
                    :class="isExiting ? '-translate-y-8 opacity-0' : 'translate-y-0 opacity-100'">
                    <div class="absolute left-0 top-0 h-full bg-accent transition-all duration-300 ease-out"
                        :style="{ width: `${progress}%` }"></div>
                </div>

                <div class="mt-4 text-xs font-sans tracking-[0.2em] text-white/50 transition-all duration-700 delay-200 ease-out transform pointer-events-none"
                    :class="isExiting ? '-translate-y-8 opacity-0' : 'translate-y-0 opacity-100'">
                    LOADING EXPERIENCE
                </div>
            </div>

            <!-- Percentage Counter -->
            <div class="absolute bottom-6 right-6 md:bottom-12 md:right-12 z-20 overflow-hidden pointer-events-none">
                <div class="text-[5rem] md:text-[8rem] font-serif leading-none text-white/10 transition-all duration-700 delay-300 ease-out transform"
                    :class="isExiting ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'">
                    {{ Math.round(progress) }}
                </div>
            </div>

        </div>
    </transition>
</template>

<style scoped>
.animate-fade-in-up {
    animation: fadeInUp 1s ease-out forwards;
    opacity: 0;
    transform: translateY(20px);
}

@keyframes fadeInUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
