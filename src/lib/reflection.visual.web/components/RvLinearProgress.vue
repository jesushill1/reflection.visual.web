<template>
  <div
    role="progressbar"
    :aria-valuenow="percent"
    class="h-1.5 w-full overflow-hidden bg-ink-200"
    :class="{ 'rounded-full': rounded }"
  >
    <div
      class="h-full rounded-[inherit] bg-primary-600 transition-[width]"
      :style="{ width: percent + '%' }"
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvLinearProgress' })
const props = withDefaults(defineProps<{ value?: number; rounded?: boolean }>(), { value: 0 })

// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const percent = computed(() => Math.round(Math.max(0, Math.min(1, props.value)) * 100))

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
