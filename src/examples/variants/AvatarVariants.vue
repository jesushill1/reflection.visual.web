<template>
  <div class="flex items-center gap-6">
    <RvAvatar square size="lg" src="/favicon.svg" alt="Reflection" />
    <div class="flex -space-x-2">
      <RvAvatar v-for="name in ['JM', 'AK', 'ZX', '+4']" :key="name" class="ring-2 ring-white">{{
        name
      }}</RvAvatar>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { RvAvatar } from '@/lib/reflection.visual.web'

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
