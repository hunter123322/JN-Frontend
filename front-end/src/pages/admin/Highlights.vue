<!-- src/pages/admin/Highlights.vue -->
<template>
    <AdminLayout>
        <div class="space-y-6">
            <!-- HEADER -->
            <div class="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                <h1 class="text-xl md:text-2xl font-semibold">Highlights</h1>
            </div>

            <!-- FOLDER GRID -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- MASTER HIGHLIGHT FOLDER -->
                <div class="group cursor-pointer" @click="goToCollection('master')">
                    <div class="relative bg-gray-50 border border-gray-300 rounded-lg p-5
                   hover:bg-gray-100 transition">
                        <!-- Folder tab -->
                        <div class="absolute -top-3 left-4 w-24 h-4 bg-gray-200
                     border border-gray-300 rounded-t-md" />

                        <!-- Folder body -->
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-12 bg-gray-200 border border-gray-300 rounded" />
                            <div>
                                <div class="font-semibold">Master Highlights</div>
                                <div class="text-sm text-gray-500">
                                    {{ masterCount }} photos
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- NORMAL HIGHLIGHT FOLDER -->
                <div class="group cursor-pointer" @click="goToCollection('normal')">
                    <div class="relative bg-gray-50 border border-gray-300 rounded-lg p-5
                   hover:bg-gray-100 transition">
                        <!-- Folder tab -->
                        <div class="absolute -top-3 left-4 w-24 h-4 bg-gray-200
                     border border-gray-300 rounded-t-md" />

                        <!-- Folder body -->
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-12 bg-gray-200 border border-gray-300 rounded" />
                            <div>
                                <div class="font-semibold">Picture Collection</div>
                                <div class="text-sm text-gray-500">
                                    {{ normalCount }} photos
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'

interface HighlightPhoto {
    _id?: string
    albumId: string
    imageUrl: string
    isFeatured: boolean
    order: number
}

const router = useRouter()

const highlights: HighlightPhoto[] = [
    { albumId: 'highlight', imageUrl: '', isFeatured: true, order: 1 },
    { albumId: 'highlight', imageUrl: '', isFeatured: false, order: 1 },
]

const masterCount = computed(
    () => highlights.filter(h => h.isFeatured).length
)

const normalCount = computed(
    () => highlights.filter(h => !h.isFeatured).length
)

function goToCollection(type: 'master' | 'normal') {
    router.push({
        path: '/admin/highlights/collection',
        query: { type },
    })
}
</script>
