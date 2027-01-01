<template>
  <slot />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { provide } from 'vue'
import { contextKey } from './ribbon'
import type { RvTone } from '../theme'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbonContext' })
const props = withDefaults(defineProps<{ label: string; color?: RvTone }>(), { color: 'primary' })
// Emits

// Constants
// Stores
// Refs
provide(contextKey, props)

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
