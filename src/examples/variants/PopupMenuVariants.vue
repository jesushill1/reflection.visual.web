<template>
  <RvPopupMenu
    context-menu
    dense
    :items="[
      { label: 'Cut', value: 'Cut', icon: 'scissors' },
      { label: 'Copy', value: 'Copy', icon: 'copy' },
    ]"
    @select="choice = $event"
    ><template #trigger
      ><button
        class="rounded-md border border-dashed border-primary-500 bg-primary-50 px-6 py-4 text-sm"
      >
        Right click · {{ choice }}
      </button></template
    ></RvPopupMenu
  >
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
const choice = ref('Shift + F10')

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
