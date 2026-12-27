<template>
  <div class="space-y-2">
    <RvSwitch
      v-model="enabled"
      label="Notifications"
      description="Enable delivery options"
    /><RvSwitch v-model="mail" dense :disable="!enabled" label="Email" /><RvSwitch
      v-model="push"
      size="sm"
      :disable="!enabled"
      label="Push"
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const enabled = ref(true),
  mail = ref(true),
  push = ref(false)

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
