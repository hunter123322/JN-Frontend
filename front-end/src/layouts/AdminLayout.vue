<!-- src/layouts/AdminLayout.vue -->
<template>
    <div class="min-h-screen bg-white text-black flex flex-col md:flex-row">
        <!-- MOBILE TOP BAR -->
        <header class="flex items-center justify-between px-4 py-3 border-b border-gray-200 md:hidden">
            <span class="font-semibold text-lg">Admin Panel</span>

            <button @click="sidebarOpen = true" class="p-2 border border-black rounded">
                ☰
            </button>
        </header>

        <!-- MOBILE OVERLAY -->
        <div v-if="sidebarOpen" class="fixed inset-0 bg-black/40 z-40 md:hidden" @click="sidebarOpen = false" />

        <!-- SIDEBAR -->
        <aside class="
        fixed z-50 inset-y-0 left-0 w-64 bg-white border-r border-gray-200
        flex flex-col transform transition-transform duration-300
        md:static md:translate-x-0
      " :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'">
            <div class="px-6 py-6 text-center font-semibold text-lg border-b border-gray-200">
                Admin Panel
            </div>

            <nav class="flex-1 px-4 py-4 space-y-2">
                <RouterLink v-for="link in links" :key="link.name" :to="link.path" @click="sidebarOpen = false" class="
            block py-2 px-3 rounded font-medium transition
            text-gray-700 hover:bg-black hover:text-white
          " :class="{ 'bg-black text-white': isActive(link.path) }">
                    {{ link.name }}
                </RouterLink>
            </nav>

            <div class="px-4 pb-4">
                <button class="
            w-full text-left py-2 px-3 border border-black rounded
            hover:bg-gray-100 transition font-medium
          " @click="logout">
                    Logout
                </button>
            </div>
        </aside>

        <!-- MAIN CONTENT -->
        <main class="flex-1 p-4 md:p-8 overflow-y-auto">
            <slot />
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface Link {
    name: string
    path: string
}

const router = useRouter()
const route = useRoute()
const sidebarOpen = ref(false)

const links: Link[] = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Albums', path: '/admin/albums' },
    { name: 'Highlights', path: '/admin/highlights' },
    { name: 'Bookings', path: '/admin/bookings' },
]

function isActive(path: string) {
    return route.path === path
}

function logout() {
    localStorage.clear()
    router.push('/admin/login')
}
</script>
