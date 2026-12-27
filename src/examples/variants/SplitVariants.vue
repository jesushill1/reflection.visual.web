<template>
  <div class="mb-3 flex items-center gap-4">
    <RvSwitch v-model="horizontal" label="Horizontal" /><output>{{ size }}%</output
    ><RvButton dense variant="outline" @click="size = 50">Reset</RvButton>
  </div>
  <div class="h-56">
    <RvSplit v-model="size" :min="20" :max="80" :horizontal="horizontal"
      ><template #before><div class="h-full bg-primary-50 p-3">Editor</div></template
      ><template #after><div class="h-full bg-white p-3">Preview</div></template></RvSplit
    >
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvButton, RvSplit } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const size = ref(45),
  horizontal = ref(true)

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
