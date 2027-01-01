<template>
  <div class="rv-tabs min-w-0 w-full" :class="{ 'flex items-start': vertical }">
    <div
      class="rv-tabs__bar flex min-h-0 min-w-0"
      :class="
        vertical
          ? ['max-h-full flex-col self-stretch', hasPanel() ? 'max-w-[58%]' : 'max-w-full']
          : ''
      "
    >
      <div
        v-if="$slots.start"
        class="flex shrink-0 items-center justify-center"
        :class="vertical ? 'pb-2' : 'pr-2'"
      >
        <slot name="start" />
      </div>
      <div
        ref="track"
        class="flex min-h-0 min-w-0 grow"
        :class="[
          vertical && 'flex-col',
          variant === 'segmented'
            ? 'rounded-lg bg-ink-100'
            : vertical
              ? 'inset-shadow-[-1px_0_0_var(--color-ink-300)]'
              : 'inset-shadow-[0_-1px_0_var(--color-ink-300)]',
        ]"
      >
        <div
          ref="viewport"
          class="min-h-0 min-w-0 grow"
          :class="[
            vertical ? 'overflow-x-hidden overflow-y-auto' : 'overflow-x-auto overflow-y-hidden',
            showDropdown && '[scrollbar-width:none]',
          ]"
        >
          <div
            ref="list"
            role="tablist"
            :aria-orientation="vertical ? 'vertical' : 'horizontal'"
            :aria-label="ariaLabel"
            class="rv-tabs__list flex p-0"
            :class="vertical ? 'h-max min-h-full flex-col' : 'h-full w-max min-w-full'"
          >
            <button
              v-for="item in items"
              :id="tabId(uid, item.value)"
              :key="item.value"
              type="button"
              role="tab"
              :aria-selected="modelValue === item.value"
              :aria-controls="
                modelValue === item.value && (group || hasPanel())
                  ? panelId(uid, item.value)
                  : undefined
              "
              :tabindex="focusValue === item.value ? 0 : -1"
              :disabled="item.disabled"
              class="rv-tabs__tab inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-600 disabled:cursor-not-allowed disabled:opacity-40"
              :class="[
                dense ? 'min-h-7 px-2' : 'min-h-9 px-3',
                tabClasses(modelValue === item.value),
              ]"
              @click="select(item.value)"
              @keydown="onKeydown($event, item)"
            >
              <RvIcon v-if="item.icon" :name="item.icon" :size="dense ? 'sm' : 'md'" />
              <span :class="vertical ? 'truncate' : ''">{{ item.label }}</span>
              <RvBadge
                v-if="item.badge != null"
                rounded
                :label="item.badge"
                class="shrink-0 px-1.5! py-0.5!"
                :class="{ 'ml-auto': vertical }"
              />
            </button>
          </div>
        </div>
        <div v-if="showDropdown" class="flex shrink-0 items-center justify-center">
          <RvPopupMenu
            :items="menuItems"
            :dense="dense"
            :label="dropdownLabel"
            @select="select($event, true)"
          >
            <template #trigger="{ open }">
              <button
                type="button"
                aria-haspopup="menu"
                :aria-expanded="open"
                :aria-label="dropdownLabel"
                :title="dropdownLabel"
                class="rv-tabs__dropdown inline-flex cursor-pointer items-center justify-center rounded-md text-ink-600 hover:bg-ink-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-600"
                :class="dense ? 'size-7' : 'size-9'"
              >
                <RvIcon name="chevron-down" size="sm" />
              </button>
            </template>
          </RvPopupMenu>
        </div>
      </div>
      <div
        v-if="$slots.end"
        class="flex shrink-0 items-center justify-center"
        :class="vertical ? 'pt-2' : 'pl-2'"
      >
        <slot name="end" />
      </div>
    </div>
    <RvTabPanels
      v-if="activeItem && hasPanel()"
      :model-value="activeItem.value"
      :group="uid"
      class="rv-tabs__panel flex-1"
      :class="
        variant !== 'line'
          ? vertical
            ? 'pl-4'
            : 'pt-5'
          : vertical
            ? 'self-stretch rounded-r-lg bg-ink-50 p-3 sm:p-5'
            : 'rounded-b-lg bg-ink-50 px-5 py-5'
      "
    >
      <RvTabPanel :name="activeItem.value">
        <slot :value="activeItem.value" :item="activeItem">{{ activeItem.content }}</slot>
      </RvTabPanel>
    </RvTabPanels>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, useSlots, watch } from 'vue'
import RvPopupMenu from './RvPopupMenu.vue'
import RvTabPanel from './RvTabPanel.vue'
import RvTabPanels from './RvTabPanels.vue'
import { panelId, tabId } from './tabIds'
import type { RvTabItem } from '../types'
import RvBadge from './RvBadge.vue'
import RvIcon from './RvIcon.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTabs' })

const props = withDefaults(
  defineProps<{
    dense?: boolean
    vertical?: boolean
    modelValue: string
    items: RvTabItem[]
    variant?: 'line' | 'segmented' | 'underline'
    group?: string
    dropdown?: boolean | 'auto'
    dropdownLabel?: string
    ariaLabel?: string
  }>(),
  {
    variant: 'line',
    dropdown: 'auto',
    dropdownLabel: 'All tabs',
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
const localId = useId()
const uid = computed(() => props.group || localId)
const track = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const list = ref<HTMLElement>()
const overflowing = ref(false)
let observer: ResizeObserver | undefined
const slots = useSlots()

// Functions
//==============================================================================
// Helpers
function tabClasses(active: boolean) {
  const inactive = 'text-ink-500 enabled:hover:bg-ink-100/70 enabled:hover:text-ink-900'
  switch (props.variant) {
    case 'segmented':
      return [
        'rounded-lg',
        active
          ? 'bg-white text-primary-700 shadow-sm ring-1 ring-inset ring-ink-200'
          : 'text-ink-500 enabled:hover:bg-white/70 enabled:hover:text-ink-800',
      ]
    case 'underline':
      return [
        props.vertical ? 'border-r-2' : 'border-b-2',
        active ? 'border-primary-600 text-primary-700' : ['border-transparent', inactive],
      ]
    default:
      return [
        props.vertical ? 'rounded-l-lg border border-r-0' : 'rounded-t-lg border border-b-0',
        active ? 'border-ink-300 bg-white text-ink-900' : ['border-transparent', inactive],
      ]
  }
}

// Computed
const activeItem = computed(() => props.items.find((item) => item.value === props.modelValue))
const enabledItems = computed(() => props.items.filter((item) => !item.disabled))
const focusValue = computed(() =>
  activeItem.value && !activeItem.value.disabled
    ? activeItem.value.value
    : enabledItems.value[0]?.value,
)

const showDropdown = computed(
  () =>
    props.items.length > 0 &&
    (props.dropdown === true || (props.dropdown === 'auto' && overflowing.value)),
)
const menuItems = computed(() =>
  props.items.map(({ value, label, disabled, icon, badge }) => ({
    value,
    label: badge == null ? label : `${label} (${badge})`,
    disabled,
    icon: value === props.modelValue ? 'check-lg' : icon,
  })),
)

// Methods
function hasPanel() {
  return !!slots.default || (!props.group && activeItem.value?.content != null)
}

function select(value: string, moveFocus = false) {
  emit('update:modelValue', value)
  emit('change', value)
  if (moveFocus)
    nextTick(() => document.getElementById(tabId(uid.value, value))?.focus({ preventScroll: true }))
}

// Scroll only this strip. Changing the active tab must not scroll the page.
function revealActive() {
  const box = viewport.value
  const tab = list.value?.querySelector<HTMLElement>('[aria-selected="true"]')
  if (!box || !tab) return
  const bounds = box.getBoundingClientRect()
  const item = tab.getBoundingClientRect()
  if (props.vertical) {
    if (item.top < bounds.top) box.scrollTop += item.top - bounds.top
    else if (item.bottom > bounds.bottom) box.scrollTop += item.bottom - bounds.bottom
  } else {
    if (item.left < bounds.left) box.scrollLeft += item.left - bounds.left
    else if (item.right > bounds.right) box.scrollLeft += item.right - bounds.right
  }
}

// Event Handlers
function measure() {
  if (!list.value || !track.value) return
  // Compare with the full track so the trigger never causes its own overflow.
  overflowing.value = props.vertical
    ? list.value.offsetHeight > track.value.clientHeight
    : list.value.offsetWidth > track.value.clientWidth
  revealActive()
}

function onKeydown(event: KeyboardEvent, item: RvTabItem) {
  const items = enabledItems.value
  const currentIndex = items.findIndex((entry) => entry.value === item.value)
  let nextIndex = currentIndex

  if (event.key === (props.vertical ? 'ArrowDown' : 'ArrowRight'))
    nextIndex = (currentIndex + 1) % items.length
  else if (event.key === (props.vertical ? 'ArrowUp' : 'ArrowLeft'))
    nextIndex = (currentIndex - 1 + items.length) % items.length
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = items.length - 1
  else return

  event.preventDefault()
  const nextItem = items[nextIndex]
  if (nextItem) select(nextItem.value, true)
}

// Lifecycle Hooks
//==============================================================================

onMounted(() => {
  if (!track.value || !viewport.value || !list.value) return
  observer = new ResizeObserver(measure)
  observer.observe(track.value)
  observer.observe(viewport.value)
  observer.observe(list.value)
})
onBeforeUnmount(() => observer?.disconnect())

// Watchers
//==============================================================================
watch(() => props.modelValue, revealActive, { flush: 'post' })
watch(() => props.vertical, measure, { flush: 'post' })
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
