<template>
  <div class="mb-4 flex gap-4">
    <RvSwitch v-model="vertical" label="Vertical" /><RvSwitch v-model="dense" label="Dense" />
  </div>
  <RvButtonGroup :vertical="vertical" :dense="dense"
    ><RvButton
      v-for="item in items"
      :key="item"
      :label="item"
      :icon="item.toLowerCase()"
      :variant="value === item ? 'primary' : 'outline'"
      @click="value = item"
  /></RvButtonGroup>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvButtonGroup, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const vertical = ref(true),
  dense = ref(false),
  value = ref('Grid')
const items = ['Grid', 'List', 'Table']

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
