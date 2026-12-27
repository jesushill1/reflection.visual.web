<template>
  <div class="flex flex-wrap gap-2">
    <RvBadge v-for="color in tones" :key="color" :color="color">{{ color }}</RvBadge><RvBadge
      rounded
      color="neutral"
      >99+</RvBadge
    >
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { RvBadge } from '@/lib/reflection.visual.web'
import { tones } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs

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
