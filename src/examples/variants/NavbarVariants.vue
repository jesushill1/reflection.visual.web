<template>
  <div class="flex gap-4">
    <RvNavbar
      vertical
      v-model="page"
      :items="[
        { label: 'Home', value: 'Home', icon: 'house' },
        { label: 'Inbox', value: 'Inbox', icon: 'inbox' },
        { label: 'Admin', value: 'Admin', disabled: true },
      ]"
    />
    <div class="flex-1 rounded-lg bg-white p-3">{{ page }}</div>
  </div>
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
const page = ref('Home')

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
