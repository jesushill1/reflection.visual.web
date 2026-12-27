<template>
  <div ref="root" role="tree" :aria-label="label" class="space-y-1 text-sm">
    <div
      v-for="({ node, depth, parent, lines }, i) in visible"
      :key="node.id"
      role="treeitem"
      :aria-label="node.label"
      :aria-level="depth + 1"
      :aria-expanded="node.children?.length ? expanded.includes(node.id) : undefined"
      :aria-selected="selected === node.id"
      :aria-disabled="node.disabled || undefined"
      :aria-checked="tickStrategy === 'none' ? undefined : tickState(node)"
      :tabindex="i === tabIndex ? 0 : -1"
      class="relative flex cursor-pointer w-full items-center gap-2 rounded-md pr-2 text-left disabled:opacity-40"
      :class="[
        dense ? 'min-h-7' : 'min-h-9',
        node.disabled ? 'cursor-not-allowed! opacity-45' : '',
        selected === node.id
          ? 'bg-primary-50 font-semibold text-primary-700'
          : 'text-ink-600 hover:bg-ink-100',
        node.children?.length ? 'font-semibold text-ink-800' : '',
      ]"
      :style="{ paddingLeft: 10 + depth * 18 + 'px' }"
      @click="!node.disabled && activate(node)"
      @keydown.enter.prevent="!node.disabled && activate(node)"
      @keydown.space.prevent="
        !node.disabled && (tickStrategy === 'none' ? activate(node) : tick(node))
      "
      @focus="focused = node.id"
      @keydown="onKey($event, i, node, parent)"
    >
      <template v-if="!noConnectors">
        <span
          v-for="(continued, l) in lines"
          :key="l"
          aria-hidden="true"
          class="pointer-events-none absolute -top-1 w-3 border-ink-300"
          :class="[
            continued || l === depth - 1 ? 'border-l' : '',
            !continued && l === depth - 1 ? 'bottom-1/2' : 'bottom-0',
          ]"
          :style="{ left: 15 + l * 18 + 'px' }"
        />
        <span
          v-if="depth"
          class="absolute top-1/2 w-2.5 border-t border-ink-300"
          :style="{ left: 15 + (depth - 1) * 18 + 'px' }"
        />
      </template>
      <i
        v-if="node.children?.length"
        aria-hidden="true"
        class="bi bi-chevron-right text-[11px] transition-transform"
        :class="{ 'rotate-90': expanded.includes(node.id) }"
      />
      <input
        v-if="tickStrategy !== 'none'"
        type="checkbox"
        :disabled="node.disabled || !keys(node).length"
        :aria-label="node.label"
        :checked="tickState(node) === true"
        :indeterminate="tickState(node) === 'mixed'"
        tabindex="-1"
        class="size-4 cursor-pointer accent-primary-600"
        @mousedown.prevent
        @keydown.stop
        @click.stop
        @change="tick(node)"
      />
      <i v-if="node.icon" aria-hidden="true" :class="['bi', 'bi-' + node.icon]" />
      <slot name="header" :node="node">{{ node.label }}</slot>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import type { RvTreeNode } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTree' })
const props = withDefaults(
  defineProps<{
    nodes: RvTreeNode[]
    label?: string
    dense?: boolean
    noConnectors?: boolean
    tickStrategy?: 'none' | 'strict' | 'leaf'
  }>(),
  {
    label: 'Tree',
    tickStrategy: 'none',
  },
)
const ticked = defineModel<string[]>('ticked', { default: () => [] })
const selected = defineModel<string>('selected', { default: '' })
const expanded = defineModel<string[]>('expanded', { default: () => [] })

// Emits
// Constants
type Row = { lines: boolean[]; node: RvTreeNode; depth: number; parent?: string }

// Stores
// Refs
const root = ref<HTMLElement>()
const focused = ref<string>()

// Functions
//==============================================================================
// Helpers
function flatten(
  nodes: RvTreeNode[],
  all = false,
  depth = 0,
  parent?: string,
  ancestors: boolean[] = [],
): Row[] {
  return nodes.flatMap((node, i) => {
    const lines = depth ? [...ancestors, i < nodes.length - 1] : []
    return [
      { node, depth, parent, lines },
      ...(node.children && (all || expanded.value.includes(node.id))
        ? flatten(node.children, all, depth + 1, node.id, lines)
        : []),
    ]
  })
}
function keys(node: RvTreeNode): string[] {
  if (node.disabled) return []
  return props.tickStrategy === 'leaf' && node.children?.length
    ? node.children.flatMap(keys)
    : [node.id]
}
function tickState(node: RvTreeNode) {
  const ids = keys(node),
    count = ids.filter((id) => ticked.value.includes(id)).length
  return count === 0 ? false : count === ids.length ? true : 'mixed'
}
function tick(node: RvTreeNode) {
  const next = new Set(ticked.value)
  const checked = tickState(node) === true
  for (const id of keys(node)) {
    if (checked) next.delete(id)
    else next.add(id)
  }
  ticked.value = [...next]
}

// Computed
const visible = computed(() => flatten(props.nodes))
const tabIndex = computed(() => {
  const index = visible.value.findIndex(
    (row) => row.node.id === (focused.value ?? selected.value) && !row.node.disabled,
  )
  return index < 0 ? visible.value.findIndex((row) => !row.node.disabled) : index
})

// Methods
function setExpanded(id: string, open: boolean) {
  const next = new Set(expanded.value)
  if (open) next.add(id)
  else next.delete(id)
  expanded.value = [...next]
}
function activate(node: RvTreeNode) {
  if (node.children?.length) setExpanded(node.id, !expanded.value.includes(node.id))
  else selected.value = node.id
}
defineExpose({
  setExpanded,
  expandAll: () =>
    (expanded.value = flatten(props.nodes, true)
      .filter((row) => row.node.children?.length)
      .map((row) => row.node.id)),
  collapseAll: () => (expanded.value = []),
})

// Event Handlers
function onKey(event: KeyboardEvent, index: number, node: RvTreeNode, parent?: string) {
  const key = event.key
  const open = expanded.value.includes(node.id)
  let target = index
  let step = 1
  if (key === 'ArrowDown') target++
  else if (key === 'ArrowUp') {
    target--
    step = -1
  } else if (key === 'Home') target = 0
  else if (key === 'End') {
    target = visible.value.length - 1
    step = -1
  } else if (key === 'ArrowRight' && node.children?.length) {
    if (open) target++
    else setExpanded(node.id, true)
  } else if (key === 'ArrowLeft') {
    if (open) setExpanded(node.id, false)
    else target = visible.value.findIndex((row) => row.node.id === parent)
  } else return
  event.preventDefault()
  while (visible.value[target]?.node.disabled) target += step
  root.value?.querySelectorAll<HTMLElement>('[role="treeitem"]')[target]?.focus()
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
