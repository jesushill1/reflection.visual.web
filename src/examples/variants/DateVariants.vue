<template>
  <div class="flex flex-wrap items-center gap-4 text-sm">
    <label>Start <RvDate dense v-model="start" :max="end" label="Start" /></label
    ><label>End <RvDate dense v-model="end" :min="start" label="End" /></label>
  </div>
  <output class="mt-3 block text-sm">{{ start }} → {{ end }}</output>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvDate } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const start = ref('2026-04-01'),
  end = ref('2026-04-12')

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
