<template>
  <div class="relative w-full min-w-0">
    <select
      ref="field"
      v-model="model"
      :disabled="disable"
      :class="dense ? 'h-8' : 'h-9'"
      class="w-full cursor-pointer appearance-none rounded-md border border-ink-300 border-b-ink-400 bg-white pr-9 pl-3 text-sm text-ink-800 shadow-xs outline-none hover:bg-ink-50 focus:border-b-2 focus:border-b-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
      v-bind="$attrs"
    >
      <option v-if="placeholder" disabled value="">{{ placeholder }}</option>
      <option
        v-for="item in options"
        :key="typeof item === 'string' ? item : item.value"
        :value="typeof item === 'string' ? item : item.value"
        :disabled="typeof item !== 'string' && item.disable"
      >
        {{ typeof item === 'string' ? item : item.label }}
      </option>
    </select>
    <i
      class="bi bi-chevron-down pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-ink-600"
      aria-hidden="true"
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSelect', inheritAttrs: false })
defineProps<{
  dense?: boolean
  options: (string | { label: string; value: string; disable?: boolean })[]
  placeholder?: string
  disable?: boolean
}>()
const model = defineModel<string>({ default: '' })

// Emits
// Constants
// Stores
// Refs
const field = ref<HTMLSelectElement>()

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
defineExpose({
  focus: () => field.value?.focus(),
  blur: () => field.value?.blur(),
  showPopup: () => field.value?.showPicker?.(),
})

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
