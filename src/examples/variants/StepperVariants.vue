<template>
  <RvStepper v-model="step" vertical :steps="['Account', 'Details', 'Confirm']"
    ><template #default="{ next, previous }"
      ><div class="flex gap-2">
        <RvButton :disable="step === 1" variant="outline" label="Back" @click="previous" /><RvButton
          :disable="step === 3"
          label="Next"
          @click="next"
        /></div></template
  ></RvStepper>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvStepper, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const step = ref(1)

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
