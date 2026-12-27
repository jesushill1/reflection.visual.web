<template>
  <div
    ref="root"
    role="menu"
    :aria-label="label"
    class="min-w-36 rounded-lg border border-ink-200 bg-white p-1 text-sm text-ink-800 shadow-sm"
    @keydown="onKey"
  >
    <div
      v-if="avatar || $slots.header"
      class="flex items-center gap-2 border-b border-ink-200 p-2 font-medium"
    >
      <RvAvatar v-if="avatar" :src="avatar" size="sm" /><slot name="header">{{ label }}</slot>
    </div>
    <template v-for="item in items" :key="item.value">
      <hr v-if="item.separator" class="my-1 border-ink-200" />
      <button
        role="menuitem"
        type="button"
        :disabled="item.disabled"
        class="flex w-full items-center gap-2 rounded-md text-left hover:bg-ink-100 focus-visible:bg-primary-50 disabled:opacity-45"
        :class="dense ? 'px-2 py-1' : 'px-3 py-2'"
        @click="emit('select', item.value, item)"
      >
        <RvAvatar v-if="item.avatar" :src="item.avatar" class="size-6!" /><RvIcon
          v-else-if="item.icon"
          :name="item.icon"
        />
        <span
          >{{ item.label
          }}<small v-if="item.caption" class="block text-ink-500">{{ item.caption }}</small></span
        >
      </button>
    </template>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import type { RvMenuItem } from '../types'
import RvIcon from './RvIcon.vue'
import RvAvatar from './RvAvatar.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvMenu' })
defineProps<{ items: RvMenuItem[]; dense?: boolean; label?: string; avatar?: string }>()

// Emits
const emit = defineEmits<{ select: [value: string, item: RvMenuItem] }>()

// Constants
// Stores
// Refs
const root = ref<HTMLElement>()

// Functions
//==============================================================================
// Helpers
function buttons() {
  return Array.from(root.value?.querySelectorAll<HTMLButtonElement>('button:enabled') ?? [])
}

// Computed
// Methods
defineExpose({ focus: () => buttons()[0]?.focus() })

// Event Handlers
function onKey(e: KeyboardEvent) {
  const items = buttons()
  const index = items.indexOf(e.target as HTMLButtonElement)
  const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 }[e.key]
  if (next === undefined) return
  e.preventDefault()
  items[(next + items.length) % items.length]?.focus()
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
