<template>
  <div class="grid w-full max-w-md gap-5 mx-auto justify-items-center">
    <RvCircularGauge
      :value="reading"
      label="Memory"
      unit=" GB"
      color="info"
      :min="0"
      :max="32"
      :target="24"
    />
    <RvSlider v-model="reading" aria-label="Memory" :min="0" :max="32" dense />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvCircularGauge, RvSlider } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits
// Constants

// Stores
// Refs
const reading = ref(12)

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
