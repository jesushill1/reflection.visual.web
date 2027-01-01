<template>
  <RvNavigationRail
    v-model="page"
    dense
    label="Workspace"
    :items="[
      { label: 'Home', value: 'home', icon: 'house' },
      { label: 'Inbox', value: 'inbox', icon: 'inbox', badge: 3 },
    ]"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvNavigationRail } from '@/lib/reflection.visual.web'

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
