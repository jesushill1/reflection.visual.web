<template>
  <div class="grid w-full max-w-52 grid-rows-[9rem_auto] place-items-center gap-3">
    <RvLinearGauge
      :value="reading"
      label="Output"
      unit=" kW"
      color="positive"
      :min="0"
      :max="100"
      dense
    />
    <RvSlider v-model="reading" aria-label="Output" :min="0" :max="100" dense />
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
const reading = ref(76)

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
