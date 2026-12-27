<template>
  <RvCard :flat="flat"
    ><template #header>Reflection</template>
    <div class="p-5"><RvSwitch v-model="flat" label="Flat" /></div>
    <template #actions
      ><RvButton variant="outline" dense @click="flat = false">Reset</RvButton></template
    ></RvCard
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvCard, RvSwitch, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const flat = ref(true)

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
