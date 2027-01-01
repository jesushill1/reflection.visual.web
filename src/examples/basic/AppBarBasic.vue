<template>
  <RvAppBar dense>
    <template #start><RvIcon name="activity" /></template>
    <span class="truncate text-sm font-semibold">Workspace</span>
    <template #end>
      <RvButton
        size="sm"
        variant="ghost"
        :icon="pinned ? 'pin-fill' : 'pin'"
        aria-label="Pin"
        :aria-pressed="pinned"
        @click="pinned = !pinned"
      />
    </template>
  </RvAppBar>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvAppBar, RvButton, RvIcon } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits

// Constants

// Stores
// Refs
const pinned = ref(false)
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
