<template>
  <div
    class="flex shrink-0 gap-0.5"
    :class="stacked ? 'flex-col items-stretch justify-center' : 'items-center'"
  >
    <slot />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, inject } from 'vue'
import { ribbonKey, scaleKey } from './ribbon'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbonStack' })

// Emits

// Constants
// Stores
// Refs
const ribbon = inject(ribbonKey)
const scale = inject(scaleKey)

// Functions
//==============================================================================
// Helpers
// Computed
const stacked = computed(() => ribbon?.classic.value && (scale?.value ?? 0) < 3)
// Methods

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
