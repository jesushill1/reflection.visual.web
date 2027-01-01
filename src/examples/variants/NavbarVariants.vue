<template>
  <RvNavbar
    label="Component docs"
    :items="[
      { label: 'Navbar', value: 'navbar', to: '/components/navbar', icon: 'menu-button-wide' },
      { label: 'Rail', value: 'rail', to: { name: 'navigation-rail' }, icon: 'layout-sidebar' },
      { label: 'API', value: 'api', href: '#api', icon: 'link-45deg' },
      { label: 'Admin', value: 'admin', disabled: true },
    ]"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { RvNavbar } from '@/lib/reflection.visual.web'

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
