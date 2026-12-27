<template>
  <div class="grid w-full max-w-md gap-5 mx-auto justify-items-center">
    <RvLinearGauge
      :value="reading"
      label="Pressure"
      unit=" kPa"
      color="primary"
      :min="0"
      :max="120"
      :target="90"
    />
    <RvSlider v-model="reading" aria-label="Pressure" :min="0" :max="120" dense />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvLinearGauge, RvSlider } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits
// Constants

// Stores
// Refs
const reading = ref(45)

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
