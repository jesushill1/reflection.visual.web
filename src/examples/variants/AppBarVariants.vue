<template>
  <RvSwitch v-model="dense" label="Dense" class="mb-4" />
  <RvAppBar :dense="dense">
    <template #start>
      <RvIcon name="activity" class="text-primary-600" />
      <RvSeparator vertical class="my-2" />
    </template>
    <RvNavbar
      v-model="page"
      :dense="dense"
      label="Workspace"
      :items="[
        { value: 'devices', label: 'Devices' },
        { value: 'scope', label: 'Scope' },
        { value: 'alarms', label: 'Alarms', badge: 2 },
      ]"
    />
    <template #end><a href="#api" class="text-sm text-primary-700">API</a></template>
  </RvAppBar>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvAppBar, RvIcon, RvNavbar, RvSeparator, RvSwitch } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits

// Constants

// Stores
// Refs
const dense = ref(true)
const page = ref('devices')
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
