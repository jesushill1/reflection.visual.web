<template>
  <div class="flex flex-wrap items-center gap-3">
    <RvButton color="primary">Primary</RvButton>
    <div class="[--color-primary:#7c3aed] [--on-primary:white]">
      <RvButton color="primary">Local</RvButton>
    </div>
    <span class="text-positive">Positive</span><span class="text-negative">Negative</span
    ><span class="text-warning">Warning</span><span class="text-info">Info</span>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { RvButton } from '@/lib/reflection.visual.web'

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
