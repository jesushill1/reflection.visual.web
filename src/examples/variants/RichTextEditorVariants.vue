<template>
  <div class="flex flex-wrap gap-4 mb-3">
    <RvSwitch v-model="locked" label="Read only" /><RvSwitch
      v-model="custom"
      label="Custom toolbar & palette"
    />
  </div>
  <RvRichTextEditor
    :toolbar="custom ? toolbar : undefined"
    :palette="
      custom
        ? ['#096edb', '#6954bd', '#087849', '#c42b32', '#a25700', '#006e92', '#ffe680', '#202c41']
        : undefined
    "
    v-model="html"
    :readonly="locked"
  />
  <pre
    class="mt-4 max-h-40 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-ink-900 p-4 text-xs text-ink-100"
    >{{ html }}</pre>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvRichTextEditor } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const custom = ref(false)
const toolbar = [
  ['bold', 'italic', 'underline'],
  ['color', 'backgroundColor'],
  ['undo', 'redo', 'html'],
] as const
const locked = ref(false)
const html = ref(
  '<h2>Reflection Visual</h2><p>Select text and try <strong>bold</strong> or <em>italic</em>.</p>',
)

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
