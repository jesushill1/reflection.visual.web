<template>
  <span
    ref="anchor"
    class="inline-flex"
    @click="!contextMenu && toggle()"
    @pointerdown="recordOpen"
    @contextmenu="context"
    @keydown.shift.f10.prevent="show()"
    @keydown.down.prevent="show()"
  >
    <slot name="trigger" :open="open"
      ><RvButton
        variant="outline"
        :avatar="avatar"
        :icon="icon"
        :dense="dense"
        :label="label"
        :disable="disable"
        :aria-expanded="open"
        aria-haspopup="menu"
        icon-right="chevron-down"
    /></slot>
  </span>
  <div
    ref="popup"
    popover="auto"
    class="fixed inset-auto m-0 max-h-[min(70dvh,360px)] max-w-[95vw] overflow-auto rounded-lg bg-white shadow-xl"
    @toggle="sync"
    @keydown.esc.prevent="hide()"
    @keydown.tab="hide(false)"
  >
    <RvMenu ref="menu" :label="label" :items="items" :dense="dense" @select="pick" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, onBeforeUnmount } from 'vue'
import RvMenu from './RvMenu.vue'
import RvButton from './RvButton.vue'
import type { RvMenuItem } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvPopupMenu' })
const props = withDefaults(
  defineProps<{
    items: RvMenuItem[]
    label?: string
    avatar?: string
    icon?: string
    dense?: boolean
    disable?: boolean
    contextMenu?: boolean
  }>(),
  { label: 'Menu' },
)

// Emits
const emit = defineEmits<{ select: [value: string, item: RvMenuItem]; show: []; hide: [] }>()

// Constants
// Stores
// Refs
const anchor = ref<HTMLElement>(),
  popup = ref<HTMLElement>(),
  menu = ref<InstanceType<typeof RvMenu>>()
const open = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
function show(event?: MouseEvent) {
  const el = popup.value,
    rect = anchor.value?.getBoundingClientRect()
  if (!el || !rect || props.disable) return
  el.showPopover()
  open.value = true
  const x = event?.clientX ?? rect.left,
    y = event?.clientY ?? rect.bottom + 5
  el.style.left = Math.max(4, Math.min(x, window.innerWidth - el.offsetWidth - 10)) + 'px'
  el.style.top =
    Math.max(
      4,
      y + el.offsetHeight > window.innerHeight - 8
        ? (event?.clientY ?? rect.top) - el.offsetHeight - 5
        : y,
    ) + 'px'
  menu.value?.focus()
}
function hide(restore = true) {
  popup.value?.hidePopover()
  open.value = false
  if (restore) anchor.value?.querySelector<HTMLElement>('button,[tabindex]')?.focus()
}
function recordOpen() {
  wasOpen = open.value
}
let wasOpen = false
function toggle() {
  if (open.value || wasOpen) hide()
  else show()
  wasOpen = false
}
function onMove(e: Event) {
  if (e.target !== popup.value) hide(false)
}
function cleanup() {
  window.removeEventListener('scroll', onMove, true)
  window.removeEventListener('resize', onMove)
}
defineExpose({ show, hide, toggle })

// Event Handlers
function context(e: MouseEvent) {
  if (props.contextMenu) {
    e.preventDefault()
    show(e)
  }
}
function pick(value: string, item: RvMenuItem) {
  hide()
  emit('select', value, item)
}
function sync() {
  open.value = !!popup.value?.matches(':popover-open')
  if (open.value) {
    window.addEventListener('scroll', onMove, true)
    window.addEventListener('resize', onMove)
    emit('show')
  } else {
    cleanup()
    emit('hide')
  }
}

// Lifecycle Hooks
//==============================================================================
onBeforeUnmount(cleanup)

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
