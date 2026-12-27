<template>
  <RvToolbar dense bordered title="Edit"
    ><RvButton
      dense
      variant="ghost"
      aria-label="Bold"
      icon="type-bold"
      @click="bold = !bold"
      :class="bold ? 'bg-primary-100!' : ''" /><RvButton
      dense
      variant="ghost"
      aria-label="Italic"
      icon="type-italic"
      @click="italic = !italic"
      :class="italic ? 'bg-primary-100!' : ''"
  /></RvToolbar>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvToolbar, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const bold = ref(false),
  italic = ref(false)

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
