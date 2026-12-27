<template>
  <span
    role="status"
    :aria-label="label"
    class="inline-block animate-spin rounded-full border-[3px] border-primary-100 border-t-primary-600 border-r-primary-600"
    :class="sizes[size]"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import type { RvSize } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSpinner' })
withDefaults(defineProps<{ size?: RvSize; label?: string }>(), { size: 'md', label: 'Loading' })

// Emits
// Constants
const sizes = { sm: 'size-5', md: 'size-8', lg: 'size-11' }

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
