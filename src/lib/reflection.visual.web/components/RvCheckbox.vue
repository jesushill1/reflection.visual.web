<template>
  <label
    class="rv-checkbox group flex items-start gap-2"
    :class="[
      dense ? 'min-h-6 py-0.5' : 'min-h-9 py-1.5',
      disabled || disable ? 'is-disabled cursor-not-allowed opacity-50' : 'cursor-pointer',
      modelValue || indeterminate ? 'is-checked' : '',
    ]"
  >
    <input
      ref="inputRef"
      v-bind="$attrs"
      class="peer sr-only"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled || disable"
      @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <span
      class="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 peer-focus-visible:ring-offset-2"
      :class="
        modelValue || indeterminate
          ? 'border-primary-600 bg-primary-600 text-white'
          : 'border-ink-300 bg-white group-hover:border-primary-500'
      "
      aria-hidden="true"
    >
      <Minus v-if="indeterminate" class="size-3.5 text-sm" stroke-width="3" />
      <Check v-else-if="modelValue" class="size-3.5 text-sm" stroke-width="3" />
    </span>
    <span v-if="label || description || $slots.default" class="min-w-0">
      <span class="block text-sm font-medium text-ink-800"
        ><slot>{{ label }}</slot></span
      >
      <span v-if="description" class="mt-0.5 block text-xs leading-5 text-ink-500">{{
        description
      }}</span>
    </span>
  </label>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, watchEffect } from 'vue'
import { Check, Minus } from '../icons'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvCheckbox', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    dense?: boolean
    modelValue?: boolean
    label?: string
    description?: string
    disabled?: boolean
    disable?: boolean
    indeterminate?: boolean
  }>(),
  {
    modelValue: false,
    disabled: false,
    indeterminate: false,
  },
)

// Emits
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

// Constants

// Stores
// Refs
const inputRef = ref<HTMLInputElement | null>(null)

// Functions
//==============================================================================
// Helpers
// Computed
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
watchEffect(() => {
  if (inputRef.value) inputRef.value.indeterminate = props.indeterminate
})
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
