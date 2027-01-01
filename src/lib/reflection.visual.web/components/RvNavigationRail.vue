<template>
  <nav
    :aria-label="label"
    class="rv-navigation-rail flex w-fit max-w-full flex-col gap-1 overflow-y-auto text-sm"
  >
    <slot name="start" />
    <RvNavItems v-model="model" :items="items" :dense="dense" vertical />
    <slot name="end" />
  </nav>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import type { RvNavItem } from '../types'
import RvNavItems from './RvNavItems.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvNavigationRail' })
defineProps<{
  items: RvNavItem[]
  label?: string
  dense?: boolean
}>()
const model = defineModel<string>({ default: '' })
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
