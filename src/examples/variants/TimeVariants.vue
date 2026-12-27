<template>
  <div class="flex flex-wrap gap-4">
    <RvTime v-model="time" dense min="09:00" max="18:00" :step="900" label="Office hours" /><RvTime
      readonly
      :model-value="time"
      label="Preview"
    />
  </div>
  <p class="mt-2 text-sm">09:00 – 18:00 · 15 min</p>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvTime } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const time = ref('10:15')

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
