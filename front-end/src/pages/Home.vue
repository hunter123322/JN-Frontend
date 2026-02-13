<template>
    <div>
        <!-- HERO -->
        <section class="relative w-full h-dvh">
            <img src="/img/hero.png" alt="Photography hero" class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute inset-0 bg-black/60"></div>

            <div class="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">
                <div class="max-w-3xl text-white space-y-6 animate-on-scroll">
                    <h1 class="text-4xl md:text-5xl font-bold leading-tight">
                        JN Photography <br> Where Your Story Becomes Art
                    </h1>
                    <p class="text-gray-200 text-lg">
                        Professional photography capturing weddings, events, portraits, and
                        school IDs with clarity and intention.
                    </p>
                    <div class="flex md:flex-row flex-col-reverse max-w-1/2 gap-4">
                        <RouterLink to="/book"
                            class="inline-flex items-center justify-center bg-white text-black px-6 py-3 font-semibold rounded-md hover:bg-gray-200 transition">
                            Book a Session
                        </RouterLink>
                        <RouterLink to="/gallery"
                            class="inline-flex items-center justify-center border border-white px-6 py-3 font-semibold rounded-md hover:bg-white hover:text-black transition">
                            View Gallery
                        </RouterLink>
                    </div>
                </div>
            </div>
        </section>

        <!-- HIGHLIGHT GALLERY -->
        <section class="max-w-7xl mx-auto overflow-hidden py-15 animate-on-scroll">
            <div class="flex items-center justify-between px-3 mb-8 ">
                <h2 class="text-2xl font-semibold">Featured Works</h2>

                <!-- View More -->
                <router-link to="/highlight" class="text-sm font-medium text-gray-700 hover:text-black transition">
                    View more →
                </router-link>
            </div>

            <div class="overflow-hidden" @mouseenter="pause = true" @mouseleave="pause = false">
                <div ref="track" class="flex gap-4 will-change-transform"
                    :style="{ transform: `translateX(-${offset}px)` }">
                    <div v-for="(i, index) in duplicatedImages" :key="index"
                        class="min-w-[50%] md:min-w-[25%] overflow-hidden rounded-md">
                        <img :src="`/img/highlight-${i}.jpg`" alt="Gallery highlight"
                            class="w-full h-80 object-cover hover:scale-110 transition duration-300" />
                    </div>
                </div>
            </div>
        </section>


        <section class="bg-black py-20 text-white font-sans">
            <div class="max-w-7xl mx-auto px-6">
                <h2
                    class="text-5xl font-extralight tracking-widest text-gray-200 mb-16 uppercase text-center animate-on-scroll">
                    Services
                </h2>

                <div class="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-200">

                    <!-- Wedding -->
                    <div
                        class="md:col-span-7 md:row-span-2 relative group cursor-pointer overflow-hidden rounded-sm animate-on-scroll">
                        <img src="/img/services-wedding.jpg" alt="Wedding"
                            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

                        <div class="absolute bottom-6 left-6 text-white">
                            <h3 class="text-3xl md:text-4xl font-light">Wedding</h3>
                            <p class="text-gray-300 text-xs md:text-sm tracking-widest uppercase">
                                Timeless storytelling
                            </p>
                        </div>
                    </div>

                    <!-- Event -->
                    <div
                        class="md:col-span-5 md:row-span-1 relative group cursor-pointer overflow-hidden rounded-sm animate-on-scroll">
                        <img src="/img/services-event.jpg" alt="Event"
                            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>

                        <div class="absolute bottom-6 left-6 text-white">
                            <h3 class="text-2xl font-light">Event</h3>
                            <p class="text-gray-300 text-xs tracking-widest uppercase">
                                Moments that matter
                            </p>
                        </div>
                    </div>

                    <!-- Portrait -->
                    <div
                        class="md:col-span-3 md:row-span-1 relative group cursor-pointer overflow-hidden rounded-sm animate-on-scroll">
                        <img src="/img/services-portrait.jpg" alt="Portrait"
                            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>

                        <div class="absolute bottom-6 left-6 text-white">
                            <h3 class="text-xl font-light">Portrait</h3>
                            <p class="text-gray-300 text-xs tracking-widest uppercase">
                                Natural & refined
                            </p>
                        </div>
                    </div>

                    <!-- School ID -->
                    <div
                        class="md:col-span-2 md:row-span-1 relative group cursor-pointer overflow-hidden rounded-sm animate-on-scroll">
                        <img src="/img/services-schoolid.jpg" alt="School ID"
                            class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>

                        <div class="absolute bottom-6 left-6 text-white">
                            <h3 class="text-lg font-light">School ID</h3>
                            <p class="text-gray-300 text-[10px] tracking-widest uppercase">
                                Professional
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>

        <!-- TRUST / BIO -->
        <section class="max-w-5xl mx-auto p-6 text-center space-y-6">
            <h2 class="text-2xl font-semibold animate-on-scroll">Behind the Lens</h2>
            <p class="text-gray-700 leading-relaxed animate-on-scroll">
                I’m a professional photographer with years of experience documenting
                real stories—from intimate weddings to large community events. My work
                focuses on clean composition, natural lighting, and moments that feel
                real, not staged.
            </p>
            <p class="text-gray-700 animate-on-scroll">
                Trusted by families, schools, and organizations across the region.
            </p>
        </section>

        <!-- LOCATION -->
        <section class="bg-gray-50 py-20">
            <div class="max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-2 items-center">
                <div class="space-y-4">
                    <h2 class="text-2xl font-semibold animate-on-scroll">Service Area</h2>
                    <p class="text-gray-700 animate-on-scroll">
                        Based in Bacacay, Albay. Available for on-location shoots across
                        nearby towns and provinces by request.
                    </p>
                </div>

                <div class="w-full h-75 border border-gray-300 rounded-md overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3265.142099678164!2d123.78875867385901!3d13.29229969773466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a1ab51bb772c33%3A0x3a79a52bab971932!2sJN%20Photography!5e0!3m2!1sen!2sph!4v1770385409198!5m2!1sen!2sph"
                        width="600" height="450" style="border:0;" allowfullscreen="false" loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, defineComponent } from 'vue'

// --- Images / Highlight Gallery ---
const images = [1, 2, 3, 4, 5, 6, 7]
const duplicatedImages = [...images, ...images]

const track = ref<HTMLElement | null>(null)
const offset = ref(0)
const speed = 0.7
const pause = ref(false)

let frameId: number
let totalWidth = 0

onMounted(async () => {
    await nextTick()

    if (track.value) {
        totalWidth = track.value.scrollWidth / 2
    }

    const animate = () => {
        if (!pause.value) {
            offset.value += speed
            if (offset.value >= totalWidth) {
                offset.value = 0
            }
        }
        frameId = requestAnimationFrame(animate)
    }

    animate()

    const elements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slideUp'); // triggers Tailwind animation
                    observer.unobserve(entry.target); // animate once
                }
            });
        },
        { threshold: 0.05 } // trigger when 10% visible
    );

    elements.forEach(el => observer.observe(el));
})

onUnmounted(() => {
    cancelAnimationFrame(frameId)
})
</script>
