<!-- src/pages/admin/AlbumPhotos.vue -->
<template>
    <AdminLayout>
        <div class="space-y-5">

            <!-- HEADER -->
            <div class="flex items-center gap-3">
                <button class="border border-black px-3 py-1 rounded" @click="$router.back()">
                    Back
                </button>

                <h1 class="text-lg font-semibold truncate">
                    {{ album.title }}
                </h1>

                <!-- RIGHT ACTIONS -->
                <div class="ml-auto flex items-center gap-2">
                    <!-- Upload (small, right side) -->
                    <label class="border border-black px-3 py-1 rounded text-sm cursor-pointer hover:bg-gray-100">
                        Upload
                        <input type="file" multiple class="hidden" @change="uploadPhotos" />
                    </label>

                    <!-- Selection / Bulk Delete -->
                    <button class="border border-black px-3 py-1 rounded text-sm"
                        @click="selectionMode = !selectionMode">
                        {{ selectionMode ? 'Cancel' : 'Select' }}
                    </button>

                    <button v-if="selectionMode && selected.size"
                        class="border border-red-600 text-red-600 px-3 py-1 rounded text-sm" @click="bulkDelete">
                        Delete ({{ selected.size }})
                    </button>
                </div>
            </div>

            <!-- PHOTO GRID -->
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                <div v-for="photo in photos" :key="photo._id"
                    class="relative group border border-gray-200 rounded overflow-hidden cursor-pointer"
                    @click="openPreview(photo)">
                    <img :src="photo.imageUrl" loading="lazy" @load="onImageLoad"
                        class="w-full h-32 object-cover opacity-0 transition-opacity duration-500" />

                    <!-- Selection Checkbox -->
                    <input v-if="selectionMode" type="checkbox" class="absolute top-1 left-1 z-10"
                        :checked="selected.has(photo._id)" @click.stop @change="toggleSelect(photo._id)" />

                    <!-- Hover Overlay -->
                    <div v-if="!selectionMode"
                        class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />
                </div>
            </div>

            <!-- IMAGE PREVIEW MODAL -->
            <div v-if="previewPhoto" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
                @click.self="closePreview">
                <div class="relative max-w-6xl w-full px-4">
                    <!-- Image -->
                    <img :src="previewPhoto.imageUrl" class="mx-auto max-h-[85vh] object-contain rounded"
                        draggable="false" />

                    <!-- ACTION BAR -->
                    <div
                        class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur text-white text-sm px-4 py-2 rounded-full">
                        <button class="hover:opacity-80 transition" @click="setAsCover(previewPhoto)">
                            Cover
                        </button>

                        <span class="opacity-40">•</span>

                        <a :href="previewPhoto.imageUrl" download class="hover:opacity-80 transition">
                            Download
                        </a>

                        <span class="opacity-40">•</span>

                        <button class="text-red-300 hover:text-red-400 transition"
                            @click="deleteFromPreview(previewPhoto)">
                            Delete
                        </button>
                    </div>


                    <!-- CLOSE -->
                    <button class="absolute -top-10 right-4 md:top-4 md:right-4 text-white text-2xl"
                        @click="closePreview">
                        ✕
                    </button>
                </div>
            </div>


            <!-- EMPTY STATE -->
            <div v-if="!photos.length" class="text-sm text-gray-500 text-center py-8">
                No photos yet
            </div>
        </div>
    </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { uploadPhotoAPI, bulkDeletePhotosAPI, Photo } from '../../API.Script/admin/AlbumPhotos.script'
import { photos } from '../../API.Script/admin/AlbumPhotos.script'
import { Album } from '@/API.Script/admin/Albums.script'
import type { PhotoType } from '../../API.Script/admin/AlbumPhotos.script'


// Album data
const route = useRoute()
const albumId = route.params.id as string

onMounted(async () => {
    Album.open(albumId)
})

const album = ref({
    id: route.params.id as string,
    title: route.query.title || 'Album'
})

// Selection
const selectionMode = ref(false)
const selected = ref<Set<string>>(new Set())

const previewPhoto = ref<PhotoType | null>(null)

function openPreview(photo: PhotoType) {
    if (selectionMode.value) return
    previewPhoto.value = photo
}

function closePreview() {
    previewPhoto.value = null
}

async function deleteFromPreview(photo: PhotoType) {
    await deletePhoto(photo._id)
    closePreview()
}

function setAsCover(photo: PhotoType) {
    Photo.cover(photo._id, photo.albumId)
    closePreview()
}

function toggleSelect(id: string) {
    selected.value.has(id)
        ? selected.value.delete(id)
        : selected.value.add(id)
}

// Upload photos
async function uploadPhotos(e: Event) {
    const input = e.target as HTMLInputElement
    if (!input.files || !input.files.length) return

    for (const file of Array.from(input.files)) {
        try {
            const photo = await uploadPhotoAPI(album.value.id, { file })
            if (!photo) return

            photos.value.unshift(photo)
        } catch (err) {
            console.error('Failed to upload photo', err)
        }
    }

    input.value = ''
}

// Delete single photo
async function deletePhoto(id: string) {
    try {
        const deletedPhoto = await Photo.deletePhoto(id)
        if (!deletedPhoto) return

        photos.value = photos.value.filter(p => p._id !== id)
    } catch (err) {
        console.error('Failed to delete photo', err)
    }
}

// Bulk delete
async function bulkDelete() {
    if (!selected.value.size) return
    const ids = Array.from(selected.value)

    try {
        await bulkDeletePhotosAPI(ids)
        photos.value = photos.value.filter(p => !selected.value.has(p._id))
        selected.value.clear()
        selectionMode.value = false
    } catch (err) {
        console.error('Failed to bulk delete photos', err)
    }
}

// Lazy load fade-in
function onImageLoad(e: Event) {
    const img = e.target as HTMLImageElement
    img.classList.remove('opacity-0')
    img.classList.add('opacity-100')
}
</script>
