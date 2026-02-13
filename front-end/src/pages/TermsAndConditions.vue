<!-- src/pages/TermsAndConditions.vue -->
<template>
    <div class="min-h-screen bg-white text-neutral-900">
        <div class="px-5 py-12 max-w-3xl mx-auto">

            <!-- Header -->
            <header class="mb-12">
                <p class="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-3">
                    JN Photographer
                </p>

                <h1 class="text-3xl font-light leading-tight tracking-tight">
                    Terms & Conditions
                </h1>

                <p class="mt-4 text-sm text-neutral-600 leading-relaxed">
                    These Terms & Conditions govern the use of our website and photography
                    services. By booking or accessing our services, you agree to the
                    following terms.
                </p>

                <p class="mt-3 text-xs text-neutral-400">
                    Effective Date: {{ effectiveDate }}
                </p>
            </header>

            <!-- Content -->
            <div class="space-y-10">

                <section class="space-y-3">
                    <h2 class="text-base font-medium">1. Booking & Confirmation</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Bookings are confirmed only upon receipt of required payment or
                        written confirmation. JN Photographer reserves the right to decline
                        or cancel bookings at discretion.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">2. Payments</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Payment terms, including deposits and remaining balances, must be
                        fulfilled according to agreed timelines. Failure to comply may
                        result in cancellation of services.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">3. Cancellations & Rescheduling</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Cancellation policies and rescheduling terms are subject to the
                        agreement made at booking. Deposits may be non-refundable unless
                        otherwise stated.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">4. Delivery of Photos</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Final edited photos will be delivered within the agreed timeframe.
                        Delivery may occur via online gallery, digital download, or other
                        agreed method.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">5. Copyright & Usage</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        All images remain the intellectual property of JN Photographer.
                        Clients are granted personal-use rights unless otherwise agreed.
                        Commercial use requires written consent.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">6. Client Responsibilities</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Clients are responsible for providing accurate event details,
                        schedules, and necessary permissions for photography at venues.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">7. Limitation of Liability</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        While every effort is made to ensure quality and reliability,
                        JN Photographer shall not be liable for circumstances beyond
                        reasonable control, including equipment failure, weather conditions,
                        or venue restrictions.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">8. Website Usage</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        Users agree not to misuse the website, attempt unauthorized access,
                        or engage in activities that may disrupt service functionality.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">9. Modifications</h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                        These Terms & Conditions may be updated at any time. Continued use
                        of services after changes are published constitutes acceptance of
                        the revised terms.
                    </p>
                </section>

                <section class="space-y-3">
                    <h2 class="text-base font-medium">10. Contact</h2>
                    <div class="text-sm text-neutral-600 leading-relaxed">
                        <p class="font-medium text-neutral-800">JN Photographer</p>
                        <p>Email: your-email@example.com</p>
                        <p>Service Area: Philippines</p>
                    </div>
                </section>

            </div>

            <!-- Footer -->
            <footer class="mt-14 pt-6 border-t border-neutral-200 text-xs text-neutral-400 leading-relaxed">
                By using our services, you acknowledge that you have read and agreed
                to these Terms & Conditions.
            </footer>

        </div>
    </div>
</template>

<script setup lang="ts">
const effectiveDate = "February 11, 2026";
</script>
