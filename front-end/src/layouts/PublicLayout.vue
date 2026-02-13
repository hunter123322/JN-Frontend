<template>
    <div class="min-h-screen flex flex-col bg-white text-black">
        <!-- Header -->
        <header class="bg-black text-white">
            <div class="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                <!-- Logo -->
                <div class="flex items-center text-xl font-semibold tracking-tight">
                    <img src="/img/logo.jpg" alt="logo" class="rounded-full w-10 mr-3" />
                    <p class="md:flex hidden">JN Photography</p>
                </div>

                <!-- Mobile menu button -->
                <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden">
                    <span class="sr-only">Open main menu</span>
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                <!-- Desktop Navigation -->
                <nav class="hidden md:flex items-center gap-8 text-sm font-medium">
                    <RouterLink to="/" class="hover:text-gray-600">Home</RouterLink>
                    <RouterLink to="/gallery" class="hover:text-gray-600">Gallery</RouterLink>
                    <RouterLink to="/services" class="hover:text-gray-600">Services</RouterLink>
                    <RouterLink to="/about" class="hover:text-gray-600">About</RouterLink>
                    <RouterLink to="/contact" class="hover:text-gray-600">Contact</RouterLink>
                </nav>
            </div>

            <!-- Mobile Navigation -->
            <div v-if="mobileMenuOpen" class="md:hidden bg-black">
                <div class="px-6 py-4 flex flex-col gap-3">
                    <RouterLink to="/" class="hover:text-gray-600">Home</RouterLink>
                    <RouterLink to="/gallery" class="hover:text-gray-600">Gallery</RouterLink>
                    <RouterLink to="/services" class="hover:text-gray-600">Services</RouterLink>
                    <RouterLink to="/about" class="hover:text-gray-600">About</RouterLink>
                    <RouterLink to="/contact" class="hover:text-gray-600">Contact</RouterLink>
                </div>
            </div>
        </header>

        <!-- Page Content -->
        <main class="flex-1">
            <router-view />
        </main>

        <!-- Footer -->
        <footer class="bg-black text-white">
            <div class="max-w-7xl mx-auto px-6 py-10 grid gap-6 md:grid-cols-3 text-sm">
                <!-- Business Info -->
                <div class="space-y-2">
                    <div class="font-semibold">JN Photography</div>
                    <div class="text-gray-400">Serving Bacacay, Albay & nearby areas</div>
                    <div class="flex gap-4 text-gray-400">
                        <a href="https://www.facebook.com/jnphotographybicol/" aria-label="Facebook"
                            class="hover:text-white">FB</a>
                        <a href="https://www.instagram.com/jn_photography_bicol/" aria-label="Instagram"
                            class="hover:text-white">IG</a>
                        <a href="https://x.com/" aria-label="Twitter" class="hover:text-white">X</a>
                    </div>
                </div>

                <!-- Legal -->
                <div class="space-y-2 md:col-span-2 md:text-right">
                    <div class="flex flex-col md:flex-row md:justify-end gap-4">
                        <RouterLink to="/PrivacyPolicy" class="hover:text-gray-400">
                            Privacy Policy
                        </RouterLink>
                        <RouterLink to="/terms" class="hover:text-gray-400">
                            Terms & Conditions
                        </RouterLink>
                    </div>
                    <div class="text-gray-500 mt-2">
                        © {{ new Date().getFullYear() }} JN Photography. All rights reserved.
                    </div>
                    <div class="text-gray-500 mt-2 cursor-pointer hover:text-gray-300" @click="goto()">
                        Log in
                    </div>
                </div>
            </div>
        </footer>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router';

const mobileMenuOpen = ref(false)
const router = useRouter()
const goto = async () => {
    router.push("admin/login")
}
</script>
