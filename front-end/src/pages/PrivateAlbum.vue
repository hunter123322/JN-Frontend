<template>
    <div class="min-h-screen bg-white text-black">
        <!-- Header -->
        <header class="px-4 py-4 border-b border-gray-200">
            <h1 class="text-lg font-semibold">Public Album</h1>
        </header>

        <!-- Gallery -->
        <main class="px-4 py-6 max-w-7xl mx-auto">
            <div class="grid grid-cols-2 gap-3 auto-rows-[150px]
               sm:grid-cols-3 sm:auto-rows-[180px]
               md:grid-cols-4">
                <div v-for="photo in privatePhotos" :key="photo._id" @click="openViewer(photo)"
                    class="relative group overflow-hidden rounded-lg cursor-pointer"
                    :class="photo.isFeatured ? 'col-span-2 row-span-2' : ''">
                    <img :src="photo.imageUrl" alt="Album photo" loading="lazy" draggable="false" class="w-full h-full object-cover select-none
                   transition-transform duration-300
                   group-hover:scale-110" />

                    <!-- Featured Badge -->
                    <span v-if="photo.isFeatured" class="absolute top-2 left-2 text-xs px-2 py-0.5
                   bg-black text-white rounded">
                        Featured
                    </span>
                </div>
            </div>
        </main>

        <!-- Viewer -->
        <transition name="photo-viewer">
            <div v-if="isOpen" class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                @click.self="closeViewer">
                <!-- Close -->
                <button class="absolute top-4 right-4 text-white text-xl" @click="closeViewer">
                    ✕
                </button>

                <!-- Download -->
                <button class="absolute top-4 right-14 text-white text-sm
                 border border-white/40 px-3 py-1 rounded
                 hover:bg-white hover:text-black transition" @click.stop="downloadPhoto">
                    Download
                </button>

                <!-- Image -->
                <img :src="activePhoto?.imageUrl" alt="Viewing photo" draggable="false" class="max-w-full max-h-full select-none
                 transition-transform duration-300" :class="{ 'scale-150': isZoomed }" @dblclick.stop="toggleZoom" />
            </div>
        </transition>
    </div>
</template>


<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { PhotoType } from '@/API.Script/admin/AlbumPhotos.script'
import { privatePhotos, PublicPhoto, publicPhotos } from '@/API.Script/PublicAlbum.script'

const route = useRoute()
const albumId = route.params.id as string


const isOpen = ref(false)
const isZoomed = ref(false)
const activePhoto = ref<PhotoType | null>(null)

/* VIEWER CONTROLS */
function openViewer(photo: PhotoType) {
    activePhoto.value = photo
    isOpen.value = true
    isZoomed.value = false
}

function closeViewer() {
    isOpen.value = false
    isZoomed.value = false
    activePhoto.value = null
}

function toggleZoom() {
    isZoomed.value = !isZoomed.value
}

function downloadPhoto() {
    if (!activePhoto.value) return

    const link = document.createElement('a')
    link.href = activePhoto.value.imageUrl
    link.download =
        activePhoto.value.imageUrl.split('/').pop() || 'photo.jpg'
    link.click()
}

/* FETCH PHOTOS BY ALBUM */
onMounted(async () => {
    await PublicPhoto.privateGet(albumId)
})
</script>



<<style scoped>
.photo-viewer-enter-active,
.photo-viewer-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.photo-viewer-enter-from,
.photo-viewer-leave-to {
    opacity: 0;
    transform: scale(0.96);
    }

    
</style>