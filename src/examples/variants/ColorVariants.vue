<template>
  <div class="flex flex-wrap items-center gap-4">
    <RvColor inline v-model="color" label="Accent" />
    <div class="grid gap-3 justify-items-start">
      <RvColor
        v-model="color"
        :palette="['#096edb', '#6954bd', '#087849', '#c42b32', '#a25700', '#006e92']"
        label="Custom palette"
        dense
        hide-value
      />
      <div class="h-10 w-32 rounded-lg" :style="{ backgroundColor: color }" />
      <RvButton dense variant="outline" @click="color = '#096edb'">Reset</RvButton>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvColor, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const color = ref('#096edbbf')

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
