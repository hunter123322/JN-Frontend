<template>
    <div class="bg-white text-black">

        <!-- HERO -->
        <section class="relative">
            <div class="absolute inset-0">
                <img src="/img/highlight-3.jpg" alt="Photography Services" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-black/50"></div>
            </div>

            <div class="relative max-w-7xl mx-auto px-6 pt-60 pb-20 text-white">
                <h1 class="text-4xl md:text-5xl font-semibold max-w-3xl">
                    Photography Services & Signature Packages
                </h1>
                <p class="mt-6 max-w-2xl text-gray-200">
                    Thoughtfully crafted photography experiences focused on storytelling,
                    emotion, and timeless visuals — from intimate portraits to once-in-a-lifetime events.
                </p>
            </div>
        </section>

        <!-- SERVICES -->
        <section class="max-w-7xl mx-auto px-6 py-28 space-y-32">

            <!-- Wedding Photography -->
            <section>
                <div class="grid md:grid-cols-2 gap-16 items-center">

                    <!-- Image -->
                    <div class="h-[460px] overflow-hidden rounded-lg animate-on-scroll">
                        <img src="/img/wedding-1.jpg" alt="Wedding Photography" class="w-full h-full object-cover" />
                    </div>

                    <!-- Text -->
                    <div class="space-y-6 animate-on-scroll">
                        <div>
                            <h2 class="text-3xl font-semibold">Wedding Photography</h2>
                            <p class="text-gray-500 mt-2 italic">Timeless. Emotional. Story-Driven.</p>
                        </div>
                        <p class="text-gray-700 leading-relaxed">
                            From quiet, intimate moments to joyful celebrations, wedding photography is approached
                            with a documentary style and refined portraiture to tell your complete love story.
                        </p>
                        <div>
                            <p class="font-medium mb-2">Best for:</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="px-3 py-1 text-xs border rounded-full">Couples</span>
                                <span class="px-3 py-1 text-xs border rounded-full">Full-day weddings</span>
                                <span class="px-3 py-1 text-xs border rounded-full">Intimate ceremonies</span>
                            </div>
                        </div>
                        <ul class="space-y-2 text-gray-700 list-disc list-inside">
                            <li>Pre-wedding consultation</li>
                            <li>Half or full-day coverage</li>
                            <li>Candid & editorial portraits</li>
                            <li>Private online gallery</li>
                            <li>High-resolution edited images</li>
                        </ul>
                        <div class="text-lg font-medium">Starting at ₱15,000</div>
                        <RouterLink :to="{ path: '/contact', query: { service: 'Wedding Photography' } }"
                            class="inline-flex border border-black px-6 py-3 font-semibold rounded-md hover:bg-black hover:text-white transition">
                            Inquire About This Service
                        </RouterLink>
                    </div>
                </div>
            </section>

            <!-- Event Coverage (reversed layout) -->
            <section>
                <div class="grid md:grid-cols-2 gap-16 items-center md:flex-row-reverse">

                    <!-- Image -->
                    <div class="h-[460px] overflow-hidden rounded-lg animate-on-scroll">
                        <img src="/img/event-1.jpg" alt="Event Coverage" class="w-full h-full object-cover" />
                    </div>

                    <!-- Text -->
                    <div class="space-y-6 animate-on-scroll">
                        <div>
                            <h2 class="text-3xl font-semibold">Event Coverage</h2>
                            <p class="text-gray-500 mt-2 italic">Professional coverage with fast turnaround.</p>
                        </div>
                        <p class="text-gray-700 leading-relaxed">
                            Clean, consistent, and story-focused coverage for corporate events,
                            birthdays, and special occasions — capturing both atmosphere and important details.
                        </p>
                        <div>
                            <p class="font-medium mb-2">Best for:</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="px-3 py-1 text-xs border rounded-full">Corporate events</span>
                                <span class="px-3 py-1 text-xs border rounded-full">Birthdays</span>
                                <span class="px-3 py-1 text-xs border rounded-full">Brand activations</span>
                            </div>
                        </div>
                        <ul class="space-y-2 text-gray-700 list-disc list-inside">
                            <li>On-location coverage</li>
                            <li>Candid & detail shots</li>
                            <li>Professionally edited photos</li>
                            <li>Quick delivery</li>
                        </ul>
                        <div class="text-lg font-medium">Starting at ₱5,000</div>
                        <RouterLink :to="{ path: '/contact', query: { service: 'Event Photography' } }"
                            class="inline-flex border border-black px-6 py-3 font-semibold rounded-md hover:bg-black hover:text-white transition">
                            Inquire About This Service
                        </RouterLink>
                    </div>
                </div>
            </section>

            <!-- Portrait Sessions -->
            <section>
                <div class="grid md:grid-cols-2 gap-16 items-center">
                    <div class="h-[460px] overflow-hidden rounded-lg animate-on-scroll">
                        <img src="/img/services-portrait.jpg" alt="Portrait Sessions"
                            class="w-full h-full object-cover" />
                    </div>
                    <div class="space-y-6 animate-on-scroll">
                        <div>
                            <h2 class="text-3xl font-semibold">Portrait Sessions</h2>
                            <p class="text-gray-500 mt-2 italic">Natural, confident, and personal.</p>
                        </div>
                        <p class="text-gray-700 leading-relaxed">
                            Portrait sessions designed to feel relaxed and guided, producing natural images
                            that reflect your personality — perfect for personal branding or family keepsakes.
                        </p>
                        <div>
                            <p class="font-medium mb-2">Best for:</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="px-3 py-1 text-xs border rounded-full">Individuals</span>
                                <span class="px-3 py-1 text-xs border rounded-full">Couples</span>
                                <span class="px-3 py-1 text-xs border rounded-full">Families</span>
                            </div>
                        </div>
                        <ul class="space-y-2 text-gray-700 list-disc list-inside">
                            <li>Guided posing</li>
                            <li>Studio or outdoor setup</li>
                            <li>Retouched high-quality images</li>
                            <li>Digital delivery</li>
                        </ul>
                        <div class="text-lg font-medium">Starting at ₱2,500</div>
                        <RouterLink :to="{ path: '/contact', query: { service: 'Portrait Session' } }"
                            class="inline-flex border border-black px-6 py-3 font-semibold rounded-md hover:bg-black hover:text-white transition">
                            Inquire About This Service
                        </RouterLink>
                    </div>
                </div>
            </section>

            <!-- School ID Photography -->
            <section>
                <div class="grid md:grid-cols-2 gap-16 items-center md:flex-row-reverse">
                    <div class="h-[460px] overflow-hidden rounded-lg animate-on-scroll">
                        <img src="/img/services-schoolid.jpg" alt="School ID Photography"
                            class="w-full h-full object-cover" />
                    </div>
                    <div class="space-y-6 animate-on-scroll">
                        <div>
                            <h2 class="text-3xl font-semibold">School ID & Institutional</h2>
                            <p class="text-gray-500 mt-2 italic">Efficient. Consistent. Scalable.</p>
                        </div>
                        <p class="text-gray-700 leading-relaxed">
                            Streamlined photography solutions for schools and institutions
                            requiring uniform, professional ID photos delivered in bulk.
                        </p>
                        <ul class="space-y-2 text-gray-700 list-disc list-inside">
                            <li>Batch photography setup</li>
                            <li>Consistent lighting & framing</li>
                            <li>Background options</li>
                            <li>Bulk digital delivery</li>
                        </ul>
                        <RouterLink :to="{ path: '/contact', query: { service: 'School ID Photography' } }"
                            class="inline-flex border border-black px-6 py-3 font-semibold rounded-md hover:bg-black hover:text-white transition">
                            Inquire About This Service
                        </RouterLink>
                    </div>
                </div>
            </section>

        </section>

        <!-- CUSTOM PACKAGE -->
        <section class="bg-gray-600 text-white md:mt-20">
            <div class="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 class="text-3xl font-semibold">
                        Need a Custom Photography Package?
                    </h2>
                    <p class="mt-6 text-gray-300 leading-relaxed">
                        Every story is different. If your vision doesn’t fit into a standard
                        package, I offer fully customized photography solutions based on your
                        schedule, creative direction, and location.
                    </p>

                    <RouterLink :to="{ path: '/contact', query: { service: 'Custom Photography' } }"
                        class="inline-flex mt-8 border border-white px-8 py-4 font-semibold rounded-md hover:bg-black hover:text-white transition">
                        Let’s Build Your Package
                    </RouterLink>
                </div>

                <div class="h-105 overflow-hidden rounded-lg">
                    <img src="/img/event-1.jpg" alt="Custom Photography" class="w-full h-full object-cover" />
                </div>
            </div>
        </section>

    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';

onMounted(() => {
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
        { threshold: 0.1 } // trigger when 10% visible
    );

    elements.forEach(el => observer.observe(el));
});
</script>
