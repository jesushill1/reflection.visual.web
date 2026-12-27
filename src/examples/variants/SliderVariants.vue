<template>
  <div class="grid gap-4">
    <RvSlider aria-label="Level" v-model="level" dense :min="10" :max="50" :step="5" /><RvProgress
      :value="(level - 10) / 40"
      show-value
      color="positive"
    /><output class="font-mono">{{ level }} / 50</output
    ><RvSlider aria-label="Disabled" disable :model-value="level" />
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
const level = ref(25)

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
