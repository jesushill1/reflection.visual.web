<template>
  <div class="rv-tabs w-full">
    <div
      role="tablist"
      :aria-label="ariaLabel"
      class="rv-tabs__list flex max-w-full overflow-x-auto overflow-y-hidden"
      :class="
        variant === 'segmented' ? 'gap-1 rounded-lg bg-ink-100 p-1' : 'border-b border-ink-300'
      "
    >
      <button
        v-for="item in items"
        :id="tabId(item.value)"
        :key="item.value"
        type="button"
        role="tab"
        :aria-selected="modelValue === item.value"
        :aria-controls="$slots.default || item.content ? panelId(item.value) : undefined"
        :tabindex="modelValue === item.value ? 0 : -1"
        :disabled="item.disabled"
        class="rv-tabs__tab shrink-0 cursor-pointer text-sm font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40"
        :class="[
          dense ? 'min-h-7 px-2' : 'min-h-9 px-3',
          variant === 'segmented' ? 'rounded-md' : '-mb-px rounded-t-lg border',
          modelValue === item.value
            ? variant === 'segmented'
              ? 'bg-white text-primary-700 shadow-sm'
              : 'border-ink-300 border-b-white bg-white text-ink-900'
            : variant === 'segmented'
              ? 'text-ink-500 hover:bg-white/70 hover:text-ink-800'
              : 'border-transparent text-ink-500 hover:bg-ink-100/70 hover:text-ink-900',
        ]"
        @click="select(item.value)"
        @keydown="onKeydown($event, item)"
      >
        {{ item.label }}
      </button>
    </div>
    <div
      v-if="activeItem && ($slots.default || activeItem.content)"
      :id="panelId(activeItem.value)"
      role="tabpanel"
      :aria-labelledby="tabId(activeItem.value)"
      class="rv-tabs__panel text-sm leading-6 text-ink-600 outline-none"
      :class="variant === 'segmented' ? 'pt-5' : 'rounded-b-lg bg-ink-50 px-5 py-5'"
      tabindex="0"
    >
      <slot :value="activeItem.value" :item="activeItem">{{ activeItem.content }}</slot>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, nextTick, useId } from 'vue'
import type { RvTabItem } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTabs' })

const props = withDefaults(
  defineProps<{
    dense?: boolean
    modelValue: string
    items: RvTabItem[]
    variant?: 'line' | 'segmented'
    ariaLabel?: string
  }>(),
  {
    variant: 'line',
    ariaLabel: 'Tabs',
  },
)

// Emits
const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

// Constants

// Stores
// Refs
const uid = useId().replace(/:/g, '')

// Functions
//==============================================================================
// Helpers
function tabId(value: string) {
  return `rv-tab-${uid}-${value}`
}
function panelId(value: string) {
  return `rv-panel-${uid}-${value}`
}

// Computed
const activeItem = computed(() => props.items.find((item) => item.value === props.modelValue))
const enabledItems = computed(() => props.items.filter((item) => !item.disabled))

// Methods
function select(value: string, moveFocus = false) {
  emit('update:modelValue', value)
  emit('change', value)
  if (moveFocus) nextTick(() => document.getElementById(tabId(value))?.focus())
}

// Event Handlers
function onKeydown(event: KeyboardEvent, item: RvTabItem) {
  const items = enabledItems.value
  const currentIndex = items.findIndex((entry) => entry.value === item.value)
  let nextIndex = currentIndex

  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % items.length
  else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + items.length) % items.length
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = items.length - 1
  else return

  event.preventDefault()
  const nextItem = items[nextIndex]
  if (nextItem) select(nextItem.value, true)
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
