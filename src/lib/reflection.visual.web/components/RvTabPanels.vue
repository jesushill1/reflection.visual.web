<template>
  <div class="rv-tab-panels min-w-0 text-sm leading-6 wrap-anywhere text-ink-600">
    <slot />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { provide, toRef } from 'vue'
import { tabPanelsKey } from './tabIds'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTabPanels' })
const props = defineProps<{ group?: string }>()
const model = defineModel<string>({ required: true })

// Emits
// Constants
// Stores
// Refs
provide(tabPanelsKey, { active: model, group: toRef(props, 'group'), select })

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
function select(value: string) {
  model.value = value
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
