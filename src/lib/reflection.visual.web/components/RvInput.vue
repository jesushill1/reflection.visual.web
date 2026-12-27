<template>
  <div class="w-full">
    <label v-if="label" :for="inputId" class="mb-1.5 block text-sm font-semibold text-ink-800">
      {{ label }}
    </label>
    <div :class="fieldClasses">
      <span v-if="$slots.prefix" class="ml-3 inline-flex shrink-0 text-ink-500" aria-hidden="true">
        <slot name="prefix" />
      </span>
      <input
        :id="inputId"
        ref="inputRef"
        v-bind="$attrs"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :readonly="readonly"
        :disabled="disabled || disable"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="hint || error ? descriptionId : undefined"
        class="min-w-0 flex-1 self-stretch border-0 bg-transparent px-3 text-ink-900 outline-none placeholder:text-ink-400 disabled:cursor-not-allowed"
        @input="onInput"
      />
      <button
        v-if="clearable && modelValue && !disabled && !disable && !readonly"
        type="button"
        class="mr-1.5 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-800"
        :aria-label="clearLabel"
        @click="clear"
      >
        <X class="size-4" aria-hidden="true" />
      </button>
      <span v-if="$slots.suffix" class="mr-3 inline-flex shrink-0 text-ink-500" aria-hidden="true">
        <slot name="suffix" />
      </span>
    </div>
    <p
      v-if="hint || error"
      :id="descriptionId"
      class="mt-1.5 flex items-start gap-1.5 text-xs leading-5"
      :class="error ? 'text-red-700' : 'text-ink-500'"
    >
      <CircleAlert v-if="error" class="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      {{ error || hint }}
    </p>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, useId } from 'vue'
import { CircleAlert, X } from '../icons'
import type { RvSize } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    dense?: boolean
    modelValue?: string
    id?: string
    label?: string
    hint?: string
    error?: string
    type?: string
    placeholder?: string
    disable?: boolean
    readonly?: boolean
    disabled?: boolean
    clearable?: boolean
    clearLabel?: string
    size?: RvSize
  }>(),
  {
    modelValue: '',
    type: 'text',
    disabled: false,
    clearable: false,
    clearLabel: 'Clear input',
    size: 'md',
  },
)

// Emits
const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
}>()

// Constants
const sizeClasses: Record<RvSize, string> = {
  sm: 'min-h-9 rounded-md text-sm',
  md: 'min-h-10 rounded-md text-sm',
  lg: 'min-h-12 rounded-lg text-base',
}

// Stores
// Refs
const inputRef = ref<HTMLInputElement | null>(null)
const uid = useId()

// Functions
//==============================================================================
// Helpers
// Computed
const inputId = computed(() => props.id ?? `rv-input-${uid}`)
const descriptionId = computed(() => `${inputId.value}-description`)
const fieldClasses = computed(() => [
  'rv-field rv-field__control',
  `rv-field--${props.size}`,
  props.error ? 'has-error' : '',
  'flex w-full items-center border bg-white transition-colors duration-150 focus-within:border-primary-500 focus-within:ring-3 focus-within:ring-primary-100',
  props.dense ? 'min-h-8 rounded-md text-sm' : sizeClasses[props.size],
  props.error
    ? 'border-red-500 focus-within:border-red-500 focus-within:ring-red-100'
    : 'border-ink-300 hover:border-ink-400',
  props.disabled || props.disable ? 'cursor-not-allowed bg-ink-100 opacity-70' : '',
])

// Methods
function clear() {
  emit('update:modelValue', '')
  emit('clear')
  inputRef.value?.focus()
}
defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  select: () => inputRef.value?.select(),
})

// Event Handlers
function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
