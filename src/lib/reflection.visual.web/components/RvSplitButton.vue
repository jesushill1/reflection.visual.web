<template>
  <div role="group" class="inline-flex items-stretch">
    <RvButton
      :label="label"
      :avatar="avatar"
      :icon="icon"
      :variant="variant"
      :dense="dense"
      :disable="disable"
      class="rounded-r-none!"
      @click="emit('click', $event)"
    />
    <RvPopupMenu
      :items="items"
      :disable="disable"
      :dense="dense"
      @select="(value, item) => emit('select', value, item)"
    >
      <template #trigger="{ open }"
        ><RvButton
          :aria-label="menuLabel"
          :aria-expanded="open"
          aria-haspopup="menu"
          icon="chevron-down"
          :variant="variant"
          :disable="disable"
          :dense="dense"
          class="rounded-l-none! border-l-white/40! px-2!" /></template
    ></RvPopupMenu>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import RvButton from './RvButton.vue'
import RvPopupMenu from './RvPopupMenu.vue'
import type { RvButtonVariant, RvMenuItem } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvSplitButton' })
withDefaults(
  defineProps<{
    label: string
    icon?: string
    avatar?: string
    items: RvMenuItem[]
    dense?: boolean
    variant?: RvButtonVariant
    disable?: boolean
    menuLabel?: string
  }>(),
  { menuLabel: 'More actions' },
)

// Emits
const emit = defineEmits<{ click: [e: MouseEvent]; select: [value: string, item: RvMenuItem] }>()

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
