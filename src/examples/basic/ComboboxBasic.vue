<template>
  <div class="w-full max-w-56">
    <RvCombobox
      v-model="value"
      placeholder="Search or type"
      :options="['Vue', 'Vite', 'TypeScript', 'Tailwind CSS']"
    />
  </div>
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
const value = ref('')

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
