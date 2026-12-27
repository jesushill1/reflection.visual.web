<template>
  <RvSignalReadout v-bind="props" />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import type { RvSignalProps } from '../types'
import RvSignalReadout from './RvSignalReadout.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvVariable' })
const props = withDefaults(defineProps<RvSignalProps>(), { dense: true })
// Emits
// Constants
// Stores
// Refs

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
