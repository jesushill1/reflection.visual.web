<template>
  <p class="mb-4 text-sm">
    Bootstrap Icons · <code class="font-mono">bi bi-heart</code> →
    <code class="font-mono">name="heart"</code>
  </p>
  <div class="flex flex-wrap items-center gap-4">
    <RvIcon name="heart" size="sm" /><RvIcon
      name="heart-fill"
      class="text-negative"
      size="lg"
      label="Favorite"
    />
    <RvButton icon="plus-lg" label="New" /><RvButton
      icon-right="chevron-down"
      variant="outline"
      label="Options"
    /><RvButton variant="ghost" icon="search" aria-label="Search" />
  </div>
  <div class="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
    <div
      v-for="name in names"
      :key="name"
      class="flex flex-col items-center gap-2 rounded-md bg-white p-3"
    >
      <RvIcon :name="name" size="lg" /><code class="text-xs">{{ name }}</code>
    </div>
  </div>
  <RvLink
    class="mt-4"
    target="_blank"
    href="https://icons.getbootstrap.com/"
    label="Bootstrap Icons"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

import { RvIcon, RvButton, RvLink } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const names = [
  'house',
  'bell',
  'person',
  'bookmark',
  'gear',
  'search',
  'copy',
  'upload',
  'download',
  'star',
]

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
