<template>
  <RvToolbar bordered :title="title"
    ><template #start><RvAvatar size="sm" src="/favicon.svg" /></template
    ><template #end
      ><RvButton icon="floppy" dense label="Save" @click="title = 'Saved'" /><RvButton
        variant="ghost"
        icon="arrow-counterclockwise"
        dense
        aria-label="Undo"
        @click="title = 'Draft'" /></template
  ></RvToolbar>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvToolbar, RvAvatar, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const title = ref('Draft')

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
