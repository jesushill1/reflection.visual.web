<template>
  <div
    role="list"
    class="min-w-0 overflow-hidden bg-white text-ink-800"
    :class="[
      bordered ? 'rounded-lg border border-ink-200' : '',
      separator ? 'divide-y divide-ink-200' : '',
      dense ? '[--rv-list-y:0.3rem] [--rv-list-x:0.625rem]' : '',
    ]"
  >
    <slot />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvList' })
defineProps<{ bordered?: boolean; separator?: boolean; dense?: boolean }>()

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
