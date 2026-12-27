<template>
  <div class="grid w-full max-w-52 grid-rows-[9rem_auto] place-items-center gap-3">
    <RvRadialGauge
      :value="reading"
      label="Speed"
      unit="km/h"
      color="primary"
      :min="0"
      :max="120"
      dense
    />
    <RvSlider v-model="reading" aria-label="Speed" :min="0" :max="120" dense />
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
const reading = ref(72)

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
