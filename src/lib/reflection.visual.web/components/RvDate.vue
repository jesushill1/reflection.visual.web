<template>
  <input
    type="date"
    v-model="model"
    :min="min"
    :max="max"
    :step="step"
    ref="field"
    :disabled="disable"
    :readonly="readonly"
    :aria-label="label"
    :class="dense ? 'h-8' : 'h-10'"
    class="min-w-0 max-w-full rounded-md border border-ink-300 border-b-ink-400 bg-white px-3 text-sm text-ink-800 focus:border-b-2 focus:border-b-primary-600 focus:outline-none disabled:opacity-50"
    @change="emit('change', model)"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvDate' })
withDefaults(
  defineProps<{
    min?: string
    max?: string
    step?: number
    label?: string
    dense?: boolean
    disable?: boolean
    readonly?: boolean
  }>(),
  { label: 'Date' },
)
const model = defineModel<string>({ default: '' })

// Emits
const emit = defineEmits<{ change: [value: string] }>()

// Constants
// Stores
// Refs
const field = ref<HTMLInputElement>()

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
defineExpose({ focus: () => field.value?.focus(), showPopup: () => field.value?.showPicker?.() })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
