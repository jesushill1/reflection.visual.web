<template>
  <div
    role="status"
    class="flex items-center gap-3 rounded-md text-sm"
    :class="dense ? 'px-3 py-1.5' : 'px-4 py-3'"
    :style="toneStyle(color, true)"
  >
    <slot name="avatar"
      ><i
        class="bi"
        :class="
          color === 'positive'
            ? 'bi-check-circle'
            : color === 'warning'
              ? 'bi-exclamation-triangle'
              : 'bi-info-circle'
        "
        aria-hidden="true" /></slot
    ><span class="min-w-0 flex-1"><slot /></span><slot name="action" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { toneStyle, type RvTone } from '../theme'
// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvBanner' })
withDefaults(defineProps<{ color?: RvTone; dense?: boolean }>(), { color: 'primary' })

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
