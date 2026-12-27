<template>
  <RvSlider v-model="width" :min="25" aria-label="Width" />
  <div class="@container mt-4 rounded-lg border border-ink-200 p-2" :style="{ width: width + '%' }">
    <div class="grid grid-cols-1 gap-2 @xs:grid-cols-2 @md:grid-cols-3">
      <span v-for="n in 3" :key="n" class="rounded bg-primary-100 p-3 text-center">{{ n }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSlider } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const width = ref(80)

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
