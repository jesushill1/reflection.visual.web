<template>
  <div class="space-y-4">
    <RvSlider v-model="progress" aria-label="Progress" /><RvLinearProgress
      :value="progress / 100"
      rounded
      class="h-3!"
    /><RvLinearProgress :value="1 - progress / 100" class="[&>div]:bg-positive!" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSlider, RvLinearProgress } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const progress = ref(35)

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
