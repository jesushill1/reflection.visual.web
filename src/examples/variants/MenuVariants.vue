<template>
  <RvMenu class="max-w-xs" :items="items" @select="choice = $event" /><output
    class="mt-2 block text-sm"
    >{{ choice }}</output
  >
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
const choice = ref('')
const items = [
  { label: 'Reflection', avatar: '/favicon.svg', caption: 'Workspace', value: 'workspace' },
  { label: 'Settings', value: 'settings', icon: 'gear', separator: true },
  { label: 'Sign out', value: 'exit', icon: 'box-arrow-right', disabled: true },
]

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
