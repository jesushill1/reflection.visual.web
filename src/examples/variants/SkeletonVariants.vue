<template>
  <RvSwitch v-model="animated" label="Animate" />
  <div class="mt-4 grid max-w-sm gap-3">
    <RvSkeleton type="rect" :animated="animated" /><RvSkeleton :animated="animated" /><RvSkeleton
      class="max-w-2/3"
      :animated="animated"
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvSkeleton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const animated = ref(false)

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
