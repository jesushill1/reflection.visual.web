<template>
  <RvTabs v-model="tab" :group="group" :items="items" aria-label="Device" />
  <RvTabPanels v-model="tab" :group="group" class="bg-white p-4">
    <RvTabPanel name="settings" class="space-y-3">
      <RvInput v-model="name" label="Device name" />
      <RvSwitch v-model="logging" label="Record data" />
      <div><RvButton dense @click="tab = 'summary'">Review</RvButton></div>
    </RvTabPanel>
    <RvTabPanel name="summary" class="space-y-3">
      <p>{{ name }} · {{ logging ? 'Recording enabled' : 'Recording disabled' }}</p>
      <RvButton dense variant="outline" @click="tab = 'settings'">Edit</RvButton>
    </RvTabPanel>
  </RvTabPanels>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, useId } from 'vue'
import {
  RvButton,
  RvInput,
  RvSwitch,
  RvTabPanel,
  RvTabPanels,
  RvTabs,
} from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits

// Constants
const items = [
  { value: 'settings', label: 'Settings', icon: 'sliders' },
  { value: 'summary', label: 'Summary', icon: 'list-check' },
]
// Stores
// Refs
const group = useId()
const tab = ref('settings')
const name = ref('CC')
const logging = ref(true)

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
