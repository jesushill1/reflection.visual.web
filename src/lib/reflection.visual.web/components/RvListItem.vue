<template>
  <div role="listitem">
    <component
      :is="clickable ? 'button' : 'div'"
      :type="clickable ? 'button' : undefined"
      :disabled="clickable ? disable : undefined"
      class="flex w-full min-w-0 items-center gap-3 text-left text-sm"
      :class="[
        active ? 'bg-primary-50 text-primary-700' : clickable ? 'hover:bg-ink-50' : '',
        dense ? 'px-2.5 py-1' : 'px-[var(--rv-list-x,1rem)] py-[var(--rv-list-y,0.75rem)]',
        disable ? 'pointer-events-none opacity-50' : '',
      ]"
      @click="!disable && emit('click', $event)"
    >
      <slot name="avatar"
        ><RvAvatar v-if="avatar" :src="avatar" :size="dense ? 'sm' : 'md'" /><RvIcon
          v-else-if="icon"
          :name="icon"
      /></slot>
      <span class="min-w-0 flex-1"
        ><span class="block truncate font-medium"
          ><slot>{{ label }}</slot></span
        ><span v-if="caption || $slots.caption" class="block truncate text-xs text-ink-500"
          ><slot name="caption">{{ caption }}</slot></span
        ></span
      >
      <slot name="side"
        ><span v-if="side" class="text-xs text-ink-500">{{ side }}</span></slot
      ></component
    >
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import RvIcon from './RvIcon.vue'
import RvAvatar from './RvAvatar.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvListItem' })
defineProps<{
  avatar?: string
  icon?: string
  label?: string
  caption?: string
  side?: string
  clickable?: boolean
  dense?: boolean
  active?: boolean
  disable?: boolean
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

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
