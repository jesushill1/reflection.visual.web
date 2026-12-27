<template>
  <RvTimeline
    :events="[
      { title: 'Draft', icon: 'pencil', time: '09:00', caption: 'Author review' },
      { title: 'Changes requested', icon: 'chat', time: '11:20', color: 'warning' },
      { title: 'Shipped', icon: 'rocket', time: '14:50', color: 'positive' },
    ]"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { RvTimeline } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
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
