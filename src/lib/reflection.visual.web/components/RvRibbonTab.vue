<template>
  <div
    v-show="active"
    ref="bar"
    class="rv-ribbon-row flex min-w-0 items-center px-1"
    :class="ribbon.classic.value ? 'h-[var(--rv-ribbon-height)]' : 'h-[var(--rv-ribbon-line)]'"
  >
    <template v-if="active">
      <div
        ref="track"
        class="flex h-full min-w-0 flex-1 items-center overflow-x-auto overflow-y-hidden [scrollbar-width:none]"
        :class="{ 'rv-tight': tight }"
      >
        <slot />
      </div>
      <button
        v-if="hasOverflow"
        type="button"
        class="mx-0.5 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-ink-100 focus-visible:outline-primary-600"
        :title="ribbon.labels.value.more"
        :aria-label="ribbon.labels.value.more"
        :aria-expanded="open"
        @pointerdown="remember"
        @click="toggle"
      >
        <RvIcon name="three-dots" />
      </button>
      <div
        ref="more"
        popover="auto"
        class="fixed inset-auto m-0 max-h-[70dvh] max-w-[95vw] min-w-44 overflow-auto rounded-lg border border-ink-200 bg-white p-1 text-sm text-ink-700 shadow-xl"
      ></div>
    </template>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  shallowReactive,
  watch,
} from 'vue'
import RvIcon from './RvIcon.vue'
import {
  ribbonKey,
  contextKey,
  rowKey,
  useRibbonPopup,
  type RibbonGroup,
  type Scale,
} from './ribbon'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbonTab' })
const props = defineProps<{ name: string; label: string; icon?: string; disabled?: boolean }>()
// Emits

// Constants
// Stores
// Refs
const ribbon = inject(ribbonKey)!
const context = inject(contextKey, undefined)
const groups = shallowReactive<RibbonGroup[]>([])
const bar = ref<HTMLElement>(),
  track = ref<HTMLElement>(),
  more = ref<HTMLElement>()
const { open, remember, toggle } = useRibbonPopup(more)
const tight = ref(false)
let revision = 0

// Functions
//==============================================================================
// Helpers
// Computed
const active = computed(() => ribbon.active.value === props.name)
const item = computed(() => ({
  element: bar.value,
  value: props.name,
  label: props.label,
  disabled: props.disabled,
  icon: props.icon,
  badge: context?.label,
  accent: context?.color,
}))
const hasOverflow = computed(() => groups.some((g) => g.scale.value === 4))
provide(rowKey, { groups, more, measure })
// Methods
function measure() {
  const job = ++revision
  nextTick(() => {
    if (job === revision) void fit(job)
  })
}
// Measure the actual slotted controls. Never move a second copy of an input into a popup.
async function fit(job: number) {
  const el = track.value
  if (!el?.clientWidth) return
  if (more.value?.matches(':popover-open')) more.value.hidePopover()
  const order = groups
    .slice()
    .reverse()
    .sort((a, b) => a.props.priority - b.props.priority)
  tight.value = false
  for (const g of order) g.scale.value = g.props.overflow === 'always' ? 4 : 0
  await nextTick()
  const done = () => job !== revision || el.scrollWidth <= el.clientWidth
  if (done()) return
  tight.value = true
  await nextTick()
  const steps: Scale[] = ribbon.classic.value ? [1, 2, 3, 4] : [2, 4]
  for (const step of steps) {
    for (const g of order) {
      if (done()) return
      if (
        g.scale.value === 4 ||
        (step === 3 && !g.props.collapsible) ||
        (step === 4 && g.props.overflow === 'never')
      )
        continue
      const before = el.scrollWidth
      const old = g.scale.value
      g.scale.value = step
      await nextTick()
      if (job !== revision) return
      // A long group name or a horizontal medium button may be wider than its original.
      if (step !== 4 && el.scrollWidth >= before) {
        g.scale.value = old
        await nextTick()
      }
    }
  }
}
// Event Handlers

// Lifecycle Hooks
//==============================================================================
onMounted(() => {
  // Inserts and hot updates can mount tabs in a different order from the template.
  const index = ribbon.tabs.findIndex((entry) => {
    const other = entry.value.element
    return (
      other &&
      bar.value &&
      bar.value.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING
    )
  })
  ribbon.tabs.splice(index < 0 ? ribbon.tabs.length : index, 0, item)
})
onBeforeUnmount(() => {
  revision++
  const i = ribbon.tabs.indexOf(item)
  if (i >= 0) ribbon.tabs.splice(i, 1)
})
// Watchers
//==============================================================================
watch(
  bar,
  (el, _, cleanup) => {
    if (!el) return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    document.fonts?.addEventListener('loadingdone', measure)
    cleanup(() => {
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', measure)
    })
    measure()
  },
  { flush: 'post' },
)
watch([() => groups.length, ribbon.classic], measure)
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
