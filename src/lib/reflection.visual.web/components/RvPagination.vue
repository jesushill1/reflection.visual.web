<template>
  <nav
    :class="dense ? '[&_button]:size-6! text-xs!' : ''"
    :aria-label="label"
    class="inline-flex items-center gap-1 text-sm"
  >
    <button
      type="button"
      :disabled="disable || model <= 1"
      class="size-8 rounded-md hover:bg-ink-100 disabled:opacity-35"
      :aria-label="previousLabel"
      @click="set(model - 1)"
    >
      <i class="bi bi-chevron-left text-xs" aria-hidden="true" />
    </button>
    <button
      v-for="n in pages"
      :key="n"
      type="button"
      :disabled="disable"
      :aria-current="n === model ? 'page' : undefined"
      class="size-8 rounded-md font-semibold disabled:opacity-50"
      :class="
        n === model ? 'bg-primary-600 text-[color:var(--on-primary,white)]' : 'hover:bg-ink-100'
      "
      @click="set(n)"
    >
      {{ n }}
    </button>
    <button
      type="button"
      :disabled="disable || model >= max"
      class="size-8 rounded-md hover:bg-ink-100 disabled:opacity-35"
      :aria-label="nextLabel"
      @click="set(model + 1)"
    >
      <i class="bi bi-chevron-right text-xs" aria-hidden="true" />
    </button>
  </nav>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvPagination' })
const props = withDefaults(
  defineProps<{
    dense?: boolean
    max: number
    maxPages?: number
    disable?: boolean
    label?: string
    previousLabel?: string
    nextLabel?: string
  }>(),
  { maxPages: 5, label: 'Pagination', previousLabel: 'Previous', nextLabel: 'Next' },
)
const model = defineModel<number>({ default: 1 })

// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const pages = computed(() => {
  const count = Math.min(props.max, props.maxPages)
  const start = Math.max(1, Math.min(props.max - count + 1, model.value - Math.floor(count / 2)))
  return Array.from({ length: count }, (_, index) => start + index)
})

// Methods
function set(n: number) {
  model.value = Math.max(1, Math.min(props.max, Math.round(n)))
}
defineExpose({ set, setBy: (delta: number) => set(model.value + delta) })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
