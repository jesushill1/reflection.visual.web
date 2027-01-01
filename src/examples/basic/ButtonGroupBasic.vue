<template>
  <RvButtonGroup dense aria-label="Text alignment">
    <RvButton
      v-for="align in ['left', 'center', 'right']"
      :key="align"
      :aria-label="align"
      :aria-pressed="value === align"
      :icon="'text-' + align"
      :variant="value === align ? 'primary' : 'outline'"
      @click="value = align"
    />
  </RvButtonGroup>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvButtonGroup, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const value = ref('left')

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
