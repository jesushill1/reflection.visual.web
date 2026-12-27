<template>
  <RvNavbar
    v-model="page"
    dense
    :items="[
      { label: 'Home', value: 'home', icon: 'house' },
      { label: 'Docs', value: 'docs', icon: 'book' },
    ]"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvNavbar } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const page = ref('home')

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
