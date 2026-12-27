<template>
  <div class="rounded-lg border border-ink-200 bg-white text-sm">
    <button
      type="button"
      :class="dense ? 'px-3 py-1.5' : 'px-4 py-3'"
      class="flex w-full items-center justify-between gap-3 rounded-lg text-left font-semibold hover:bg-ink-50 disabled:opacity-50"
      :aria-expanded="model"
      :disabled="disable"
      @click="toggle"
    >
      <slot name="header">{{ label }}</slot><i
        class="bi bi-chevron-down text-xs transition-transform"
        :class="{ 'rotate-180': model }"
        aria-hidden="true"
      />
    </button>
    <div v-show="model" class="px-4 pb-4 text-ink-600"><slot /></div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvExpansionItem' })
defineProps<{ dense?: boolean; label?: string; disable?: boolean }>()
const model = defineModel<boolean>({ default: false })

// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
function toggle() {
  model.value = !model.value
}
defineExpose({ toggle, show: () => (model.value = true), hide: () => (model.value = false) })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
