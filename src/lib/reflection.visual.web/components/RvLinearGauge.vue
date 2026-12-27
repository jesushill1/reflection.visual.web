<template>
  <div v-bind="gauge.meter" class="w-full text-sm text-ink-800 tabular-nums">
    <div class="mb-3 flex items-baseline justify-between gap-2">
      <span class="truncate font-medium text-ink-600">{{ label }}</span>
      <span class="shrink-0 font-bold" :class="dense ? 'text-base' : 'text-xl'"
        >{{ gauge.value }}<span class="ml-0.5 text-xs text-ink-500">{{ unit }}</span></span
      >
    </div>
    <div class="relative rounded-sm bg-ink-100" :class="dense ? 'h-2' : 'h-4'">
      <div
        class="h-full rounded-sm motion-safe:transition-[width] motion-safe:duration-300"
        :style="{ backgroundColor: gauge.stroke, width: gauge.ratio * 100 + '%' }"
      />
      <div
        v-if="gauge.target !== undefined"
        class="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded bg-ink-900 ring-1 ring-white"
        :style="{ left: gauge.target * 100 + '%' }"
        :title="String(target) + (unit || '')"
      />
    </div>
    <div class="mt-2 flex justify-between" aria-hidden="true">
      <span
        v-for="i in 21"
        :key="i"
        class="w-px"
        :class="(i - 1) % 5 ? 'h-1 bg-ink-300' : 'h-2 bg-ink-500'"
      />
    </div>
    <div class="mt-1 flex justify-between text-xs text-ink-500">
      <span>{{ gauge.min }}</span><span>{{ gauge.max }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { useGauge } from '../gauge'
import type { RvGaugeProps } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvLinearGauge' })
const props = withDefaults(defineProps<RvGaugeProps>(), {
  value: 0,
  min: 0,
  max: 100,
  color: 'primary',
})
// Emits
// Constants

// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const gauge = useGauge(props)
// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
