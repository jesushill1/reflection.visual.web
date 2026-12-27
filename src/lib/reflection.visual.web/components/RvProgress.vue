<template>
  <div
    class="inline-flex items-center gap-3 text-sm"
    :class="circular ? 'relative' : 'w-full'"
    role="progressbar"
    :aria-valuenow="indeterminate ? undefined : percent"
    :aria-label="label"
  >
    <svg
      v-if="circular"
      viewBox="0 0 40 40"
      class="-rotate-90"
      :class="[dense ? 'size-10' : 'size-16', indeterminate ? 'animate-spin' : '']"
      fill="none"
      stroke-width="3.5"
    >
      <circle cx="20" cy="20" r="17" stroke="currentColor" class="text-ink-100" />
      <circle
        cx="20"
        cy="20"
        r="17"
        pathLength="100"
        :stroke="toneStyle(color).backgroundColor"
        :stroke-dasharray="(indeterminate ? 35 : percent) + ' 100'"
        stroke-linecap="round"
      />
    </svg>
    <div
      v-else
      class="flex-1 overflow-hidden rounded-full bg-ink-100"
      :class="dense ? 'h-1' : 'h-2'"
    >
      <div
        class="h-full rounded-full transition-[width]"
        :class="{ 'animate-pulse': indeterminate }"
        :style="{ ...toneStyle(color), width: (indeterminate ? 100 : percent) + '%' }"
      />
    </div>
    <span
      v-if="showValue && !indeterminate"
      :class="[
        circular ? 'absolute inset-0 grid place-items-center' : '',
        dense ? 'text-[10px]' : 'text-xs',
      ]"
      >{{ percent }}%</span
    >
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import { toneStyle, type RvTone } from '../theme'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvProgress' })
const props = withDefaults(
  defineProps<{
    value?: number
    color?: RvTone
    label?: string
    showValue?: boolean
    circular?: boolean
    dense?: boolean
    indeterminate?: boolean
  }>(),
  { value: 0, color: 'primary' },
)

// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const percent = computed(() => Math.min(100, Math.max(0, Math.round(props.value * 100))))

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
