<template>
  <div class="flex flex-wrap gap-4">
    <RvRadio
      v-for="option in ['S', 'M', 'L', 'XL']"
      :key="option"
      dense
      name="sizes"
      :disable="option === 'XL'"
      v-model="size"
      :label="option"
      :value="option"
    />
  </div>
  <output>Size · {{ size }}</output>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvRadio } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const size = ref('M')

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
