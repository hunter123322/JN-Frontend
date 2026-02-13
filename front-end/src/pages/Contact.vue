<!-- src/pages/Contact.vue -->
<template>
    <div class="bg-white text-black">
        <!-- PAGE HEADER -->
        <section class="max-w-5xl mx-auto px-6 py-20 space-y-4">
            <h1 class="text-3xl font-semibold">Contact & Booking</h1>
            <p class="text-gray-600 max-w-2xl">
                Use the form below to inquire about availability, pricing, or custom packages.
            </p>
        </section>

        <!-- FORM -->
        <section class="max-w-3xl mx-auto px-6">
            <form class="space-y-6" @submit.prevent="handleSubmit" novalidate>
                <!-- Name -->
                <div class="space-y-1">
                    <label for="name" class="block text-sm font-medium">
                        Full Name
                    </label>
                    <input id="name" v-model="form.name" type="text" required
                        class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black" />
                </div>

                <!-- Email -->
                <div class="space-y-1">
                    <label for="email" class="block text-sm font-medium">
                        Email Address
                    </label>
                    <input id="email" v-model="form.email" type="email" required
                        class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black" />
                </div>

                <!-- Phone -->
                <div class="space-y-1">
                    <label for="phone" class="block text-sm font-medium">
                        Phone Number
                    </label>
                    <input id="phone" v-model="form.phone" type="tel"
                        class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black" />
                </div>

                <!-- Service Type -->
                <div class="space-y-1">
                    <label for="service" class="block text-sm font-medium">
                        Service Type
                    </label>
                    <select id="service" v-model="form.serviceType" required
                        class="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-black">
                        <option disabled value="">Select a service</option>
                        <option>Wedding Photography</option>
                        <option>Event Coverage</option>
                        <option>Portrait Session</option>
                        <option>School ID / Institutional</option>
                        <option>Custom Photography</option>
                    </select>
                </div>

                <!-- Event Date -->
                <div class="space-y-1">
                    <label for="date" class="block text-sm font-medium">
                        Event Date
                    </label>
                    <input id="date" v-model="form.date" type="date"
                        class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black" />
                </div>

                <!-- Message -->
                <div class="space-y-1">
                    <label for="message" class="block text-sm font-medium">
                        Message
                    </label>
                    <textarea id="message" v-model="form.message" rows="5"
                        class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"></textarea>
                </div>

                <!-- Submit -->
                <button type="submit"
                    class="border border-black px-8 py-3 font-semibold rounded-md hover:bg-gray-100 transition">
                    Send Inquiry
                </button>
            </form>
        </section>

        <!-- CONTACT INFO -->
        <section class="max-w-3xl mx-auto px-6 py-24 space-y-6">
            <div class="border-t border-gray-200 pt-10 space-y-4">
                <div>
                    <div class="font-medium">Email</div>
                    <a href="mailto:hello@yourbusiness.com" class="text-gray-700 hover:text-black">
                        hello@yourbusiness.com
                    </a>
                </div>

                <div>
                    <div class="font-medium">Phone</div>
                    <a href="tel:+639000000000" class="text-gray-700 hover:text-black">
                        +63 900 000 0000
                    </a>
                </div>

                <div class="space-y-2">
                    <div class="font-medium">Social</div>
                    <div class="flex gap-4 text-gray-700">
                        <a href="#" class="hover:text-black">Facebook</a>
                        <a href="#" class="hover:text-black">Instagram</a>
                        <a href="#" class="hover:text-black">X</a>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import axios from 'axios'
import { reactive } from 'vue'

interface BookingForm {
    name: string
    email: string
    phone: string
    serviceType: string
    date: string
    message: string
}

const form = reactive<BookingForm>({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    date: '',
    message: '',
})

async function handleSubmit() {
    try {
        const { data, status } = await axios.post("http://localhost:3000/bookings", form)
        if (status !== 201) return
        console.log("send")
    } catch (error) {

    }
}
</script>
