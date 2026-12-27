<template>
  <div
    ref="root"
    class="flex h-full w-full overflow-hidden rounded-md border border-ink-200"
    :class="horizontal ? 'flex-col' : ''"
  >
    <div class="min-h-0 min-w-0 overflow-auto" :style="{ flex: '0 0 calc(' + ratio + '% - 4px)' }">
      <slot name="before" />
    </div>
    <div
      role="separator"
      :aria-orientation="horizontal ? 'horizontal' : 'vertical'"
      :aria-valuenow="ratio"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :tabindex="disable ? -1 : 0"
      class="grid shrink-0 touch-none place-items-center bg-ink-100 select-none hover:bg-primary-100 focus-visible:bg-primary-100"
      :class="horizontal ? 'h-2 cursor-row-resize' : 'w-2 cursor-col-resize'"
      @pointerdown="start"
      @pointermove="move"
      @keydown="onKey"
    >
      <span class="rounded bg-ink-400" :class="horizontal ? 'h-0.5 w-5' : 'h-5 w-0.5'" />
    </div>
    <div class="min-h-0 min-w-0 flex-1 overflow-auto"><slot name="after" /></div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, computed } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSplit' })
const props = withDefaults(
  defineProps<{ horizontal?: boolean; disable?: boolean; min?: number; max?: number }>(),
  { min: 10, max: 90 },
)
const model = defineModel<number>({ default: 50 })

// Emits
// Constants
// Stores
// Refs
const root = ref<HTMLElement>()

// Functions
//==============================================================================
// Helpers
function clamp(v: number) {
  return Math.max(props.min, Math.min(props.max, Math.round(v)))
}

// Computed
const ratio = computed(() => clamp(model.value))

// Methods
// Event Handlers
function start(e: PointerEvent) {
  if (!props.disable) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function move(e: PointerEvent) {
  if (props.disable || !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return
  const r = root.value!.getBoundingClientRect()
  model.value = clamp(
    100 * (props.horizontal ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width),
  )
}
function onKey(e: KeyboardEvent) {
  if (props.disable) return
  const keys = props.horizontal ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']
  const i = keys.indexOf(e.key)
  if (i < 0) return
  e.preventDefault()
  model.value = clamp(ratio.value + (i ? 2 : -2))
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
