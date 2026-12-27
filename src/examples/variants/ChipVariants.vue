<template>
  <div class="flex flex-wrap gap-3">
    <RvChip
      v-for="item in chosen"
      :key="item"
      removable
      @remove="chosen = chosen.filter((v) => v !== item)"
      ><RvIcon name="tag" />{{ item }}</RvChip
    ><RvButton dense variant="outline" label="Reset" @click="chosen = [...all]" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvChip, RvIcon, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const all = ['Vue', 'Tailwind', 'Fluent']
const chosen = ref([...all])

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
