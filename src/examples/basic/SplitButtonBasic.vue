<template>
  <RvSplitButton
    icon="floppy"
    :label="label"
    :items="[
      { label: 'Save as', value: 'Save as', icon: 'files' },
      { label: 'Export', value: 'Export', icon: 'download' },
    ]"
    @click="label = 'Saved'"
    @select="label = $event"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSplitButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const label = ref('Save')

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
