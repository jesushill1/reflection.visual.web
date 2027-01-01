<template>
  <nav
    :aria-label="label"
    class="rv-navbar flex max-w-full gap-1 overflow-x-auto text-sm"
    :class="vertical ? 'flex-col' : 'items-center border-b border-ink-200'"
  >
    <slot name="start" />
    <RvNavItems v-model="model" :items="items" :dense="dense" :vertical="vertical" />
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
defineOptions({ name: 'RvNavbar' })
defineProps<{
  items: RvNavItem[]
  label?: string
  dense?: boolean
  /** @deprecated Use RvNavigationRail for vertical navigation. */
  vertical?: boolean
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
