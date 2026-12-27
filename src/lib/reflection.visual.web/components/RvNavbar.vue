<template>
  <nav
    :aria-label="label"
    class="flex max-w-full items-center gap-1 overflow-x-auto text-sm"
    :class="vertical ? 'flex-col items-stretch!' : 'border-b border-ink-200'"
  >
    <slot name="start" />
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      :disabled="item.disabled"
      :aria-current="model === item.value ? 'page' : undefined"
      class="inline-flex shrink-0 items-center gap-2 whitespace-nowrap hover:bg-ink-100 disabled:opacity-50"
      :class="[
        dense ? 'px-2 py-1.5' : 'px-4 py-3',
        vertical ? 'rounded-md' : 'border-b-2',
        model === item.value
          ? 'border-primary-600 bg-primary-50 font-semibold text-primary-700'
          : 'border-transparent text-ink-600',
      ]"
      @click="model = item.value"
    >
      <RvIcon v-if="item.icon" :name="item.icon" />{{ item.label }}</button
    ><slot name="end" />
  </nav>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import RvIcon from './RvIcon.vue'
import type { RvNavItem } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvNavbar' })
defineProps<{ items: RvNavItem[]; label?: string; dense?: boolean; vertical?: boolean }>()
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
