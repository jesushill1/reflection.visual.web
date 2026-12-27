<template>
  <nav
    :aria-label="label"
    class="flex min-w-0 items-center gap-2 text-sm font-medium text-ink-500 sm:gap-3"
  >
    <template v-for="(item, i) in items" :key="i">
      <span v-if="i" class="shrink-0 text-[11px] text-ink-400" aria-hidden="true"
        ><slot name="separator"><i class="bi bi-chevron-right" /></slot
      ></span>
      <a
        v-if="item.href && i < items.length - 1"
        :href="item.href"
        class="truncate hover:text-primary-600"
        @click="navigate($event, item.href)"
        >{{ item.label }}</a
      >
      <span
        v-else
        class="truncate"
        :class="i === items.length - 1 ? 'font-semibold text-ink-800' : ''"
        :aria-current="i === items.length - 1 ? 'page' : undefined"
        >{{ item.label }}</span
      >
    </template>
  </nav>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvBreadcrumbs' })
withDefaults(defineProps<{ items: { label: string; href?: string }[]; label?: string }>(), {
  label: 'Breadcrumbs',
})

// Emits
const emit = defineEmits<{ navigate: [event: MouseEvent, href: string] }>()

// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
function navigate(event: MouseEvent, href: string) {
  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey)
    emit('navigate', event, href)
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
