<template>
  <RvMenu
    dense
    :label="action"
    :items="[
      { label: 'Copy', value: 'Copy', icon: 'copy' },
      { label: 'Paste', value: 'Paste', icon: 'clipboard' },
    ]"
    @select="action = $event"
    avatar="/favicon.svg"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvMenu } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const action = ref('Edit')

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
