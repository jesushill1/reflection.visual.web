<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <RvInput v-model="value" label="Search" dense clearable
      ><template #prefix><RvIcon name="search" /></template></RvInput
    ><RvInput readonly label="Read only" :model-value="value"
      ><template #suffix><RvIcon name="lock" /></template
    ></RvInput>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvInput, RvIcon } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const value = ref('Reflection')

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
