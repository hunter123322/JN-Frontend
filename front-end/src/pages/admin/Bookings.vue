<template>
    <AdminLayout>
        <div class="h-[calc(100vh-80px)] flex border rounded-lg overflow-hidden">

            <!-- ================= LEFT: BOOKING LIST ================= -->
            <div class="w-full md:w-1/3 border-r overflow-y-auto" :class="showDetails ? 'hidden md:block' : 'block'">
                <div v-for="booking in bookings" :key="booking._id" @click="selectBooking(booking)"
                    class="px-4 py-3 cursor-pointer border-b hover:bg-gray-50 flex gap-3"
                    :class="selected?._id === booking._id ? 'bg-gray-100' : ''">
                    <!-- UNREAD DOT -->
                    <div class="pt-1">
                        <span v-if="!booking.isRead" class="w-2 h-2 bg-blue-600 rounded-full block" />
                    </div>

                    <div class="flex-1">
                        <div class="flex justify-between items-start">
                            <p class="text-sm" :class="!booking.isRead ? 'font-semibold' : 'font-medium'">
                                {{ booking.name }}
                            </p>

                            <span class="text-xs font-semibold" :class="statusColor(booking.status)">
                                {{ booking.status }}
                            </span>
                        </div>

                        <p class="text-xs text-gray-600 truncate" :class="!booking.isRead ? 'font-medium' : ''">
                            {{ booking.message || 'No message' }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- ================= RIGHT: DETAILS ================= -->
            <div class="flex-1 p-4 md:p-6 overflow-y-auto" :class="!showDetails ? 'hidden md:block' : 'block'">
                <div v-if="selected">
                    <!-- MOBILE BACK -->
                    <button class="md:hidden mb-4 text-sm text-blue-600" @click="backToList">
                        ← Back to bookings
                    </button>

                    <!-- HEADER -->
                    <div class="space-y-4 mb-4">
                        <!-- Name + Email -->
                        <div class="space-y-1">
                            <h2 class="text-lg font-medium text-gray-900 leading-tight">
                                {{ selected.name }}
                            </h2>

                            <button type="button" @click="confirmEmail(selected.email)"
                                class=" text-sm text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline transition">
                                {{ selected.email }}
                            </button>
                        </div>

                        <!-- Actions -->
                        <div class="flex gap-2 sm:justify-end">
                            <button
                                class="flex-1 sm:flex-none px-4 py-2 text-sm font-medium border rounded-md disabled:opacity-40"
                                @click="updateStatus(selected._id, 'APPROVED')"
                                :disabled="selected.status !== 'PENDING'">
                                Approve
                            </button>

                            <button
                                class="flex-1 sm:flex-none px-4 py-2 text-sm font-medium border rounded-md disabled:opacity-40"
                                @click="updateStatus(selected._id, 'REJECTED')"
                                :disabled="selected.status !== 'PENDING'">
                                Reject
                            </button>
                        </div>
                    </div>


                    <!-- DETAILS GRID -->
                    <div class="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p class="font-medium">Service</p>
                            <p>{{ selected.serviceType }}</p>
                        </div>

                        <div>
                            <p class="font-medium">Event Date</p>
                            <p>{{ selected.eventDate ? formatDate(selected.eventDate) : '—' }}</p>
                        </div>

                        <div>
                            <p class="font-medium">Phone</p>
                            <p>{{ selected.phone }}</p>
                        </div>

                        <div>
                            <p class="font-medium">Created</p>
                            <p>{{ formatDate(selected.createdAt) }}</p>
                        </div>

                        <div class="md:col-span-2">
                            <p class="font-medium">Message</p>
                            <p class="mt-1 whitespace-pre-line">
                                {{ selected.message || '—' }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- EMPTY STATE -->
                <div v-else class="h-full flex items-center justify-center text-gray-400">
                    Select a booking to view details
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import type { BookingType, BookingStatus } from '@/API.Script/admin/Bookings.script'
import { Booking, bookings } from '@/API.Script/admin/Bookings.script'
import { useRouter } from 'vue-router'

const router = useRouter()
const selected = ref<BookingType | null>(null)
const showDetails = ref(false)

onMounted(() => {
    Booking.get()
})

async function selectBooking(booking: BookingType) {
    try {
        if (!booking.isRead) {
            const updated = await Booking.put("READ", booking._id)
            if (!updated) return
        }
        selected.value = booking
        booking.isRead = true
        showDetails.value = true
    } catch (error) {

    }
}

function backToList() {
    showDetails.value = false
}

async function updateStatus(id: string, status: BookingStatus) {
    try {
        const updated = await Booking.put(status, id)
        if (!updated) return

        const booking = bookings.value.find(b => b._id === id)
        if (!booking) return
        booking.status = status
    } catch (error) {

    }
}

function formatDate(date: Date) {
    return new Intl.DateTimeFormat('en-PH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date))
}

function statusColor(status: BookingStatus) {
    return {
        PENDING: 'text-yellow-600',
        APPROVED: 'text-green-600',
        REJECTED: 'text-red-600'
    }[status]
}

const confirmEmail = (email: string) => {
    const ok = window.confirm(`Open Gmail to send an email to ${email}?`);
    if (!ok) return;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
    window.open(gmailUrl, "_blank");
};
</script>
