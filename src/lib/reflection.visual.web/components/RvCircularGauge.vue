<template>
  <div
    v-bind="gauge.meter"
    class="relative grid aspect-square w-full place-items-center text-ink-800"
    :class="dense ? 'max-w-28' : 'max-w-48'"
  >
    <svg viewBox="0 0 160 160" class="w-full" aria-hidden="true" fill="none" stroke-width="12">
      <circle cx="80" cy="80" r="70" stroke="currentColor" class="text-ink-100" />
      <circle
        v-if="gauge.ratio"
        cx="80"
        cy="80"
        r="70"
        :stroke="gauge.stroke"
        pathLength="1"
        :stroke-dasharray="gauge.ratio + ' 1'"
        stroke-linecap="round"
        transform="rotate(-90 80 80)"
        class="motion-safe:transition-[stroke-dasharray] motion-safe:duration-300"
      />
      <path
        v-if="gauge.target !== undefined"
        d="M80 1 V19"
        stroke="currentColor"
        stroke-width="3"
        :transform="'rotate(' + 360 * gauge.target + ' 80 80)'"
      />
    </svg>
    <div class="absolute grid w-3/4 gap-0.5 text-center">
      <span class="font-bold tabular-nums" :class="dense ? 'text-xl' : 'text-3xl'"
        >{{ gauge.value
        }}<span class="ml-0.5 text-sm font-semibold text-ink-500">{{ unit }}</span></span
      >
      <span v-if="label" class="truncate text-xs font-medium text-ink-500">{{ label }}</span>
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
defineOptions({ name: 'RvCircularGauge' })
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
