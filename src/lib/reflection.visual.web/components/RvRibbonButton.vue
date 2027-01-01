<template>
  <div
    class="inline-flex shrink-0 items-stretch"
    :role="split ? 'group' : undefined"
    :aria-label="split ? label : undefined"
  >
    <RvButton
      v-if="!items?.length || split"
      v-bind="$attrs"
      dense
      variant="ghost"
      :class="[classes, split && 'rounded-r-none!']"
      :disabled="disabled"
      :label="small ? undefined : label"
      :title="label"
      :aria-label="label"
      :aria-pressed="toggle ? pressed : undefined"
      @click="click"
    >
      <template #leading
        ><RvIcon
          v-if="icon"
          :name="icon"
          :class="large ? 'text-[1.625rem]!' : ''"
          :style="color ? { color: 'var(--color-' + color + ')' } : undefined"
      /></template>
    </RvButton>
    <RvPopupMenu
      v-if="items?.length"
      :label="label"
      :items="items"
      :disable="disabled"
      dense
      @select="pick"
    >
      <template #trigger="{ open }">
        <RvButton
          v-bind="split ? {} : $attrs"
          dense
          variant="ghost"
          :disabled="disabled"
          :class="split ? 'h-full rounded-l-none! border-l-ink-200! px-1!' : classes"
          :title="label"
          :aria-label="split ? menuLabel + ' · ' + label : label"
          aria-haspopup="menu"
          :aria-expanded="open"
        >
          <template #leading
            ><RvIcon
              v-if="icon && !split"
              :name="icon"
              :class="large ? 'text-[1.625rem]!' : ''"
              :style="color ? { color: 'var(--color-' + color + ')' } : undefined"
          /></template>
          <template v-if="!split && !small">{{ label }}</template>
          <RvIcon name="chevron-down" class="ml-0.5 text-[0.68rem]!" />
        </RvButton>
      </template>
    </RvPopupMenu>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, inject, ref, watch, onBeforeUnmount, onMounted } from 'vue'
import RvButton from './RvButton.vue'
import RvIcon from './RvIcon.vue'
import RvPopupMenu from './RvPopupMenu.vue'
import type { RvMenuItem, RvSize } from '../types'
import type { RvTone } from '../theme'
import { ribbonKey, rowKey, scaleKey, smallKey } from './ribbon'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRibbonButton', inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    label: string
    icon?: string
    color?: RvTone
    size?: RvSize
    minSize?: RvSize
    disabled?: boolean
    toggle?: boolean
    items?: RvMenuItem[]
    split?: boolean
    menuLabel?: string
  }>(),
  { size: 'md', minSize: 'sm', menuLabel: 'More' },
)
const pressed = defineModel<boolean>({ default: false })
// Emits
const emit = defineEmits<{
  click: [event: MouseEvent]
  select: [value: string, item: RvMenuItem]
}>()
// Constants
// Stores
// Refs
const ribbon = inject(ribbonKey)!
const row = inject(rowKey, undefined)
const quick = inject(smallKey, false)
const scale = inject(scaleKey, ref(0))

// Functions
//==============================================================================
// Helpers
// Computed
const small = computed(
  () =>
    !!props.icon && (quick || props.size === 'sm' || (scale.value === 2 && props.minSize === 'sm')),
)
const large = computed(
  () =>
    !quick &&
    props.size === 'lg' &&
    ribbon.classic.value &&
    (scale.value === 0 || (scale.value < 3 && props.minSize === 'lg')),
)
const classes = computed(() => [
  'font-medium! focus-visible:-outline-offset-2!',
  large.value
    ? 'h-[calc(var(--rv-ribbon-height)-1.5rem)] flex-col gap-1! px-2!'
    : small.value
      ? 'gap-0! px-1.5!'
      : 'gap-1.5! px-2!',
  props.toggle && pressed.value && 'bg-primary-100! text-primary-700!',
])
// Methods
function click(e: MouseEvent) {
  if (props.toggle) pressed.value = !pressed.value
  emit('click', e)
  ribbon.finish()
}
function pick(value: string, item: RvMenuItem) {
  emit('select', value, item)
  ribbon.finish()
}
// Event Handlers

// Lifecycle Hooks
//==============================================================================
onMounted(() => row?.measure())
onBeforeUnmount(() => row?.measure())
// Watchers
//==============================================================================
watch(
  [
    () => props.label,
    () => props.size,
    () => props.minSize,
    () => props.icon,
    () => props.split,
    () => props.items?.length,
  ],
  () => row?.measure(),
)
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
