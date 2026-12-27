<template>
  <RvPopupMenu
    :label="choice"
    icon="folder"
    :items="[
      { label: 'Open', value: 'Open', icon: 'folder2-open' },
      { label: 'Rename', value: 'Rename', icon: 'pencil' },
    ]"
    @select="choice = $event"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvPopupMenu } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const choice = ref('Actions')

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
