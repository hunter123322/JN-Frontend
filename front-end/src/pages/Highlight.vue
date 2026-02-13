<template>
    <div class="min-h-screen bg-white text-black">
        <!-- Header -->
        <header class="px-4 py-4 border-b border-gray-200">
            <h1 class="text-lg font-semibold">Highlights</h1>
        </header>

        <!-- Gallery -->
        <main class="px-4 py-6 max-w-7xl mx-auto">
            <div class="grid grid-cols-2 gap-3 auto-rows-[140px] sm:grid-cols-3 sm:auto-rows-[180px] lg:grid-cols-4">
                <div v-for="(photo, index) in photos" :key="photo._id" :class="getCollageClass(index)"
                    @click="openViewer(index)" class="group relative overflow-hidden rounded-lg cursor-pointer">
                    <!-- Image -->
                    <img :src="photo.imageUrl" :alt="photo.caption || 'Photo Album'" loading="lazy" draggable="false"
                        class="
    w-full h-full object-cover select-none
    transition-transform duration-300 ease-out
    md:group-hover:scale-110
  " />


                    <!-- Caption overlay -->
                    <div v-if="photo.caption"
                        class="absolute bottom-0 left-0 w-full bg-black/40 text-white text-sm px-2 py-1 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {{ photo.caption }}
                    </div>
                </div>
            </div>
        </main>

        <!-- Fullscreen Viewer -->
        <transition name="photo-viewer">
            <div v-if="isOpen" class="fixed inset-0 z-50 bg-black flex items-center justify-center"
                @click.self="closeViewer">
                <!-- Close -->
                <button class="absolute top-4 right-4 text-white text-xl z-50" @click="closeViewer">
                    ✕
                </button>

                <!-- Image -->
                <img :src="currentPhoto.imageUrl" alt="View Album Image"
                    class="max-w-full max-h-full transition-transform duration-300 ease-out select-none"
                    :class="{ 'scale-150': isZoomed }" @dblclick.stop="toggleZoom" draggable="false" />
            </div>
        </transition>

    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import type { ComputedRef } from 'vue'

interface Photo {
    _id: string;
    albumId: string;
    imageUrl: string;
    isFeatured: boolean;
    order: number;
    caption?: string;
    createdAt: Date;
}

const route = useRoute()
const albumId = route.params.id as string

/* MOCK DATA — replace with API */
const photos: Photo[] = [
    {
        _id: '1',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/1.jpg',
        isFeatured: true,
        order: 1,
        caption: "VNHS Faculty",
        createdAt: new Date(),
    },
    {
        _id: '2',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/2.jpg',
        isFeatured: false,
        order: 2,
        caption: "Santa Rosa De Lima",
        createdAt: new Date(),
    },
    {
        _id: '3',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/3.jpg',
        isFeatured: false,
        order: 3,
        caption: "Maxine Bibon Photoshoot",
        createdAt: new Date(),
    },
    {
        _id: '4',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/4.jpg',
        isFeatured: false,
        order: 4,
        caption: "Maxine Bibon Photoshoot",
        createdAt: new Date(),
    },
    {
        _id: '5',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/5.jpg',
        isFeatured: false,
        order: 5,
        caption: "Maxine Bibon Photoshoot",
        createdAt: new Date(),
    },
    {
        _id: '6',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/6.jpg',
        isFeatured: false,
        order: 6,
        caption: "Maxine Bibon Photoshoot",
        createdAt: new Date(),
    },
    {
        _id: '7',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/7.jpg',
        isFeatured: false,
        order: 7,
        createdAt: new Date(),
    },
    {
        _id: '8',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/8.jpg',
        isFeatured: false,
        order: 8,
        createdAt: new Date(),
    },
    {
        _id: '9',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/9.jpg',
        isFeatured: false,
        order: 9,
        createdAt: new Date(),
    },
    {
        _id: '10',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/10.jpg',
        isFeatured: false,
        order: 10,
        createdAt: new Date(),
    },
    {
        _id: '11',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/11.jpg',
        isFeatured: false,
        order: 11,
        createdAt: new Date(),
    },
    {
        _id: '12',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/12.jpg',
        isFeatured: false,
        order: 12,
        createdAt: new Date(),
    },
    {
        _id: '13',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/13.jpg',
        isFeatured: false,
        order: 13,
        createdAt: new Date(),
    },
    {
        _id: '14',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/14.jpg',
        isFeatured: false,
        order: 14,
        createdAt: new Date(),
    },
    {
        _id: '15',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/15.jpg',
        isFeatured: false,
        order: 15,
        createdAt: new Date(),
    },
    {
        _id: '16',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/16.jpg',
        isFeatured: false,
        order: 16,
        createdAt: new Date(),
    },
    {
        _id: '17',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/17.jpg',
        isFeatured: false,
        order: 17,
        createdAt: new Date(),
    },
    {
        _id: '18',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/18.jpg',
        isFeatured: false,
        order: 18,
        createdAt: new Date(),
    },
    {
        _id: '19',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/19.jpg',
        isFeatured: false,
        order: 19,
        createdAt: new Date(),
    },
    {
        _id: '20',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/20.jpg',
        isFeatured: false,
        order: 20,
        createdAt: new Date(),
    },
    {
        _id: '21',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/21.jpg',
        isFeatured: false,
        order: 21,
        createdAt: new Date(),
    },
    {
        _id: '22',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/22.jpg',
        isFeatured: false,
        order: 22,
        createdAt: new Date(),
    },
    {
        _id: '23',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/23.jpg',
        isFeatured: false,
        order: 23,
        createdAt: new Date(),
    },
    {
        _id: '24',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/24.jpg',
        isFeatured: false,
        order: 24,
        createdAt: new Date(),
    },
    {
        _id: '25',
        albumId: 'CHRISTIAN_AND_CLAIRE',
        imageUrl: '/img/highlights/25.jpg',
        isFeatured: false,
        order: 25,
        createdAt: new Date(),
    },
]



defineProps<{
    photos: Photo[]
}>()

const isOpen = ref(false)
const activeIndex = ref(0)
const isZoomed = ref(false)

const openViewer = (index: number) => {
    activeIndex.value = index
    isOpen.value = true
    isZoomed.value = false
}

const closeViewer = () => {
    isOpen.value = false
    isZoomed.value = false
}

const toggleZoom = () => {
    isZoomed.value = !isZoomed.value
}

const currentPhoto = computed(() => photos[activeIndex.value]) as ComputedRef<Photo>

const getCollageClass = (index: number) => {
    // Big hero photo every 8th image
    if (index % 8 === 0) return 'row-span-3 col-span-2'
    // Tall photo every 5th image
    if (index % 5 === 0) return 'row-span-2 col-span-2'
    // Wide photo every 3rd image
    if (index % 3 === 0) return 'row-span-1 col-span-1'
    // Regular photo
    return 'row-span-1 col-span-1'
}

</script>

<style scoped>
.photo-viewer-enter-active,
.photo-viewer-leave-active {
    transition: opacity 0.35s ease, transform 0.35s ease;
}

.photo-viewer-enter-from,
.photo-viewer-leave-to {
    opacity: 0;
    transform: scale(0.97);
}
</style>
