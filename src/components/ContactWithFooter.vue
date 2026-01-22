<script setup lang="ts">
</script>

<template>
    <footer id="contact" class="bg-primary text-cream py-24 relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">

            <!-- CTA Column -->
            <div>
                <h2 class="text-5xl md:text-6xl font-serif mb-8 leading-none">
                    Start a <br /><span class="italic text-accent">conversation.</span>
                </h2>
                <p class="text-cream/70 text-lg font-light max-w-md mb-12">
                    Ready to transform your outdoor space? We are currently accepting commissions for the upcoming
                    season.
                </p>

                <div class="space-y-4 text-cream/80">
                    <p>hello@elysianlandscapes.com</p>
                    <p>+1 (555) 012-3456</p>
                    <p class="mt-8 text-sm opacity-50">Los Angeles • Hamptons • London</p>
                </div>
            </div>

            <!-- Form Column -->
            <div class="bg-cream/5 p-8 backdrop-blur-sm border border-cream/10">
                <form class="space-y-6">
                    <div class="grid grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <label class="text-xs uppercase tracking-widest text-cream/50">Name</label>
                            <input type="text"
                                class="w-full bg-transparent border-b border-cream/20 py-2 text-cream focus:border-accent focus:outline-none transition-colors"
                                placeholder="John Doe" />
                        </div>
                        <div class="space-y-2">
                            <label class="text-xs uppercase tracking-widest text-cream/50">Email</label>
                            <input type="email"
                                class="w-full bg-transparent border-b border-cream/20 py-2 text-cream focus:border-accent focus:outline-none transition-colors"
                                placeholder="john@example.com" />
                        </div>
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs uppercase tracking-widest text-cream/50">Details</label>
                        <textarea rows="4"
                            class="w-full bg-transparent border-b border-cream/20 py-2 text-cream focus:border-accent focus:outline-none transition-colors"
                            placeholder="Tell us about your property..."></textarea>
                    </div>
                    <button
                        class="w-full bg-accent text-primary font-semibold py-4 mt-4 hover:bg-cream transition-colors uppercase tracking-widest text-sm">
                        Send Inquiry
                    </button>
                </form>
            </div>

        </div>

        <!-- Bottom Bar -->
        <div
            class="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-cream/10 flex justify-between text-xs text-cream/40 uppercase tracking-widest">
            <p>&copy; 2024 Elysian Landscapes</p>
            <div class="space-x-4">
                <a href="#" class="hover:text-white transition-colors">Instagram</a>
                <a href="#" class="hover:text-white transition-colors">Pinterest</a>
            </div>
        </div>
    </footer>
</template>
