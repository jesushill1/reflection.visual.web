<template>
  <div class="mb-4 flex flex-wrap gap-4">
    <RvSwitch v-model="vertical" label="Vertical" />
    <RvSwitch v-model="segmented" label="Segmented" />
    <RvSwitch v-model="dense" label="Dense" />
  </div>
  <RvTabs
    v-model="current"
    :vertical="vertical"
    :dense="dense"
    :variant="segmented ? 'segmented' : 'line'"
    :items="items"
    aria-label="Device"
  >
    <template #default="{ item }">
      <h4 class="font-semibold text-ink-900">{{ item.label }}</h4>
      <p>{{ item.content }}</p>
    </template>
  </RvTabs>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvTabs } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits

// Constants
const items = [
  {
    value: 'scope',
    label: 'Scope',
    icon: 'activity',
    badge: 4,
    content: 'Four channels are recording at 50 kHz.',
  },
  { value: 'config', label: 'Config', icon: 'sliders', disabled: true },
  { value: 'alarms', label: 'Alarms', icon: 'bell', badge: 0, content: 'No active alarms.' },
  {
    value: 'log',
    label: 'Log',
    icon: 'journal-text',
    badge: 'New',
    content: 'Recording started at 09:30.',
  },
]
// Stores
// Refs
const current = ref('scope')
const vertical = ref(true)
const segmented = ref(false)
const dense = ref(true)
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
