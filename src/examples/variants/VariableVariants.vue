<template>
  <div class="mx-auto grid max-w-xs justify-items-center gap-4">
    <RvVariable
      signal="Coolant.Temperature"
      :value="connected ? temperature.toFixed(1) : null"
      unit="°C"
    />
    <RvSlider
      v-model="temperature"
      :min="-20"
      :max="100"
      :step="0.1"
      :disable="!connected"
      aria-label="Coolant temperature"
    />
    <RvSwitch v-model="connected" label="Connected" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvVariable, RvSlider, RvSwitch } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits
// Constants
// Stores
// Refs
const temperature = ref(36.5)
const connected = ref(true)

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
