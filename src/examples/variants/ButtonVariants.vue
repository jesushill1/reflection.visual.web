<template>
  <div class="flex flex-wrap items-center gap-3">
    <RvButton icon="plus-lg" label="Create" @click="action = 'Create'" /><RvButton
      variant="outline"
      label="Next"
      icon-right="arrow-right"
      @click="action = 'Next'"
    /><RvButton
      avatar="/favicon.svg"
      variant="secondary"
      label="Account"
      @click="action = 'Account'"
    /><RvButton
      dense
      color="positive"
      icon="check-lg"
      label="Save"
      @click="action = 'Save'"
    /><RvButton
      color="negative"
      icon="trash"
      aria-label="Delete"
      @click="action = 'Delete'"
    /><output class="w-full text-sm">{{ action }}</output>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvButton } from '@/lib/reflection.visual.web'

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
