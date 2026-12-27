<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <RvCombobox
      v-model="value"
      dense
      label="City"
      placeholder="City"
      :options="cities"
    /><RvCombobox v-model="value" label="Preview" disable :options="cities" />
  </div>
  <p class="mt-3 text-sm">Value · {{ value }}</p>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvCombobox } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const cities = ['Shanghai', 'Seattle', 'Seoul', 'Singapore']
const value = ref('Seoul')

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
