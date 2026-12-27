<template>
  <ol class="text-sm">
    <li
      v-for="(event, i) in events"
      :key="i"
      class="relative flex gap-3 last:pb-0"
      :class="dense ? 'pb-3' : 'pb-6'"
    >
      <span v-if="i < events.length - 1" class="absolute top-4 bottom-0 left-3 w-px bg-ink-200" />
      <span
        class="relative grid size-6 shrink-0 place-items-center rounded-full"
        :style="toneStyle(event.color || 'primary')"
        ><RvIcon :name="event.icon || 'check'" size="sm"
      /></span>
      <div>
        <div class="font-semibold">{{ event.title }}</div>
        <time v-if="event.time" class="text-xs text-ink-500">{{ event.time }}</time>
        <div class="text-ink-600">
          <slot :event="event">{{ event.caption }}</slot>
        </div>
      </div>
    </li>
  </ol>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import RvIcon from './RvIcon.vue'
import { toneStyle, type RvTone } from '../theme'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTimeline' })
defineProps<{
  events: { title: string; time?: string; caption?: string; icon?: string; color?: RvTone }[]
  dense?: boolean
}>()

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
