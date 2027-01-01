<template>
  <header
    class="rv-app-bar flex w-full min-w-0 items-center gap-2 bg-white"
    :class="[dense ? 'min-h-10 px-3' : 'min-h-14 px-4', { 'border-b border-ink-200': bordered }]"
  >
    <slot name="start" />
    <div class="flex min-w-0 flex-1 items-center gap-2"><slot /></div>
    <slot name="end" />
  </header>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvAppBar' })
withDefaults(defineProps<{ dense?: boolean; bordered?: boolean }>(), { bordered: true })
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
