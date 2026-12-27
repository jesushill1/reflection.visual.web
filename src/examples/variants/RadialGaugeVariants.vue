<template>
  <div class="grid w-full max-w-md gap-5 mx-auto justify-items-center">
    <RvRadialGauge
      :value="reading"
      label="Temperature"
      unit="°C"
      color="warning"
      :min="-20"
      :max="60"
      :target="40"
    />
    <RvSlider v-model="reading" aria-label="Temperature" :min="-20" :max="60" dense />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvRadialGauge, RvSlider } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits
// Constants

// Stores
// Refs
const reading = ref(24)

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
