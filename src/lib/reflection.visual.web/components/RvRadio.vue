<template>
  <label
    class="rv-radio group flex items-start gap-2"
    :class="[
      dense ? 'min-h-6 py-0.5' : 'min-h-9 py-1.5',
      disabled || disable ? 'is-disabled cursor-not-allowed opacity-50' : 'cursor-pointer',
      checked ? 'is-checked' : '',
    ]"
  >
    <input
      v-bind="$attrs"
      class="peer sr-only"
      type="radio"
      :name="name"
      :checked="checked"
      :disabled="disabled || disable"
      :value="String(value)"
      @change="emit('update:modelValue', value)"
    />
    <span
      class="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full border bg-white transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 peer-focus-visible:ring-offset-2"
      :class="
        checked
          ? 'border-primary-600 bg-primary-600! shadow-[inset_0_0_0_3px_white]'
          : 'border-ink-300 group-hover:border-primary-500'
      "
      aria-hidden="true"
    />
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
import { computed } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRadio', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    dense?: boolean
    modelValue?: string | number | boolean | null
    value: string | number | boolean
    label?: string
    description?: string
    name?: string
    disabled?: boolean
    disable?: boolean
  }>(),
  {
    modelValue: null,
    disabled: false,
  },
)

// Emits
const emit = defineEmits<{ 'update:modelValue': [value: string | number | boolean] }>()

// Constants

// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const checked = computed(() => props.modelValue === props.value)

// Methods
function set() {
  if (!props.disabled && !props.disable) emit('update:modelValue', props.value)
}
defineExpose({ set })
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
