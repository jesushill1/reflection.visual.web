<template>
  <div
    class="min-w-0 rounded-xl bg-white"
    :class="[bordered ? 'border border-ink-200' : '', flat ? '' : 'shadow-sm']"
  >
    <div v-if="$slots.header" class="border-b border-ink-200 px-5 py-4 font-semibold">
      <slot name="header" />
    </div>
    <slot />
    <div
      v-if="$slots.actions"
      class="flex items-center justify-end gap-2 border-t border-ink-200 px-5 py-3"
    >
      <slot name="actions" />
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvCard' })
withDefaults(defineProps<{ flat?: boolean; bordered?: boolean }>(), { bordered: true })

// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
