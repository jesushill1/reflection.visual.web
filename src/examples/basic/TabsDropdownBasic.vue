<template>
  <div class="w-full max-w-lg">
    <RvTabs
      v-model="tab"
      :items="items"
      :group="group"
      variant="underline"
      dropdown="auto"
      aria-label="Device"
    >
      <template #start><RvIcon name="cpu" /></template>
      <template #end>
        <RvButton
          dense
          variant="outline"
          icon="gear"
          aria-label="Settings"
          @click="tab = 'settings'"
        />
      </template>
    </RvTabs>
    <RvTabPanels v-model="tab" :group="group" class="pt-4">
      <RvTabPanel v-for="item in items" :key="item.value" :name="item.value">
        <RvSwitch v-if="item.value === 'scope'" v-model="recording" label="Record data" />
        <RvInput v-else-if="item.value === 'settings'" v-model="name" label="Device name" />
        <span v-else>{{ name }} · {{ item.label }}</span>
      </RvTabPanel>
    </RvTabPanels>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, useId } from 'vue'
import {
  RvButton,
  RvIcon,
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
  { value: 'scope', label: 'Scope', icon: 'activity' },
  { value: 'signals', label: 'Signals', badge: 8 },
  { value: 'alarms', label: 'Alarms', badge: 0 },
  { value: 'history', label: 'History', disabled: true },
  { value: 'diagnostics', label: 'Diagnostics' },
  { value: 'log', label: 'Event log' },
  { value: 'settings', label: 'Settings' },
]
// Stores
// Refs
const group = useId()
const tab = ref('scope')
const name = ref('CC')
const recording = ref(false)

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
