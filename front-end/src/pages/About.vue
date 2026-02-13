<!-- src/pages/About.vue -->
<template>
    <div class="bg-white text-black">
        <!-- PAGE HEADER -->
        <section class="max-w-5xl mx-auto px-6 py-20 space-y-4">
            <h1 class="text-3xl font-semibold">About</h1>
            <p class="text-gray-600 max-w-2xl">
                A brief look into the journey, philosophy, and experience behind the work.
            </p>
        </section>

        <!-- PHOTOGRAPHER STORY -->
        <section class="max-w-5xl mx-auto px-6 space-y-10 leading-relaxed">
            <h2 class="text-2xl font-semibold">The Photographer</h2>

            <div class="space-y-6 text-gray-800">
                <p>
                    My journey into photography began with a simple curiosity for light and
                    everyday moments. What started as documenting friends and local events
                    slowly became a professional pursuit focused on honest, timeless imagery.
                </p>

                <p>
                    I believe photography should feel natural and unobtrusive. Rather than
                    forcing poses or moments, I focus on observation—allowing real emotions
                    and interactions to unfold organically in front of the lens.
                </p>

                <p>
                    Stylistically, my work leans toward clean compositions, balanced tones,
                    and subtle storytelling. The goal is to create images that remain relevant
                    and meaningful years after they are taken.
                </p>
            </div>
        </section>

        <!-- EXPERIENCE -->
        <section class="max-w-5xl mx-auto px-6 py-20 space-y-10">
            <h2 class="text-2xl font-semibold">Experience</h2>

            <div class="grid sm:grid-cols-2 gap-12 text-gray-800">
                <div class="space-y-3">
                    <div class="text-4xl font-semibold">7+</div>
                    <div class="text-gray-600">Years Active</div>
                    <p class="text-sm text-gray-700">
                        Consistently working with clients across personal, institutional,
                        and commercial photography projects.
                    </p>
                </div>

                <div class="space-y-3">
                    <div class="font-semibold">Event Types Covered</div>
                    <ul class="list-disc list-inside space-y-1 text-gray-700 text-sm">
                        <li>Weddings & engagements</li>
                        <li>Corporate & private events</li>
                        <li>Portrait & studio sessions</li>
                        <li>School ID & institutional photography</li>
                        <li>Community and local government events</li>
                    </ul>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
// Static editorial page — no logic required
</script>
