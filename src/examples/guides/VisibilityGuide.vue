<template>
  <RvSwitch v-model="show" label="Visible" />
  <div class="mt-3 grid grid-cols-2 gap-3 text-sm">
    <div class="rounded-lg bg-ink-100 p-3">
      <div :class="{ hidden: !show }" class="mb-2 bg-primary-100 p-2">hidden</div>
      Next
    </div>
    <div class="rounded-lg bg-ink-100 p-3">
      <div :class="{ invisible: !show }" class="mb-2 bg-primary-100 p-2">invisible</div>
      Next
    </div>
  </div>
  <button class="mt-3 rounded bg-white p-2" @click="show = !show">
    <RvIcon name="eye" /><span class="sr-only">Toggle visibility</span>
  </button>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvIcon } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const show = ref(true)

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
