<template>
  <div
    v-show="scale !== 4"
    :data-overflow="scale === 4 || undefined"
    class="rv-ribbon-group flex shrink-0 items-center border-ink-200 px-2"
  >
    <button
      v-if="scale === 3"
      type="button"
      class="flex cursor-pointer flex-col items-center gap-1 rounded-md px-2 py-1 text-sm hover:bg-ink-100 focus-visible:outline-primary-600"
      :aria-expanded="open"
      @pointerdown="remember"
      @click="toggle"
    >
      <RvIcon :name="icon" size="lg" class="text-primary-600" />
      <span>{{ label }} <RvIcon name="chevron-down" size="sm" /></span>
    </button>
    <Teleport :to="row.more.value" :disabled="scale !== 4 || !row.more.value">
      <div
        ref="content"
        role="group"
        :aria-label="label"
        :popover="scale === 3 ? 'auto' : undefined"
        :class="
          scale === 3
            ? 'fixed inset-auto m-0 max-h-[70dvh] max-w-[95vw] overflow-auto rounded-lg border border-ink-200 bg-white p-2 text-sm text-ink-700 shadow-xl'
            : scale === 4
              ? 'border-b border-ink-200 p-1 last:border-0'
              : ''
        "
      >
        <div
          class="flex items-center gap-0.5"
          :class="
            scale >= 3
              ? 'flex-wrap'
              : ribbon.classic.value
                ? 'h-[calc(var(--rv-ribbon-height)-1.25rem)] justify-center'
                : ''
          "
        >
          <slot />
        </div>
        <div
          v-if="ribbon.classic.value || scale >= 3"
          class="text-center text-xs leading-4 whitespace-nowrap text-ink-500"
        >
          {{ label }}
        </div>
      </div>
    </Teleport>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { inject, provide, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { rowKey, scaleKey, ribbonKey, useRibbonPopup, type Scale } from './ribbon'
import type { RvRibbonOverflow } from '../types'
import RvIcon from './RvIcon.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbonGroup' })
const props = withDefaults(
  defineProps<{
    label: string
    icon?: string
    priority?: number
    collapsible?: boolean
    overflow?: RvRibbonOverflow
  }>(),
  { priority: 0, collapsible: true, overflow: 'auto', icon: 'collection' },
)
// Emits

// Constants
// Stores
// Refs
const row = inject(rowKey)!
const ribbon = inject(ribbonKey)!
const scale = ref<Scale>(0)
const content = ref<HTMLElement>()
const { open, remember, toggle } = useRibbonPopup(content)
const group = { props, scale }
provide(scaleKey, scale)

// Functions
//==============================================================================
// Helpers
// Computed

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================
onMounted(() => row.groups.push(group))
onBeforeUnmount(() => {
  const i = row.groups.indexOf(group)
  if (i >= 0) row.groups.splice(i, 1)
})
// Watchers
//==============================================================================
watch(props, row.measure)
</script>
<style lang="css"></style>
<style lang="css" scoped>
.rv-tight .rv-ribbon-group {
  padding-inline: 0.1875rem;
}
.rv-ribbon-group:not([data-overflow]) ~ .rv-ribbon-group {
  border-inline-start-width: 1px;
}
</style>
