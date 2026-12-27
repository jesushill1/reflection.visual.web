<template>
  <dl
    class="inline-grid w-44 max-w-full min-w-0 grid-cols-1 rounded-[var(--rv-control-radius,6px)] border bg-white shadow-xs"
    :class="[
      parameter ? 'border-blue-600' : 'border-ink-300',
      dense ? 'px-2.5 py-1' : 'gap-1 px-4 py-2',
    ]"
  >
    <dt
      class="truncate text-left font-medium text-ink-700"
      :class="dense ? 'text-xs' : 'text-sm'"
      :title="signal"
    >
      {{ signal }}
    </dt>
    <dd
      class="truncate text-right font-semibold tabular-nums"
      :class="[parameter ? 'text-blue-700' : 'text-[#006400]', dense ? 'text-sm' : 'text-lg']"
      :title="reading"
    >
      {{ reading }}
    </dd>
  </dl>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import type { RvSignalProps } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSignalReadout' })
const props = defineProps<RvSignalProps & { parameter?: boolean }>()
// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const reading = computed(() => {
  const { value, unit } = props
  if (value == null || value === '' || (typeof value === 'number' && !Number.isFinite(value)))
    return '—'
  return unit ? value + ' ' + unit : String(value)
})
// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
