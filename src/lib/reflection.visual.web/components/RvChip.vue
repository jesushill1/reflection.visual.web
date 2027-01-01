<template>
  <span
    v-if="model"
    class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-ink-100 px-3 py-1 text-sm text-ink-700"
    ><slot>{{ label }}</slot
    ><button
      type="button"
      v-if="removable"
      :aria-label="removeLabel"
      class="rounded-full px-0.5 text-xs hover:bg-ink-200"
      @click="onRemove"
    >
      <i class="bi bi-x-lg" aria-hidden="true" /></button
  ></span>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvChip' })
withDefaults(defineProps<{ label?: string; removable?: boolean; removeLabel?: string }>(), {
  removeLabel: 'Remove',
})
const model = defineModel<boolean>({ default: true })

// Emits
const emit = defineEmits<{ remove: [] }>()

// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
// Event Handlers
function onRemove() {
  model.value = false
  emit('remove')
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
