<template>
  <div
    role="toolbar"
    :aria-label="label"
    class="flex w-full min-w-0 flex-wrap items-center gap-2"
    :class="[
      dense ? 'min-h-9 px-2 py-1' : 'min-h-12 px-4 py-2',
      bordered ? 'rounded-lg border border-ink-200 bg-white' : '',
    ]"
  >
    <slot name="start" /><span v-if="title" class="mr-auto truncate text-sm font-bold">{{
      title
    }}</span
    ><slot /><slot name="end" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvToolbar' })
defineProps<{ label?: string; title?: string; dense?: boolean; bordered?: boolean }>()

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
