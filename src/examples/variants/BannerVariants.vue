<template>
  <div class="space-y-3">
    <RvBanner dense color="warning">Check your changes</RvBanner
    ><RvBanner :color="saved ? 'positive' : 'info'"
      ><template #avatar><RvIcon name="cloud" /></template>{{ saved ? 'Saved' : 'Unsaved changes'
      }}<template #action
        ><RvButton variant="outline" dense @click="saved = !saved">{{
          saved ? 'Edit' : 'Save'
        }}</RvButton></template
      ></RvBanner
    >
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvBanner, RvIcon, RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const saved = ref(false)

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
