<template>
  <div
    ref="root"
    class="rv-ribbon w-full min-w-0 rounded-lg border border-ink-200 bg-white text-sm text-ink-800"
    :class="{ 'rv-ribbon--dense': dense }"
    @keydown="onKey"
  >
    <RvTabs
      :group="id"
      :items="items"
      :model-value="active"
      :variant="variant"
      dense
      :aria-label="ariaLabel"
      :dropdown-label="labels.tabs"
      class="rounded-t-lg bg-ink-50 px-1"
      :class="[
        variant === 'line' && 'inset-shadow-[0_-1px_0_var(--color-ink-300)]',
        !dense && (variant === 'line' ? 'pt-1' : 'py-0.5'),
      ]"
      @change="select"
    >
      <template v-if="$slots.start" #start><slot name="start" /></template>
      <template #end>
        <slot name="end" />
        <RvPopupMenu dense :items="modeItems" :label="labels.mode" @select="setMode">
          <template #trigger="{ open }">
            <RvButton
              dense
              variant="ghost"
              class="rv-ribbon-mode gap-1! px-1.5! font-medium!"
              :aria-label="labels.mode + ': ' + labels[mode]"
              :aria-expanded="open"
              aria-haspopup="menu"
              icon-right="chevron-down"
            >
              <span class="rv-mode-name">{{ labels[mode] }}</span>
            </RvButton>
          </template>
        </RvPopupMenu>
      </template>
    </RvTabs>
    <div
      ref="panel"
      :id="panelId(id, active)"
      :popover="collapsed ? 'auto' : undefined"
      role="tabpanel"
      tabindex="0"
      :aria-labelledby="active ? tabId(id, active) : undefined"
      class="min-w-0 focus-visible:outline-primary-600"
      :class="[
        classic ? 'rv-classic' : 'rv-simplified',
        collapsed &&
          'fixed inset-auto m-0 max-w-[calc(100vw-8px)] rounded-lg border border-ink-200 bg-white shadow-xl',
      ]"
      :style="
        accent
          ? {
              boxShadow: `inset 0 ${variant === 'line' ? -2 : 2}px var(--color-${accent}), var(--tw-shadow, 0 0 #0000)`,
            }
          : undefined
      "
    >
      <slot :mode="mode" :classic="classic" />
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import {
  computed,
  nextTick,
  provide,
  ref,
  shallowReactive,
  useId,
  watch,
  type ComputedRef,
} from 'vue'
import RvButton from './RvButton.vue'
import RvPopupMenu from './RvPopupMenu.vue'
import RvTabs from './RvTabs.vue'
import { ribbonKey, showRibbonPopup, useRibbonPopup, type RibbonTab } from './ribbon'
import { panelId, tabId } from './tabIds'
import type { RvRibbonLabels, RvRibbonMode } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbon' })
const props = withDefaults(
  defineProps<{
    dense?: boolean
    variant?: 'underline' | 'line'
    ariaLabel?: string
    labels?: Partial<RvRibbonLabels>
  }>(),
  { ariaLabel: 'Ribbon', variant: 'underline' },
)
const model = defineModel<string>({ default: '' })
const mode = defineModel<RvRibbonMode>('mode', { default: 'simplified' })
// Emits
const emit = defineEmits<{ change: [value: string] }>()
// Constants
// Stores
// Refs
const id = useId()
const tabs = shallowReactive<ComputedRef<RibbonTab>[]>([])
const root = ref<HTMLElement>()
const panel = ref<HTMLElement>()
useRibbonPopup(panel)
const expanded = ref<Exclude<RvRibbonMode, 'collapsed'>>('simplified')
const previous = ref('')

// Functions
//==============================================================================
// Helpers
// Computed
const labels = computed(() => ({
  classic: 'Classic',
  simplified: 'Simplified',
  collapsed: 'Collapsed',
  mode: 'Ribbon layout',
  tabs: 'All tabs',
  more: 'More commands',
  ...props.labels,
}))
const modes: RvRibbonMode[] = ['classic', 'simplified', 'collapsed']
const modeItems = computed(() =>
  modes.map((value) => ({
    value,
    label: labels.value[value],
    icon: mode.value === value ? 'check-lg' : undefined,
  })),
)
const items = computed(() => tabs.map((t) => t.value))
const enabled = computed(() => items.value.filter((t) => !t.disabled))
const selected = computed(
  () =>
    enabled.value.find((t) => t.value === model.value) ??
    enabled.value.find((t) => t.value === previous.value) ??
    enabled.value[0],
)
const active = computed(() => selected.value?.value ?? '')
const accent = computed(() => selected.value?.accent)
const collapsed = computed(() => mode.value === 'collapsed')
const classic = computed(() => expanded.value === 'classic')
provide(ribbonKey, { active, classic, tabs, labels, finish })
// Methods
function setMode(value: string) {
  if (modes.includes(value as RvRibbonMode)) mode.value = value as RvRibbonMode
}
function toggle() {
  mode.value = collapsed.value ? expanded.value : 'collapsed'
}
function finish() {
  const el = panel.value
  if (!el) return
  const restore = el.contains(document.activeElement)
  el.querySelectorAll<HTMLElement>(':popover-open').forEach((p) => p.hidePopover())
  if (el.matches(':popover-open')) {
    el.hidePopover()
    if (restore) document.getElementById(tabId(id, active.value))?.focus({ preventScroll: true })
  }
}
async function select(value: string) {
  model.value = value
  emit('change', value)
  await nextTick()
  if (collapsed.value && panel.value && root.value) {
    showRibbonPopup(panel.value, root.value, true)
    panel.value.focus({ preventScroll: true })
  }
}
function onKey(e: KeyboardEvent) {
  if (e.ctrlKey && e.key === 'F1') {
    e.preventDefault()
    toggle()
    nextTick(() => document.getElementById(tabId(id, active.value))?.focus({ preventScroll: true }))
  }
}
defineExpose({ toggle, close: finish })
// Event Handlers

// Lifecycle Hooks
//==============================================================================
// Watchers
//==============================================================================
watch(
  mode,
  (value) => {
    finish()
    if (value !== 'collapsed') {
      if (panel.value) {
        panel.value.style.width = ''
        panel.value.style.top = ''
        panel.value.style.left = ''
      }
      expanded.value = value
    }
  },
  { immediate: true, flush: 'sync' },
)
watch(
  [selected, model],
  ([item]) => {
    if (!item) return
    if (!item.accent) previous.value = item.value
    if (model.value !== item.value) model.value = item.value
  },
  { flush: 'post' },
)
</script>
<style lang="css"></style>
<style lang="css" scoped>
.rv-ribbon {
  container-type: inline-size;
  --rv-ribbon-height: 5.5rem;
  --rv-ribbon-line: 2.5rem;
}
.rv-ribbon--dense {
  --rv-ribbon-height: 4.875rem;
  --rv-ribbon-line: 2.125rem;
}
@container (max-width:25rem) {
  .rv-mode-name {
    display: none;
  }
}
</style>
