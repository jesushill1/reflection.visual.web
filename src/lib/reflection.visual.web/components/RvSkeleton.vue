<template>
  <div
    aria-hidden="true"
    class="bg-ink-200"
    :class="[
      type === 'circle'
        ? 'size-10 shrink-0 rounded-full'
        : type === 'text'
          ? 'h-3 w-full rounded'
          : 'h-16 w-full rounded-md',
      { 'animate-pulse': animated },
    ]"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSkeleton' })
withDefaults(defineProps<{ type?: 'circle' | 'text' | 'rect'; animated?: boolean }>(), {
  type: 'text',
  animated: true,
})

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
