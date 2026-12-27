<template>
  <RvList dense bordered separator class="w-full"
    ><RvListItem
      v-for="item in ['Inbox', 'Archive']"
      :key="item"
      :icon="item.toLowerCase()"
      clickable
      :active="selection === item"
      :label="item"
      @click="selection = item"
  /></RvList>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvList, RvListItem } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const selection = ref('Inbox')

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
