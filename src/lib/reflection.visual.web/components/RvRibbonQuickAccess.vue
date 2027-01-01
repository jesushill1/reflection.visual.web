<template>
  <div class="inline-flex items-center gap-0.5" role="group" :aria-label="label"><slot /></div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { provide } from 'vue'
import { smallKey } from './ribbon'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbonQuickAccess' })
withDefaults(defineProps<{ label?: string }>(), { label: 'Quick access' })
// Emits

// Constants
// Stores
// Refs
provide(smallKey, true)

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
