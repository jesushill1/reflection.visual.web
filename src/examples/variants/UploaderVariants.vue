<template>
  <RvUploader
    v-model="files"
    multiple
    accept="image/*"
    :max-file-size="2097152"
    :upload-fn="simulate"
    label="Images · 2 MB max"
    upload-label="Simulate upload"
    :messages="{
      rejected: 'Images only · 2 MB max',
      uploaded: 'Simulation complete · no data sent',
    }"
  />
  <p class="mt-3 text-sm">Local demo · {{ files.length }} files</p>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvUploader } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const files = ref<File[]>([])
async function simulate(batch: File[]) {
  await new Promise((resolve) => setTimeout(resolve, 300 * batch.length))
}

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
