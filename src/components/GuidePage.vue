<template>
  <article class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
    <header class="mb-10 border-b border-ink-200 pb-9">
      <div class="mb-4 flex items-center gap-2 text-xs font-semibold text-ink-500">
        <span class="rounded-md bg-primary-100 px-2 py-1 text-primary-700">{{ category }}</span>
        <span>·</span>
        <span>Reflection Visual</span>
      </div>
      <h1 class="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{{ title }}</h1>
      <p class="mt-4 max-w-3xl text-base leading-7 text-ink-600 sm:text-lg">{{ description }}</p>
    </header>
    <slot />
  </article>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineProps<{ title: string; description: string; category: string }>()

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
