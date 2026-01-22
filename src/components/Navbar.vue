<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const route = useRoute();
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
    if (isMobileMenuOpen.value) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
};

const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
    document.body.style.overflow = '';
};

const isDarkText = computed(() => {
    // Routes that have a light background at the top, requiring dark text
    const lightBgRoutes = ['/work', '/team'];

    // If we are scrolled, always use dark text (cream navbar)
    if (isScrolled.value) return true;

    // If we are on a route with a light background, use dark text
    if (lightBgRoutes.includes(route.path)) return true;

    return false;
});

const handleScroll = () => {
    isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
    <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent" :class="[
        isScrolled ? 'bg-cream/95 backdrop-blur-md py-4 shadow-sm border-stone-200' : 'bg-transparent py-6'
    ]">
        <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <!-- Logo -->
            <RouterLink to="/" class="text-2xl font-serif font-semibold tracking-wide"
                :class="isDarkText ? 'text-primary' : 'text-cream'">
                Elysian Landscapes.
            </RouterLink>

            <!-- Desktop Links -->
            <div class="hidden md:flex space-x-8 items-center">
                <RouterLink to="/work"
                    class="text-sm font-medium tracking-widest uppercase hover:opacity-70 transition-colors"
                    :class="isDarkText ? 'text-primary' : 'text-cream'">Work</RouterLink>
                <RouterLink :to="{ path: '/', hash: '#studio' }"
                    class="text-sm font-medium tracking-widest uppercase hover:opacity-70 transition-colors"
                    :class="isDarkText ? 'text-primary' : 'text-cream'">Studio</RouterLink>
                <RouterLink :to="{ path: '/', hash: '#philosophy' }"
                    class="text-sm font-medium tracking-widest uppercase hover:opacity-70 transition-colors"
                    :class="isDarkText ? 'text-primary' : 'text-cream'">Philosophy</RouterLink>
                <RouterLink :to="{ path: '/', hash: '#contact' }"
                    class="px-6 py-2 border transition-all duration-300 text-sm tracking-widest uppercase" :class="[
                        isDarkText
                            ? 'border-primary text-primary hover:bg-primary hover:text-white'
                            : 'border-cream text-cream hover:bg-cream hover:text-primary'
                    ]">
                    Inquire
                </RouterLink>
            </div>

            <!-- Mobile Menu Button -->
            <button class="md:hidden z-50 relative" @click="toggleMobileMenu" :class="[
                (isMobileMenuOpen || isDarkText) ? 'text-primary' : 'text-cream'
            ]">
                <span class="sr-only">Toggle menu</span>
                <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>

            <!-- Mobile Menu Overlay -->
            <Teleport to="body">
                <transition enter-active-class="transition duration-300 ease-out"
                    enter-from-class="transform translate-x-full opacity-0"
                    enter-to-class="transform translate-x-0 opacity-100"
                    leave-active-class="transition duration-200 ease-in"
                    leave-from-class="transform translate-x-0 opacity-100"
                    leave-to-class="transform translate-x-full opacity-0">
                    <div v-show="isMobileMenuOpen"
                        class="fixed inset-0 bg-cream z-40 flex flex-col justify-center items-center">
                        <div class="flex flex-col space-y-8 text-center">
                            <RouterLink to="/" @click="closeMobileMenu" class="text-3xl font-serif text-primary">Home
                            </RouterLink>
                            <RouterLink to="/work" @click="closeMobileMenu" class="text-3xl font-serif text-primary">
                                Work
                            </RouterLink>
                            <RouterLink :to="{ path: '/', hash: '#studio' }" @click="closeMobileMenu"
                                class="text-3xl font-serif text-primary">Studio</RouterLink>
                            <RouterLink :to="{ path: '/', hash: '#philosophy' }" @click="closeMobileMenu"
                                class="text-3xl font-serif text-primary">Philosophy</RouterLink>
                            <RouterLink :to="{ path: '/', hash: '#contact' }" @click="closeMobileMenu"
                                class="text-3xl font-serif text-primary">Contact</RouterLink>
                            <RouterLink to="/team" @click="closeMobileMenu" class="text-3xl font-serif text-primary">
                                Team
                            </RouterLink>
                        </div>
                    </div>
                </transition>
            </Teleport>

        </div>
    </nav>
</template>
