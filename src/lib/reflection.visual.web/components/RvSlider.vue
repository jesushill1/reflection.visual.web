<template>
  <input
    ref="field"
    type="range"
    :min="min"
    :max="max"
    :step="step"
    :disabled="disable"
    v-model.number="model"
    :class="dense ? 'h-4' : 'h-6'"
    class="w-full cursor-pointer accent-primary-600 disabled:cursor-not-allowed"
    @change="emit('change', ($event.target as HTMLInputElement).valueAsNumber)"
  />
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSlider' })
withDefaults(
  defineProps<{ dense?: boolean; min?: number; max?: number; step?: number; disable?: boolean }>(),
  {
    min: 0,
    max: 100,
    step: 1,
  },
)
const model = defineModel<number>({ default: 0 })

// Emits
const emit = defineEmits<{ change: [value: number] }>()

// Constants
// Stores
// Refs
const field = ref<HTMLInputElement>()

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
defineExpose({ focus: () => field.value?.focus(), blur: () => field.value?.blur() })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
