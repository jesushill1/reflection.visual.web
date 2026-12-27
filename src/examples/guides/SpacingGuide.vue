<template>
  <div class="space-y-4 text-xs">
    <div class="flex items-center gap-2 rounded-lg bg-ink-100 p-3">
      <span class="rounded bg-white px-3 py-1">px-3 py-1</span
      ><span class="ml-auto rounded bg-white p-2">ml-auto</span>
    </div>
    <div class="grid grid-cols-3 gap-x-6 gap-y-2">
      <span v-for="n in 6" :key="n" class="rounded bg-primary-100 p-2 text-center">{{ n }}</span>
    </div>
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
