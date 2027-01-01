<template>
  <div class="mb-4 flex flex-wrap gap-x-4 gap-y-1">
    <RvSwitch v-model="vertical" label="Vertical" />
    <RvSwitch v-model="dense" label="Dense" />
    <RvSwitch v-model="outline" label="Outline" />
    <RvSwitch v-model="divider" label="Divider" />
  </div>
  <RvButtonGroup :vertical="vertical" :dense="dense" :divider="divider" aria-label="Text alignment">
    <RvButton
      v-for="align in ['left', 'center', 'right'] as const"
      :key="align"
      :label="align"
      class="capitalize"
      :variant="outline ? 'outline' : 'primary'"
      :aria-pressed="value === align"
      @click="value = align"
    />
  </RvButtonGroup>
  <p class="mt-4 text-sm text-ink-700" :style="{ textAlign: value }">Reflection Visual</p>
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
const vertical = ref(false)
const dense = ref(false)
const outline = ref(false)
const divider = ref(true)
const value = ref<'left' | 'center' | 'right'>('left')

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
