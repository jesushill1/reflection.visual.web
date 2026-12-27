<template>
  <a
    :href="disable ? undefined : href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :aria-disabled="disable || undefined"
    :class="[
      disable ? 'cursor-not-allowed opacity-50' : 'hover:underline',
      underline ? 'underline' : '',
    ]"
    class="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 underline-offset-4"
    @click="activate"
    ><RvIcon v-if="icon" :name="icon" /><slot>{{ label }}</slot
    ><RvIcon v-if="target === '_blank'" name="box-arrow-up-right" size="sm"
  /></a>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import RvIcon from './RvIcon.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvLink' })
const props = defineProps<{
  href: string
  label?: string
  target?: '_blank' | '_self'
  icon?: string
  disable?: boolean
  underline?: boolean
}>()

// Emits
const emit = defineEmits<{ click: [event: MouseEvent] }>()

// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
// Event Handlers
function activate(e: MouseEvent) {
  if (props.disable) e.preventDefault()
  else emit('click', e)
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
