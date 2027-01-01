<template>
  <div class="w-full min-w-0 max-w-sm">
    <RvTabs
      v-model="tab"
      :group="group"
      dense
      variant="underline"
      :items="items"
      aria-label="Channels"
    />
    <RvTabPanels v-model="tab" :group="group" class="pt-2">
      <RvTabPanel name="voltage">CH1 · 230 V</RvTabPanel>
      <RvTabPanel name="current">CH2 · 12 A</RvTabPanel>
    </RvTabPanels>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, useId } from 'vue'
import { RvTabPanel, RvTabPanels, RvTabs } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits

// Constants
const items = [
  { value: 'voltage', label: 'Voltage' },
  { value: 'current', label: 'Current' },
]
// Stores
// Refs
const group = useId()
const tab = ref('voltage')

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
