<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
    <div class="h-screen bg-cream flex items-center justify-center px-6">
        <div class="text-center max-w-lg">
            <h1 class="text-9xl font-serif text-primary mb-4 opacity-20">404</h1>
            <h2 class="text-4xl font-serif text-primary mb-6">Lost in the wilderness?</h2>
            <p class="text-slate-600 font-light text-lg mb-12">
                The page you are looking for has been moved, removed, or never existed. Let's get you back on the path.
            </p>

            <RouterLink to="/"
                class="inline-block px-8 py-3 bg-primary text-cream hover:bg-accent hover:text-primary transition-colors uppercase tracking-widest text-sm">
                Return Home
            </RouterLink>
        </div>
    </div>
</template>
