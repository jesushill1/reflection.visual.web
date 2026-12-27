<template>
  <RvBreadcrumbs
    :items="[{ label: 'Home', href: '/' }, { label: 'Docs', href: '/document' }, { label: 'API' }]"
    ><template #separator><RvIcon name="slash-lg" size="sm" /></template
  ></RvBreadcrumbs>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { RvBreadcrumbs, RvIcon } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs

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
