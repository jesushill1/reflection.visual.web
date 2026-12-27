<template>
  <div
    v-bind="gauge.meter"
    class="grid w-full justify-items-center text-ink-800 tabular-nums"
    :class="dense ? 'max-w-40' : 'max-w-64'"
  >
    <svg class="w-full" viewBox="0 0 240 188" aria-hidden="true">
      <g fill="none" stroke-width="11" stroke-linecap="round">
        <path d="M35.13 163 A98 98 0 1 1 204.87 163" stroke="currentColor" class="text-ink-100" />
        <path
          v-if="gauge.ratio"
          d="M35.13 163 A98 98 0 1 1 204.87 163"
          :stroke="gauge.stroke"
          pathLength="1"
          :stroke-dasharray="gauge.ratio + ' 1'"
          class="motion-safe:transition-[stroke-dasharray]"
        />
      </g>
      <g v-for="i in 41" :key="i" :transform="'rotate(' + ((i - 1) * 6 - 120) + ' 120 114)'">
        <line
          x1="120"
          x2="120"
          y1="27"
          :y2="(i - 1) % 5 ? 31 : 35"
          stroke="currentColor"
          :class="(i - 1) % 5 ? 'text-ink-300' : 'text-ink-500'"
          stroke-width="1.6"
        />
      </g>
      <g v-for="i in 5" :key="i" :transform="'rotate(' + ((i - 1) * 60 - 120) + ' 120 114)'">
        <text
          x="120"
          y="52"
          :transform="'rotate(' + (120 - (i - 1) * 60) + ' 120 48)'"
          text-anchor="middle"
          class="fill-ink-500 text-[12px] font-semibold"
        >
          {{ Number((gauge.min + ((gauge.max - gauge.min) * (i - 1)) / 4).toFixed(2)) }}
        </text>
      </g>
      <path
        v-if="gauge.target !== undefined"
        d="M120 6 V26"
        stroke="currentColor"
        stroke-width="3"
        :transform="'rotate(' + (240 * gauge.target - 120) + ' 120 114)'"
      />
      <g
        class="origin-[120px_114px] motion-safe:transition-transform motion-safe:duration-300"
        :style="{ transform: 'rotate(' + (gauge.ratio * 240 - 120) + 'deg)' }"
      >
        <path d="M119 64 Q120 59 121 64 L125 114 H115 Z" :fill="gauge.stroke" />
        <circle cx="120" cy="114" r="9" :fill="gauge.stroke" />
        <circle cx="120" cy="114" r="3.5" fill="white" />
      </g>
      <text x="120" y="173" text-anchor="middle" class="fill-current text-[30px] font-bold">
        {{ gauge.value }}
        <tspan class="fill-ink-500 text-[14px] font-semibold" dx="3">{{ unit }}</tspan>
      </text>
    </svg>
    <span v-if="label" class="text-xs font-medium text-ink-500">{{ label }}</span>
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
defineOptions({ name: 'RvRadialGauge' })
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
