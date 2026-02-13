<!-- src/pages/admin/Dashboard.vue -->
<template>
    <AdminLayout>
        <div class="space-y-10">

            <!-- KPI CARDS -->
            <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="border border-gray-200 rounded-lg p-5 text-center">
                    <div class="text-3xl font-semibold">
                        {{ totalAlbums }}
                    </div>
                    <div class="text-sm text-gray-600">
                        Albums
                    </div>
                </div>

                <div class="border border-gray-200 rounded-lg p-5 text-center">
                    <div class="text-3xl font-semibold">
                        {{ totalPhotos }}
                    </div>
                    <div class="text-sm text-gray-600">
                        Photos
                    </div>
                </div>

                <div class="border border-gray-200 rounded-lg p-5 text-center">
                    <div class="text-3xl font-semibold">
                        {{ pendingBookings }}
                    </div>
                    <div class="text-sm text-gray-600">
                        Pending Bookings
                    </div>
                </div>

                <div class="border border-gray-200 rounded-lg p-5 text-center">
                    <div class="text-3xl font-semibold">
                        {{ storageUsed }} GB
                    </div>
                    <div class="text-sm text-gray-600">
                        Storage Used
                    </div>
                </div>
            </section>

            <!-- ANALYTICS -->
            <section class="grid grid-cols-1 md:grid-cols-2 gap-6">

                <!-- Upload Trends -->
                <div class="border border-gray-200 rounded-lg p-5 space-y-3">
                    <h2 class="text-lg font-semibold">
                        Upload Activity
                    </h2>

                    <div class="space-y-2 text-sm text-gray-700">
                        <div class="flex justify-between">
                            <span>Today</span>
                            <span class="font-medium">{{ uploadsToday }}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>This Week</span>
                            <span class="font-medium">{{ uploadsThisWeek }}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>This Month</span>
                            <span class="font-medium">{{ uploadsThisMonth }}</span>
                        </div>
                    </div>
                </div>

                <!-- Album Breakdown -->
                <div class="border border-gray-200 rounded-lg p-5 space-y-3">
                    <h2 class="text-lg font-semibold">
                        Albums by Category
                    </h2>

                    <div class="space-y-2 text-sm">
                        <div v-for="cat in albumCategories" :key="cat.name" class="flex items-center justify-between">
                            <span class="text-gray-700">{{ cat.name }}</span>
                            <span class="font-medium">{{ cat.count }}</span>
                        </div>
                    </div>
                </div>

            </section>

        </div>
    </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { ref } from 'vue'

/* MOCK ANALYTICS DATA */
const totalAlbums = ref(12)
const totalPhotos = ref(428)
const pendingBookings = ref(3)
const storageUsed = ref(6.4)

const uploadsToday = ref(8)
const uploadsThisWeek = ref(54)
const uploadsThisMonth = ref(210)

const albumCategories = ref([
    { name: 'Wedding', count: 5 },
    { name: 'Event', count: 4 },
    { name: 'Portrait', count: 2 },
    { name: 'School ID', count: 1 },
])
</script>
