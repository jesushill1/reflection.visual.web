<template>
  <span
    :style="color === 'neutral' ? undefined : toneStyle(color, true)"
    class="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold"
    :class="[
      color === 'neutral' ? 'bg-ink-100 text-ink-700' : '',
      rounded ? 'rounded-full' : 'rounded',
    ]"
    ><slot>{{ label }}</slot></span
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { toneStyle, type RvTone } from '../theme'
// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvBadge' })
withDefaults(
  defineProps<{
    color?: RvTone | 'neutral'
    label?: string | number
    rounded?: boolean
  }>(),
  { color: 'primary' },
)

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
