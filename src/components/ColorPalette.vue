<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex rounded-lg bg-ink-100 p-1">
        <button
          v-for="mode in formats"
          :key="mode"
          type="button"
          :aria-pressed="format === mode"
          class="rounded-md px-3 py-1.5 text-xs font-semibold"
          :class="format === mode ? 'bg-white text-primary-700 shadow-xs' : 'text-ink-600'"
          @click="format = mode"
        >
          {{ mode }}
        </button>
      </div>
      <span class="font-mono text-xs text-ink-600">{{ preview }}</span>
    </div>
    <div class="overflow-x-auto pb-2">
      <div class="grid min-w-[510px] grid-cols-[5rem_repeat(11,minmax(0,1fr))] gap-1.5 text-sm">
        <span /><span
          v-for="level in levels"
          :key="level"
          class="text-center font-mono text-xs text-ink-500"
          >{{ level }}</span
        >
        <template v-for="family in palette" :key="family.name">
          <span
            class="sticky left-0 z-10 flex h-full items-center bg-ink-50 font-semibold capitalize text-ink-700"
            >{{ family.name }}</span
          >
          <button
            v-for="s in family.cells"
            :key="s.name"
            class="relative h-9 rounded-md ring-1 ring-black/5 ring-inset transition hover:z-10 hover:scale-110 focus-visible:z-10"
            :style="{ backgroundColor: s.color }"
            :aria-label="s.name"
            :title="s.name + ' · ' + value(s)"
            @focus="preview = s.name + ' · ' + value(s)"
            @mouseenter="preview = s.name + ' · ' + value(s)"
            @click="copy(s)"
          >
            <i
              v-if="copied === s.name"
              class="bi bi-check-lg rounded-full bg-white p-1 text-ink-900"
            /></button
        ></template>
      </div>
    </div>
    <div class="flex flex-wrap gap-3">
      <button
        v-for="s in standalone"
        :key="s.name"
        class="flex items-center gap-2 text-xs font-semibold"
        @click="copy(s)"
      >
        <span
          class="size-6 rounded border border-ink-300"
          :style="{ backgroundColor: s.color }"
        />{{ s.name }}
      </button>
    </div>
    <div
      v-if="feedback"
      role="status"
      class="fixed right-5 bottom-20 z-50 max-w-[85vw] rounded-lg bg-ink-900 px-4 py-3 text-sm text-white shadow-lg"
    >
      {{ feedback }}
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, onBeforeUnmount } from 'vue'
import colors from 'tailwindcss/colors'
import { copyText } from '@/utils/clipboard'

// Definitions
//==============================================================================
// Props
const props = defineProps<{ zh: boolean }>()

// Emits
// Constants
type Cell = { name: string; color: string }
const levels = Object.keys(colors.red)
const palette = Object.entries(colors).flatMap(([name, scale]) =>
  typeof scale === 'object'
    ? [
        {
          name,
          cells: Object.entries(scale).map(([shade, color]) => ({
            name: name + '-' + shade,
            color,
          })),
        },
      ]
    : [],
)
const standalone = ['black', 'white', 'transparent'].map((name) => ({
  name,
  color: colors[name as 'black' | 'white' | 'transparent'],
}))
const formats = ['HEX', 'CSS', 'Tailwind'] as const
const cache = new Map<string, string>()
const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!

// Stores
// Refs
const format = ref<(typeof formats)[number]>('HEX')
const preview = ref(''),
  feedback = ref(''),
  copied = ref('')
let timer: number

// Functions
//==============================================================================
// Helpers
function value(s: Cell) {
  if (format.value === 'Tailwind') return 'bg-' + s.name
  if (format.value === 'CSS') return s.color
  if (s.name === 'transparent') return '#00000000'
  const cached = cache.get(s.color)
  if (cached) return cached
  canvas.fillStyle = s.color
  canvas.fillRect(0, 0, 1, 1)
  const hex =
    '#' +
    Array.from(canvas.getImageData(0, 0, 1, 1).data.slice(0, 3), (c) =>
      c.toString(16).padStart(2, '0'),
    )
      .join('')
      .toUpperCase()
  cache.set(s.color, hex)
  return hex
}

// Computed
// Methods
async function copy(s: Cell) {
  const text = value(s)
  clearTimeout(timer)
  try {
    await copyText(text)
    feedback.value = (props.zh ? '已复制 ' : 'Copied ') + s.name + ' · ' + text
    copied.value = s.name
  } catch {
    feedback.value = (props.zh ? '请手动复制 ' : 'Copy manually ') + text
  }
  timer = window.setTimeout(() => {
    feedback.value = ''
    copied.value = ''
  }, 1900)
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================
onBeforeUnmount(() => clearTimeout(timer))

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
