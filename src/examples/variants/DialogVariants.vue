<template>
  <RvButton @click="open = true" icon="archive">{{ status }}</RvButton><RvDialog
    v-model="open"
    persistent
    label="Archive?"
    ><div class="flex justify-end gap-2">
      <RvButton variant="outline" @click="open = false">Cancel</RvButton
      ><RvButton @click="confirm">Confirm</RvButton>
    </div></RvDialog
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvButton, RvDialog } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const open = ref(false),
  status = ref('Archive')
function confirm() {
  status.value = 'Archived'
  open.value = false
}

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
