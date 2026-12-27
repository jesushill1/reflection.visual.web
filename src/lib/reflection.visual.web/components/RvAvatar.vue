<template>
  <span
    class="inline-flex shrink-0 items-center justify-center overflow-hidden bg-primary-100 font-semibold text-primary-700"
    :class="[square ? 'rounded-md' : 'rounded-full', sizes[size]]"
    ><img v-if="src" class="size-full object-cover" :src="src" :alt="alt" /><slot v-else
      ><i class="bi bi-person" aria-hidden="true" /></slot
  ></span>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import type { RvSize } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvAvatar' })
withDefaults(defineProps<{ size?: RvSize; square?: boolean; src?: string; alt?: string }>(), {
  size: 'md',
  alt: '',
})

// Emits
// Constants
const sizes = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-12 text-base' }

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
