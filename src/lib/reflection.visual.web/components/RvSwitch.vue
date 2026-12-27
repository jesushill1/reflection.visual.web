<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :disabled="disabled || disable"
    :class="dense ? 'min-h-6' : 'min-h-8'"
    class="rv-switch group flex cursor-pointer items-center gap-3 rounded-md text-left transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
    @click="toggle"
  >
    <span :class="trackClass" aria-hidden="true">
      <span :class="thumbClass" />
    </span>
    <span v-if="label || description || $slots.default" class="min-w-0">
      <span class="block text-sm font-medium text-ink-800 group-hover:text-ink-900"
        ><slot>{{ label }}</slot></span
      >
      <span v-if="description" class="mt-0.5 block text-xs leading-5 text-ink-500">{{
        description
      }}</span>
    </span>
  </button>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSwitch' })

const props = withDefaults(
  defineProps<{
    dense?: boolean
    modelValue?: boolean
    label?: string
    description?: string
    disabled?: boolean
    disable?: boolean
    size?: 'sm' | 'md'
  }>(),
  {
    modelValue: false,
    disabled: false,
    size: 'md',
  },
)

// Emits
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

// Constants

// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const trackClass = computed(() => [
  'relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200',
  props.dense || props.size === 'sm' ? 'h-5 w-9 p-[3px]' : 'h-6 w-11 p-[3px]',
  props.modelValue
    ? 'justify-end border-primary-600 bg-primary-600'
    : 'justify-start border-ink-400 bg-white',
])
const thumbClass = computed(() => [
  'block rounded-full shadow-xs transition-transform duration-200',
  props.dense || props.size === 'sm' ? 'size-3' : 'size-4',
  props.modelValue ? 'bg-white' : 'bg-ink-500',
])

// Methods
function toggle() {
  if (!props.disabled && !props.disable) emit('update:modelValue', !props.modelValue)
}
defineExpose({ toggle })
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
