<!-- src/pages/PrivacyPolicy.vue -->
<template>
    <div class="min-h-screen bg-white text-neutral-900">
        <div class="px-5 py-12 max-w-3xl mx-auto">

            <!-- Header -->
            <header class="mb-12">
                <p class="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-3">
                    JN Photographer
                </p>

                <h1 class="text-3xl font-light leading-tight tracking-tight">
                    Privacy Policy
                </h1>

                <p class="mt-4 text-sm text-neutral-600 leading-relaxed">
                    We value your privacy and are committed to protecting your personal
                    information with clarity and responsibility.
                </p>

                <p class="mt-3 text-xs text-neutral-400">
                    Effective Date: {{ effectiveDate }}
                </p>
            </header>

            <!-- Content -->
            <div class="space-y-10">

                <section class="space-y-3">
                    <h2 class="text-base font-medium">1. Information We Collect</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        We collect only the information necessary to provide photography
                        services and manage bookings.
                    </p>
                    <ul class="list-disc pl-5 text-sm text-neutral-600 space-y-1">
                        <li>Name, email address, contact number</li>
                        <li>Booking and event details</li>
                        <li>Gallery access information</li>
                        <li>Basic device and browser data</li>
                    </ul>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">2. How We Use Information</h2>
                    <ul class="list-disc pl-5 text-sm text-neutral-600 space-y-1">
                        <li>Confirm and manage bookings</li>
                        <li>Deliver albums and online galleries</li>
                        <li>Communicate updates and support</li>
                        <li>Improve website performance and security</li>
                    </ul>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">3. Data Protection</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        We apply appropriate technical and organizational safeguards to
                        protect personal data from unauthorized access, misuse, or loss.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">4. Data Sharing</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Personal information is not sold or traded. Data may be shared only
                        with trusted providers strictly for operational purposes.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">5. Cookies</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Cookies may be used to enhance user experience and analyze website
                        traffic. You may disable cookies in your browser settings.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">6. Your Rights</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        You may request access, correction, or deletion of your personal
                        information by contacting us.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">7. Contact</h2>
                    <div class="text-sm text-neutral-600 leading-relaxed">
                        <p class="font-medium text-neutral-800">JN Photographer</p>
                        <p>Email: your-email@example.com</p>
                        <p>Service Area: Philippines</p>
                    </div>
                </section>

            </div>

            <!-- Footer -->
            <footer class="mt-14 pt-6 border-t border-neutral-200 text-xs text-neutral-400 leading-relaxed">
                This Privacy Policy may be updated periodically. Continued use of
                our services constitutes acceptance of any changes.
            </footer>

        </div>
    </div>
</template>

<script setup lang="ts">
const effectiveDate = "February 11, 2026";
</script>
