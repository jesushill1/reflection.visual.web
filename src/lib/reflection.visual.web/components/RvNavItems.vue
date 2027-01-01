<template>
  <component
    v-for="{ item, href } in entries"
    :is="href != null ? 'a' : 'button'"
    :key="item.value"
    :href="href"
    :type="href == null ? 'button' : undefined"
    :disabled="item.disabled"
    :aria-current="active === item.value ? 'page' : undefined"
    class="inline-flex shrink-0 items-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
    :class="[
      dense ? 'px-2 py-1.5' : 'px-4 py-3',
      vertical ? 'rounded-md text-left' : 'border-b-2',
      active === item.value
        ? 'border-primary-600 bg-primary-50 font-semibold text-primary-700'
        : 'border-transparent text-ink-600 enabled:hover:bg-ink-100 [&:any-link:hover]:bg-ink-100',
    ]"
    @click="activate($event, item)"
  >
    <RvIcon v-if="item.icon" :name="item.icon" />
    <span :class="{ truncate: vertical }">{{ item.label }}</span>
    <RvBadge
      v-if="item.badge != null"
      rounded
      :label="item.badge"
      class="shrink-0 px-1.5! py-0.5!"
      :class="{ 'ml-auto': vertical }"
    />
  </component>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, inject, watch } from 'vue'
import { routerKey } from 'vue-router'
import type { RvNavItem } from '../types'
import RvIcon from './RvIcon.vue'
import RvBadge from './RvBadge.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvNavItems' })
const props = defineProps<{ items: RvNavItem[]; dense?: boolean; vertical?: boolean }>()
const model = defineModel<string>({ default: '' })
// Emits

// Constants
const router = inject(routerKey, null)
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const entries = computed(() =>
  props.items.map((item) => {
    const route = !item.disabled && item.to != null ? router?.resolve(item.to) : undefined
    const href = item.disabled
      ? undefined
      : (route?.href ?? item.href ?? (typeof item.to === 'string' ? item.to : undefined))
    return { item, route, href }
  }),
)

const currentValue = computed(() => {
  const current = router?.currentRoute.value
  if (!current) return undefined
  const exact = entries.value.find(({ route }) => route?.fullPath === current.fullPath)
  const match = exact ?? entries.value.find(({ route }) => route?.fullPath === current.path)
  return match?.item.value
})
const active = computed(() => currentValue.value ?? model.value)
// Methods

// Event Handlers
function activate(event: MouseEvent, item: RvNavItem) {
  if (item.disabled || event.defaultPrevented) return
  if (item.to != null || item.href != null) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return
    if (router && item.to != null) {
      event.preventDefault()
      return router.push(item.to)
    }
  }
  model.value = item.value
}
// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
// Follow successful navigations, including redirects and browser history changes.
watch(
  currentValue,
  (value, previous) => {
    if (value != null) model.value = value
    else if (previous != null && model.value === previous) model.value = ''
  },
  { immediate: true },
)
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
