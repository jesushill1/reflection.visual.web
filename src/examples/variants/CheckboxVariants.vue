<template>
  <RvCheckbox
    label="All files"
    :model-value="a && b"
    :indeterminate="a !== b"
    @update:model-value="set"
  />
  <div class="ml-6">
    <RvCheckbox dense v-model="a" label="Images" /><RvCheckbox
      dense
      v-model="b"
      label="Documents"
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvCheckbox } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const a = ref(true),
  b = ref(false)
function set(v: boolean) {
  a.value = v
  b.value = v
}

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
