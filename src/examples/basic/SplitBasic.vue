<template>
  <div class="h-20 w-full">
    <RvSplit v-model="ratio"
      ><template #before
        ><div class="grid h-full place-items-center bg-primary-50 text-sm text-primary-700">
          {{ ratio }}%
        </div></template
      ><template #after
        ><div class="grid h-full place-items-center bg-ink-50 text-sm">
          {{ 100 - ratio }}%
        </div></template
      ></RvSplit
    >
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSplit } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const ratio = ref(36)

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
