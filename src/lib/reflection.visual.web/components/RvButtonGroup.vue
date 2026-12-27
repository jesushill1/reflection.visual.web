<template>
  <div
    role="group"
    class="inline-flex max-w-full items-stretch rounded-md [&_button]:rounded-none! [&_button]:focus-visible:z-10"
    :class="[
      vertical
        ? 'flex-col [&_button:first-child]:rounded-t-md! [&_button:last-child]:rounded-b-md! [&_button+button]:border-t-ink-300'
        : '[&_button:first-child]:rounded-l-md! [&_button:last-child]:rounded-r-md! [&_button+button]:border-l-ink-300',
      dense ? '[&_button]:min-h-7! [&_button]:px-2!' : '',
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
defineOptions({ name: 'RvButtonGroup' })
defineProps<{ vertical?: boolean; dense?: boolean }>()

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
