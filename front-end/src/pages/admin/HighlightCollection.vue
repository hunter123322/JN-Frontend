<!-- src/pages/admin/HighlightCollection.vue -->
<template>
    <AdminLayout>
        <div class="space-y-6">

            <!-- HEADER -->
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <button class="border border-black px-3 py-2 rounded hover:bg-gray-100 transition" @click="goBack">
                        Back
                    </button>

                    <div>
                        <h1 class="text-xl md:text-2xl font-semibold">{{ title }}</h1>
                        <p class="text-sm text-gray-500">Drag to reorder (Max 10)</p>
                    </div>
                </div>

                <div class="flex gap-3 items-center">

                    <!-- SAVE BUTTON (only when reordered) -->
                    <button v-if="isDirty" class="bg-black text-white px-4 py-2 rounded hover:opacity-80 transition"
                        @click="saveOrder">
                        Save
                    </button>
                    <button v-if="isDirty" class="bg-black text-white px-4 py-2 rounded hover:opacity-80 transition"
                        @click="cancelOrder">
                        Cancel
                    </button>

                    <!-- UPLOAD BUTTON -->
                    <button :disabled="highlightPhotos.length >= 10"
                        class="border border-black px-4 py-2 rounded hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
                        @click="triggerUpload">
                        +
                    </button>
                </div>

                <input ref="fileInput" type="file" class="hidden" @change="handleUpload" />
            </div>

            <!-- GRID -->
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                <div v-for="(photo, index) in highlightPhotos" :key="photo._id" class="relative border border-gray-200 rounded overflow-hidden
          select-none touch-none cursor-grab active:cursor-grabbing
          transition-transform duration-200 ease-out" :class="{ 'scale-105 z-10': draggingIndex === index }"
                    draggable="true" @dragstart="onDragStart(index)" @dragover.prevent @drop="onDrop(index)"
                    @pointerdown="onPointerDown(index)" @pointerenter="onPointerEnter(index)" @pointerup="onPointerUp">
                    <img :src="photo.imageUrl" class="w-full h-40 object-cover" draggable="false" />

                    <!-- ORDER -->
                    <div class="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded">
                        {{ index + 1 }}
                    </div>

                    <!-- ACTION OVERLAY -->
                    <div class="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100
            transition flex flex-col items-center justify-center gap-2">
                        <button class="bg-white px-3 py-1 text-sm rounded" @click.stop="triggerReplace(photo._id!)">
                            Replace
                        </button>

                        <button class="bg-white px-3 py-1 text-sm rounded" @click.stop="removePhoto(photo._id!)">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Hidden replace input -->
        <input ref="replaceInput" type="file" class="hidden" @change="handleReplace" />
    </AdminLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { HighlightMaster, highlightPhotos } from '@/API.Script/admin/HighlightCollection.script'



const route = useRoute()
const router = useRouter()

const fileInput = ref<HTMLInputElement | null>(null)
const replaceInput = ref<HTMLInputElement | null>(null)

const type = route.query.type === 'master' ? 'master' : 'normal'

const title = computed(() =>
    type === 'master' ? 'Master Highlights' : 'Picture Collection'
)

/* ---------- DATA ---------- */

const isDirty = ref(false)
const draggingIndex = ref<number | null>(null)
const replaceTargetId = ref<string | null>(null)

/* ---------- DRAG ---------- */

function onDragStart(index: number) {
    draggingIndex.value = index
}

function onDrop(targetIndex: number) {
    moveItem(targetIndex)
}

function onPointerDown(index: number) {
    draggingIndex.value = index
}

function onPointerEnter(targetIndex: number) {
    if (draggingIndex.value === null) return
    if (targetIndex === draggingIndex.value) return
    moveItem(targetIndex)
}

function onPointerUp() {
    draggingIndex.value = null
}

function moveItem(targetIndex: number) {
    const from = draggingIndex.value
    if (from === null) return

    const item = highlightPhotos.value.splice(from, 1)[0]
    if (!item) return

    highlightPhotos.value.splice(targetIndex, 0, item)
    draggingIndex.value = targetIndex

    syncOrder()
    isDirty.value = true
}

function syncOrder() {
    highlightPhotos.value = highlightPhotos.value.map((p, i) => ({
        ...p,
        order: i + 1,
    }))

    highlightPhotos.value.forEach(e => {
        console.log(e.order, e._id);

    })
}

/* ---------- SAVE ---------- */

async function saveOrder() {


    isDirty.value = false
}

function cancelOrder() {
    isDirty.value = false

}

/* ---------- UPLOAD ---------- */

function triggerUpload() {
    if (highlightPhotos.value.length >= 10) return
    fileInput.value?.click()
}

async function handleUpload(e: Event) {

    const input = e.target as HTMLInputElement
    if (!input.files?.[0]) return
    if (highlightPhotos.value.length >= 10) return

    const file = input.files[0]
    const buffer = await file.arrayBuffer()
    const blob = new Blob([buffer], { type: file.type })

    const formData = new FormData()
    formData.append("file", blob, file.name)
    formData.append("order", String(highlightPhotos.value.length + 1))

    HighlightMaster.upload(formData)

    // isDirty.value = true
}

/* ---------- REPLACE ---------- */

function triggerReplace(id: string) {
    replaceTargetId.value = id
    replaceInput.value?.click()
}

function handleReplace(e: Event) {
    const input = e.target as HTMLInputElement
    if (!input.files?.[0]) return
    if (!replaceTargetId.value) return

    const index = highlightPhotos.value.findIndex(p => p._id === replaceTargetId.value)
    if (index === -1) return

    highlightPhotos.value[index]!.imageUrl = URL.createObjectURL(input.files[0])

    isDirty.value = true
    replaceTargetId.value = null
}

/* ---------- DELETE ---------- */

function removePhoto(id: string) {
    highlightPhotos.value = highlightPhotos.value.filter(p => p._id !== id)
    syncOrder()
    isDirty.value = true
}

/* ---------- NAV ---------- */

function goBack() {
    router.back()
}

onMounted(() => {
    HighlightMaster.init(type)
})
</script>
