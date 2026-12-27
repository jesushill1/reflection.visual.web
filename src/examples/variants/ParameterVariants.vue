<template>
  <div class="mx-auto grid max-w-xs justify-items-center gap-4">
    <RvParameter signal="Motor.TargetSpeed" :value="speed" unit="rpm" :dense="compact" />
    <RvSlider v-model="speed" :max="6000" :step="50" aria-label="Target speed" />
    <RvSwitch v-model="compact" label="Dense" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvParameter, RvSlider, RvSwitch } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits
// Constants
// Stores
// Refs
const speed = ref(1800)
const compact = ref(true)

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
