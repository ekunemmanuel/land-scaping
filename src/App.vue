<script setup lang="ts">
import { ref, watch } from 'vue';
import Navbar from './components/Navbar.vue';
import Preloader from './components/Preloader.vue';
import { RouterView, useRoute } from 'vue-router';

const route = useRoute();
const isLoading = ref(true);
const isInitialLoad = ref(true);

// Watch for route changes to trigger preloader
watch(() => route.path, (newPath, oldPath) => {
  if (newPath !== oldPath) {
    isLoading.value = true;
  }
});

const handleAnimationEnd = () => {
  isLoading.value = false;
  isInitialLoad.value = false;
};
</script>

<template>
  <div class="bg-cream min-h-screen text-slate-800 font-sans selection:bg-primary selection:text-white">
    <Preloader v-if="isLoading" :is-initial="isInitialLoad" @animation-end="handleAnimationEnd" />
    <Navbar />
    <RouterView />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}
</style>
