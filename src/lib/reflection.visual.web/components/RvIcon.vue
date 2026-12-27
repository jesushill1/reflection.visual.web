<template>
  <i
    :class="[
      'bi',
      'bi-' + name.replace(/^bi-/, ''),
      'inline-flex shrink-0 items-center justify-center leading-none',
      sizes[size],
    ]"
    :aria-label="label"
    :role="label ? 'img' : undefined"
    :aria-hidden="label ? undefined : true"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import type { RvSize } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvIcon' })
withDefaults(defineProps<{ name: string; size?: RvSize; label?: string }>(), { size: 'md' })

// Emits
// Constants
const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-2xl' }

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
