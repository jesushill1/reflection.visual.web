<template>
  <div class="w-full min-w-0 overflow-x-auto">
    <div
      v-if="focus"
      class="relative w-full"
      :class="dense ? 'min-w-52' : 'min-w-[36rem]'"
      :style="{ height: height + 'px' }"
    >
      <svg
        class="pointer-events-none absolute inset-0 h-full w-full text-primary-500"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          v-for="line in lines"
          :key="line"
          :d="line"
          stroke="currentColor"
          stroke-width="1.5"
          fill="none"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <div
        v-for="(column, i) in columns"
        :key="i"
        class="absolute inset-y-0 flex w-[27%] flex-col items-stretch justify-evenly"
        :style="{ left: i * 36.5 + '%' }"
      >
        <div
          v-for="node in column"
          :key="node.id"
          class="relative flex items-center"
          :style="{ height: size + 'px' }"
        >
          <span
            v-if="i === 2 || (i === 1 && incoming.length)"
            class="absolute right-full size-0 border-y-4 border-l-[6px] border-y-transparent border-l-primary-500"
            aria-hidden="true"
          />
          <component
            :is="i === 1 ? 'div' : 'button'"
            :type="i === 1 ? undefined : 'button'"
            :disabled="(i !== 1 && (disabled || node.disabled)) || undefined"
            :title="[node.label, node.caption].filter(Boolean).join(' · ')"
            class="block h-full w-full min-w-0 rounded-lg border text-left shadow-sm outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary-600"
            :class="[
              dense ? 'px-1.5 text-xs' : 'px-4 text-sm',
              i === 1
                ? 'border-primary-600 bg-primary-600 text-white'
                : 'cursor-pointer border-ink-200 bg-white text-ink-900 transition hover:border-primary-500 hover:shadow-md disabled:cursor-default disabled:opacity-50',
            ]"
            @click="select(node, i)"
          >
            <slot name="node" :node="node" :position="positions[i]">
              <span class="block truncate font-semibold">{{ node.label }}</span>
              <span
                v-if="node.caption"
                class="mt-1 block truncate text-xs"
                :class="i === 1 ? 'text-primary-100' : 'text-ink-500'"
                >{{ node.caption }}</span
              >
            </slot>
          </component>
        </div>
      </div>
    </div>
    <slot v-else name="empty" />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import type { RvRelationNode } from '../types'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRelationMap' })
const props = withDefaults(
  defineProps<{
    focus?: RvRelationNode
    incoming?: RvRelationNode[]
    outgoing?: RvRelationNode[]
    dense?: boolean
    disabled?: boolean
  }>(),
  { incoming: () => [], outgoing: () => [] },
)
// Emits
const emit = defineEmits<{ select: [node: RvRelationNode, direction: 'incoming' | 'outgoing'] }>()
// Constants
const positions = ['incoming', 'focus', 'outgoing'] as const
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const columns = computed(() => [props.incoming, props.focus ? [props.focus] : [], props.outgoing])
const size = computed(() => (props.dense ? 46 : 74))
const height = computed(
  () =>
    Math.max(1, props.incoming.length, props.outgoing.length) *
    (size.value + (props.dense ? 12 : 34)),
)
const lines = computed(() =>
  [props.incoming, props.outgoing].flatMap((nodes, side) => {
    // Match CSS justify-evenly. All coordinates use a 100 by 100 view box.
    const h = (size.value / height.value) * 100
    const gap = (100 - nodes.length * h) / (nodes.length + 1)
    return nodes.map((_, index) => {
      const y = gap + h / 2 + index * (gap + h)
      return side ? `M63.5 50 C68.5 50 68 ${y} 73 ${y}` : `M27 ${y} C32 ${y} 31.5 50 36.5 50`
    })
  }),
)
// Methods
// Event Handlers
function select(node: RvRelationNode, index: number) {
  if (index !== 1 && !props.disabled && !node.disabled)
    emit('select', node, index === 0 ? 'incoming' : 'outgoing')
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
