<template>
  <div class="inline-flex gap-1" role="group" @mouseleave="hover = 0">
    <button
      v-for="n in max"
      :key="n"
      type="button"
      :aria-pressed="model === n"
      :aria-label="n + ' / ' + max"
      :disabled="disable || readonly"
      class="text-[22px] leading-none transition-transform enabled:hover:scale-110"
      :class="n <= (hover || model) ? 'text-amber-400' : 'text-ink-300'"
      @mouseenter="hover = readonly || disable ? 0 : n"
      @click="model = n === model ? 0 : n"
    >
      <i class="bi bi-star-fill" aria-hidden="true" />
    </button>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRating' })
withDefaults(defineProps<{ max?: number; readonly?: boolean; disable?: boolean }>(), { max: 5 })
const model = defineModel<number>({ default: 0 })

// Emits
// Constants
// Stores
// Refs
const hover = ref(0)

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
