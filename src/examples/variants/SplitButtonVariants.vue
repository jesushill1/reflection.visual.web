<template>
  <RvSplitButton
    avatar="/favicon.svg"
    dense
    variant="outline"
    label="Profile"
    :items="[
      { value: 'edit', label: 'Edit', icon: 'pencil' },
      { value: 'admin', label: 'Admin', disabled: true },
    ]"
    @click="action = 'Profile'"
    @select="action = $event"
  /><output class="ml-3 text-sm">{{ action }}</output>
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
const action = ref('')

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
