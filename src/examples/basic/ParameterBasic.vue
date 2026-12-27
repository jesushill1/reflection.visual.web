<template>
  <div class="grid w-full max-w-52 grid-rows-[1fr_auto] place-items-center gap-3 self-stretch">
    <RvParameter signal="Motor.SpeedLimit" :value="speed" unit="rpm" />
    <RvSlider v-model="speed" aria-label="Motor.SpeedLimit" :max="3000" :step="10" dense />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvParameter, RvSlider } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits
// Constants
// Stores
// Refs
const speed = ref(2400)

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
