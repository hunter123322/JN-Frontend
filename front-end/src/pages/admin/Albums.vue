<!-- src/pages/admin/Albums.vue -->
<template>
    <AdminLayout>
        <div class="space-y-6">
            <!-- HEADER -->
            <div class="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                <h1 class="text-xl md:text-2xl font-semibold">Albums</h1>
                <button class="border border-black px-4 py-2 rounded hover:bg-gray-100 transition"
                    @click="openModal('create')">
                    New Album
                </button>
            </div>

            <!-- ALBUM CARDS GRID -->
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <div v-for="album in albums" :key="album._id"
                    class="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition cursor-pointer"
                    @click="openAlbum(album)">

                    <!-- Cover Image -->
                    <div class="relative aspect-4/3 bg-gray-100">
                        <img v-if="album.coverUrl" :src="album.coverUrl" :alt="album.title"
                            class="w-full h-full object-cover" loading="lazy" draggable="false" />
                        <div v-else class="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                            <img src="/img/logo.jpg" alt="Album cover" class="w-full h-full object-cover" loading="lazy"
                                draggable="false" />
                        </div>

                        <!-- Gold Badge -->
                        <div v-if="album.isGold"
                            class="absolute top-2 right-2 bg-[#FFD700] text-white text-xs px-2 py-1 rounded">
                            GOLD
                        </div>
                    </div>

                    <!-- Content -->
                    <div class="p-4 space-y-1">
                        <div class="font-semibold truncate">
                            {{ album.title }}
                        </div>

                        <div class="text-xs text-gray-600">
                            {{ album.category }}
                        </div>

                        <div class="text-xs font-mono text-gray-700">
                            {{ album.accessCode }}
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="flex gap-2 p-3 border-t border-gray-200 bg-gray-50" @click.stop>
                        <button class="flex-1 border border-black py-1 rounded text-sm hover:bg-gray-100 transition"
                            @click="openModal('edit', album)">
                            Edit
                        </button>
                        <button
                            class="flex-1 border border-red-600 text-red-600 py-1 rounded text-sm hover:bg-red-50 hover:border-red-800 transition"
                            @click="openDeleteModal(album)">
                            Delete
                        </button>

                        <!-- DELETE CONFIRMATION MODAL -->
                        <div v-if="deleteModalOpen"
                            class="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
                            <div class="bg-white rounded-lg p-5 md:p-6 w-full max-w-md space-y-4">
                                <h2 class="text-lg font-semibold text-red-600">Confirm Deletion</h2>
                                <p>To delete the album <span class="font-bold">"{{ albumToDelete?.title }}"</span>,
                                    please type the album title below to confirm.</p>
                                <input v-model="deleteConfirmTitle" type="text"
                                    placeholder="Enter album title to confirm"
                                    class="w-full border border-gray-300 rounded-md px-3 py-2" />
                                <div class="flex justify-end gap-2 pt-4 border-t border-gray-200">
                                    <button class="border border-black px-4 py-2 rounded hover:bg-gray-100 transition"
                                        @click="closeDeleteModal">Cancel</button>
                                    <button
                                        class="border border-red-600 text-red-600 px-4 py-2 rounded hover:bg-red-50 hover:border-red-800 transition disabled:opacity-50"
                                        :disabled="deleteConfirmTitle !== albumToDelete?.title"
                                        @click="confirmDeleteAlbum">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <!-- MODAL -->
        <div v-if="modalOpen" class="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
            <div class="bg-white rounded-lg p-5 md:p-6 w-full max-w-lg space-y-4">
                <h2 class="text-lg font-semibold">
                    {{ modalType === 'create' ? 'Create Album' : 'Edit Album' }}
                </h2>

                <div class="space-y-3">
                    <!-- Title -->
                    <div>
                        <label class="block text-sm font-medium">Title</label>
                        <input v-model="form.title" type="text"
                            class="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>

                    <!-- Client Name -->
                    <div>
                        <label class="block text-sm font-medium">Client Name</label>
                        <input v-model="form.clientName" type="text"
                            class="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>

                    <!-- Category -->
                    <div>
                        <label class="block text-sm font-medium">Category</label>
                        <select v-model="form.category" class="w-full border border-gray-300 rounded-md px-3 py-2">
                            <option value="Wedding">Wedding</option>
                            <option value="Event">Event</option>
                            <option value="Portrait">Portrait</option>
                            <option value="SchoolID">School ID</option>
                            <option value="Custom">Custom</option>
                        </select>
                    </div>

                    <!-- Access Code -->
                    <div>
                        <label class="block text-sm font-medium">Access Code</label>
                        <div class="flex gap-2">
                            <input v-model="form.accessCode" type="text" readonly
                                class="flex-1 border border-gray-300 rounded-md px-3 py-2 font-mono" />
                            <button class="border border-black px-3 rounded hover:bg-gray-100 transition"
                                @click="generateAccessCode">
                                Generate
                            </button>
                        </div>
                    </div>

                    <!-- Gold Album -->
                    <div class="flex items-center gap-2">
                        <input id="isGold" v-model="form.isGold" type="checkbox" class="h-4 w-4" />
                        <label for="isGold" class="text-sm font-medium">
                            Gold
                        </label>
                    </div>
                </div>

                <div class="flex justify-end gap-2 pt-4 border-t border-gray-200">
                    <button class="border border-black px-4 py-2 rounded hover:bg-gray-100 transition"
                        @click="closeModal">
                        Cancel
                    </button>
                    <button class="border border-black px-4 py-2 rounded hover:bg-gray-100 transition"
                        @click="saveAlbum">
                        {{ modalType === 'create' ? 'Create' : 'Update' }}
                    </button>
                </div>
            </div>
        </div>

    </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Album, type AlbumType } from '@/API.Script/admin/Albums.script'
import { albums } from '@/API.Script/admin/Albums.script'

const router = useRouter()

const deleteModalOpen = ref(false)
const albumToDelete = ref<AlbumType | null>(null)
const deleteConfirmTitle = ref('')

const modalOpen = ref(false)
const modalType = ref<'create' | 'edit'>('create')

const form = reactive<AlbumType>({
    _id: '',
    title: '',
    clientName: '',
    category: 'Wedding',
    coverUrl: '',
    accessCode: '',
    isGold: false,
    createdAt: '',
    updatedAt: ''
})

function openModal(type: 'create' | 'edit', album?: AlbumType) {
    modalType.value = type

    if (type === 'edit' && album) {
        Object.assign(form, album)
    } else {
        Object.assign(form, {
            _id: '',
            title: '',
            clientName: '',
            category: 'Wedding',
            coverUrl: '',
            accessCode: '',
            isGold: false,
            createdAt: '',
            updatedAt: ''
        })
    }

    modalOpen.value = true
}


function closeModal() {
    modalOpen.value = false
}

function generateAccessCode() {
    const prefix = ['Wedding', 'Event'].includes(form.category) ? 'G-' : 'S-'
    form.accessCode = `${prefix}${Math.floor(10000000 + Math.random() * 90000000)}`
}

function saveAlbum() {
    if (modalType.value === 'create') {
        const { _id, ...albumData } = form
        Album.create(albumData as AlbumType)
    } else {
        Album.edit(form)
    }
    closeModal()
}


function openDeleteModal(album: AlbumType) {
    albumToDelete.value = album
    deleteConfirmTitle.value = ''
    deleteModalOpen.value = true
}

function closeDeleteModal() {
    deleteModalOpen.value = false
    albumToDelete.value = null
    deleteConfirmTitle.value = ''
}

async function confirmDeleteAlbum() {
    if (albumToDelete.value && deleteConfirmTitle.value === albumToDelete.value.title) {
        const albumDeleted = await Album.delete(albumToDelete.value._id)
        if (!albumDeleted) return
        albums.value = albums.value.filter(a => a._id !== albumToDelete.value!._id)
        closeDeleteModal()
    }
}

function openAlbum(album: AlbumType) {

    Album.open(album._id.toString())

    router.push({
        name: 'admin-album-photos',
        params: { id: album._id },
        query: { title: album.title }
    })
}

onMounted(async () => {
    await Album.init()
})
</script>
