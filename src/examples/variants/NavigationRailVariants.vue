<template>
  <RvNavigationRail
    label="Component docs"
    :items="[
      { label: 'Navbar', value: 'navbar', to: '/components/navbar', icon: 'menu-button-wide' },
      {
        label: 'NavigationRail',
        value: 'rail',
        to: { name: 'navigation-rail' },
        icon: 'layout-sidebar',
      },
      { label: 'AppBar', value: 'app-bar', to: '/components/app-bar', icon: 'window' },
      { label: 'Admin', value: 'admin', icon: 'lock', disabled: true },
    ]"
  >
    <template #start
      ><span class="px-4 text-xs font-semibold text-ink-500">Components</span></template
    >
    <template #end
      ><RvSeparator /><a href="#api" class="px-4 py-2 text-primary-700">API</a></template
    >
  </RvNavigationRail>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { RvNavigationRail, RvSeparator } from '@/lib/reflection.visual.web'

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
