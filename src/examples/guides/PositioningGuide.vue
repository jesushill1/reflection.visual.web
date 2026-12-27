<template>
  <div class="relative h-40 overflow-y-auto rounded-lg border border-ink-200 bg-white">
    <div class="sticky top-0 z-10 bg-primary-100 p-3 font-semibold">sticky top-0 · z-10</div>
    <p v-for="n in 12" :key="n" class="border-b border-ink-100 px-3 py-2 text-sm">Row {{ n }}</p>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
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
