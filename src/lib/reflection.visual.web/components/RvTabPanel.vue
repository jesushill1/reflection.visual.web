<template>
  <div
    v-if="active === name"
    :id="group ? panelId(group, name) : undefined"
    role="tabpanel"
    :aria-labelledby="group ? tabId(group, name) : undefined"
    :aria-label="group ? undefined : name"
    class="rv-tab-panel min-w-0 focus-visible:outline-primary-600"
    tabindex="0"
  >
    <slot :value="name" :select="select" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { inject } from 'vue'
import { panelId, tabId, tabPanelsKey } from './tabIds'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTabPanel' })
defineProps<{ name: string }>()

// Emits
// Constants
// Stores
// Refs
const { active, group, select } = inject(tabPanelsKey)!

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
