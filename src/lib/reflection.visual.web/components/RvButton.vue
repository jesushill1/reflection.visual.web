<template>
  <button
    ref="button"
    :style="color ? toneStyle(color) : undefined"
    :type="type"
    :class="classes"
    :disabled="disabled || disable || loading"
    :aria-busy="loading || undefined"
  >
    <LoaderCircle v-if="loading" class="size-4 shrink-0 animate-spin" aria-hidden="true" />
    <slot v-else name="leading"
      ><RvAvatar v-if="avatar" class="size-5!" size="sm" :src="avatar" /><RvIcon
        v-else-if="icon"
        :name="icon"
    /></slot>
    <span v-if="$slots.default" class="inline-flex items-center">
      <slot>{{ label }}</slot>
    </span>
    <template v-else>{{ label }}</template>
    <slot name="trailing"><RvIcon v-if="iconRight" :name="iconRight" /></slot>
  </button>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { LoaderCircle } from '../icons'
import type { RvButtonVariant, RvSize } from '../types'

import RvIcon from './RvIcon.vue'
import RvAvatar from './RvAvatar.vue'
import { toneStyle, type RvTone } from '../theme'
// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvButton' })

const props = withDefaults(
  defineProps<{
    icon?: string
    iconRight?: string
    avatar?: string
    color?: RvTone
    dense?: boolean
    label?: string
    disable?: boolean
    variant?: RvButtonVariant
    size?: RvSize
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    disabled: false,
    loading: false,
    block: false,
  },
)

// Emits
// Constants
const variantClasses: Record<RvButtonVariant, string> = {
  primary:
    'border-transparent bg-[var(--rv-primary,var(--color-primary-600))] text-[color:var(--on-primary,white)] shadow-xs hover:bg-[var(--rv-primary-hover,var(--color-primary-700))] active:brightness-90',
  secondary:
    'border-ink-200 bg-ink-100 text-ink-800 hover:border-ink-300 hover:bg-ink-200 active:bg-ink-200',
  outline:
    'border-ink-300 bg-white text-ink-700 shadow-sm hover:border-primary-500 hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100',
  ghost:
    'border-transparent bg-transparent text-ink-600 hover:bg-ink-100 hover:text-ink-900 active:bg-ink-200',
  danger:
    'border-red-600 bg-red-600 text-white shadow-sm hover:border-red-700 hover:bg-red-700 active:bg-red-700',
}
const sizeClasses: Record<RvSize, string> = {
  sm: 'min-h-9 gap-1.5 px-3 text-sm',
  md: 'min-h-10 gap-2 px-4 text-sm',
  lg: 'min-h-12 gap-2.5 px-5 text-base',
}

// Stores
// Refs
const button = ref<HTMLButtonElement>()

// Functions
//==============================================================================
// Helpers
// Computed
const classes = computed(() => [
  'rv-btn',
  `rv-btn--${props.variant}`,
  `rv-btn--${props.size}`,
  'relative rounded-[var(--rv-control-radius,6px)] inline-flex cursor-pointer items-center justify-center border font-semibold whitespace-nowrap transition-colors duration-150 ease-out select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rv-focus,var(--color-primary-500))] disabled:cursor-not-allowed disabled:opacity-50',
  variantClasses[props.variant],
  props.dense ? 'min-h-7 gap-1.5 px-2.5 text-sm' : sizeClasses[props.size],
  props.color ? 'hover:brightness-95' : '',
  props.block ? 'w-full' : '',
])

// Methods
defineExpose({ click: () => button.value?.click(), focus: () => button.value?.focus() })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
