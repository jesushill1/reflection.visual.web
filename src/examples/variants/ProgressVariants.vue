<template>
  <RvSlider v-model="percent" aria-label="Progress" /><RvProgress
    class="my-4"
    color="positive"
    :value="percent / 100"
    show-value
  />
  <div class="flex gap-5">
    <RvProgress color="secondary" :value="percent / 100" circular show-value /><RvProgress
      circular
      dense
      indeterminate
      color="warning"
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSlider, RvProgress } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const percent = ref(48)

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
