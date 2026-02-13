<!-- src/pages/Gallery.vue -->
<template>
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-8">
        <!-- Header -->
        <header class="space-y-2">
            <h1 class="text-3xl font-semibold">Gallery</h1>
            <p class="text-gray-600">
                Explore public albums by category or unlock your private gallery.
            </p>
        </header>

        <!-- FILTER TABS -->
        <nav class="flex gap-6 border-b border-gray-200 text-sm font-medium">
            <button v-for="tab in tabs" :key="tab" @click="activeTab = tab" class="pb-2 border-b-2 transition" :class="activeTab === tab
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
                ">
                {{ tab }}
            </button>
        </nav>

        <!-- PUBLIC ALBUM GRID -->
        <section>
            <h2 v-show="privateGalleryAlbum.length !== 0" class="text-2xl font-semibold text-gray-700 mb-5">Your Pribate
                Album
            </h2>
            <div v-show="privateGalleryAlbum.length !== 0" class="grid gap-8 sm:grid-cols-2 md:grid-cols-3 mb-5">
                <router-link v-for="album in filteredPrivateAlbums" :key="album._id"
                    :to="`/gallery/private/${album._id}`"
                    class="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition">
                    <div class="overflow-hidden">
                        <img :src="album.coverUrl || '/img//logo.jpg'" :alt="album.title"
                            class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>

                    <div class="p-4 space-y-1">
                        <div class="font-semibold uppercase tracking-wide">
                            {{ album.title }}
                        </div>
                        <div class="text-sm text-gray-500">
                            {{ album.category }}
                        </div>
                        <div class="text-xs text-gray-400">
                            {{ album.clientName }}
                        </div>
                    </div>
                </router-link>
            </div>

            <div class="bg-gray-200 w-full h-0.5 mb-5"></div>

            <h2 class="text-2xl font-semibold text-gray-500 mb-5">Public Album</h2>
            <div class="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
                <router-link v-for="album in filteredPublicAlbums" :key="album._id" :to="`/gallery/public/${album._id}`"
                    class="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition">
                    <div class="overflow-hidden">
                        <img :src="album.coverUrl || '/img//logo.jpg'" :alt="album.title"
                            class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>

                    <div class="p-4 space-y-1">
                        <div class="font-semibold uppercase tracking-wide">
                            {{ album.title }}
                        </div>
                        <div class="text-sm text-gray-500">
                            {{ album.category }}
                        </div>
                        <div class="text-xs text-gray-400">
                            {{ album.clientName }}
                        </div>
                    </div>
                </router-link>
            </div>
        </section>

        <!-- PRIVATE ALBUM ACCESS -->
        <section class="max-w-xl border border-gray-300 rounded-lg p-8 space-y-5">
            <h2 class="text-xl font-semibold">Private Album Access</h2>
            <p class="text-sm text-gray-600">
                Enter the access code given after your session.
            </p>

            <input v-model="accessCode" type="text" placeholder="Enter access code"
                class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-1 focus:ring-black outline-none" />

            <button @click="handlePrivateAccess"
                class="w-full border border-black rounded-md py-2 font-semibold hover:bg-gray-100 transition">
                View My Album
            </button>
        </section>
    </div>
</template>


<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Gallery, galleryAlbums, privateGalleryAlbum } from '@/API.Script/Gallery.script'
import PrivateAlbum from './PrivateAlbum.vue'
import axios from 'axios'

const router = useRouter()

/* TABS GENERATED FROM AlbumType */
const categoryTabs = ['Wedding', 'Event', 'Portrait', 'Custom'] as const
const tabs = ['All', ...categoryTabs]
const activeTab = ref<(typeof tabs)[number]>('All')

const filteredPublicAlbums = computed(() => {
    if (activeTab.value === 'All') return galleryAlbums.value
    return galleryAlbums.value.filter(a => a.category === activeTab.value)
})

const filteredPrivateAlbums = computed(() => {
    if (activeTab.value === 'All') return privateGalleryAlbum.value
    return privateGalleryAlbum.value.filter(a => a.category === activeTab.value)
})

/* PRIVATE ACCESS */
const accessCode = ref('')

function handlePrivateAccess() {
    if (!accessCode.value) return
    Gallery.getPrivateAlbum(accessCode.value)
}

onMounted(async () => {
    try {
        const token = localStorage.getItem("token");
        if (!token) privateGalleryAlbum.value = []

        const { status } = await axios.get("/jwtCheck",
            {
                headers: {
                    Authorization: token
                }
            })

        if (status !== 200) privateGalleryAlbum.value = []

        Gallery.get()
    } catch (error) {

    }

})
</script>
