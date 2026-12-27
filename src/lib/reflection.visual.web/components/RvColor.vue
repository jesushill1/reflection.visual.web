<template>
  <div class="inline-flex max-w-full items-center gap-2 text-xs">
    <button
      v-if="!inline"
      ref="trigger"
      type="button"
      :aria-label="label"
      :title="label"
      :popovertarget="id"
      :aria-expanded="open"
      :disabled="disable"
      class="grid shrink-0 cursor-pointer place-items-center rounded-md border border-ink-300 bg-white p-0.5 focus-visible:outline-primary-500 disabled:opacity-50"
      :class="dense ? 'size-7' : 'size-9'"
    >
      <slot name="trigger" :color="value">
        <span class="size-full rounded-sm" :style="checker"
          ><span class="block size-full rounded-sm" :style="{ backgroundColor: value }"
        /></span>
      </slot>
    </button>
    <output v-if="!inline && !hideValue" class="font-mono">{{ value.toUpperCase() }}</output>
    <div
      ref="panel"
      :id="id"
      :popover="inline ? undefined : 'auto'"
      :aria-label="label"
      role="group"
      class="w-84 rounded-lg border border-ink-200 bg-white p-3 text-ink-800"
      :class="[
        inline
          ? 'max-w-full'
          : 'fixed inset-auto m-0 max-h-[calc(100dvh-16px)] max-w-[calc(100vw-16px)] overflow-auto shadow-xl',
        disable ? 'opacity-50' : '',
      ]"
      @toggle="onToggle"
    >
      <div v-if="inline || open" class="grid grid-cols-1 gap-3">
        <div class="flex items-center gap-2">
          <span class="h-8 w-10 rounded border border-ink-200" :style="checker">
            <span class="block size-full rounded-sm" :style="{ backgroundColor: value }" />
          </span>
          <input
            ref="field"
            type="text"
            :value="value.toUpperCase()"
            :aria-label="label + ' HEX'"
            :disabled="disable"
            maxlength="9"
            spellcheck="false"
            class="h-8 min-w-0 flex-1 rounded border border-ink-200 px-2 font-mono uppercase focus:border-primary-500 focus:outline-none"
            @change="enterHex"
            @keydown.enter.prevent="($event.target as HTMLInputElement).blur()"
          />
          <button
            v-if="eyeDropper"
            class="size-8 shrink-0 rounded hover:bg-ink-100 focus-visible:outline-primary-500"
            type="button"
            :disabled="disable"
            :aria-label="label + ' eyedropper'"
            title="Eyedropper"
            @click="sample"
          >
            <i aria-hidden="true" class="bi bi-eyedropper text-base" />
          </button>
        </div>
        <div class="flex min-h-[calc(360px+2.5rem)] gap-3">
          <div class="flex min-w-0 flex-1 flex-col gap-3">
            <div
              role="slider"
              :tabindex="disable ? -1 : 0"
              :aria-label="label + ' saturation and brightness'"
              :aria-disabled="disable"
              :aria-valuenow="Math.round(hsv.s * 100)"
              :aria-valuetext="
                Math.round(hsv.s * 100) +
                '% saturation, ' +
                Math.round(hsv.v * 100) +
                '% brightness'
              "
              class="relative min-h-36 flex-1 touch-none cursor-crosshair rounded-md select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
              :style="{
                background:
                  'linear-gradient(transparent, black), linear-gradient(to right, white, hsl(' +
                  hsv.h +
                  ' 100% 50%))',
              }"
              @pointerdown.prevent="startPicking"
              @pointermove="drag"
              @pointerup="drag"
              @keydown="adjustField"
            >
              <span
                class="pointer-events-none absolute size-3.5 -translate-1/2 rounded-full border-2 border-white shadow-sm ring-1 ring-black/60"
                :style="{
                  left: hsv.s * 100 + '%',
                  top: (1 - hsv.v) * 100 + '%',
                  backgroundColor: rgb,
                }"
              />
            </div>
            <div
              v-if="swatches.length"
              class="grid grid-cols-10 overflow-hidden rounded border border-ink-200"
              @keydown="move"
            >
              <button
                v-for="(swatch, i) in swatches"
                :key="i"
                type="button"
                :title="swatch"
                :aria-label="swatch"
                :aria-pressed="rgb === swatch"
                :tabindex="i === active ? 0 : -1"
                class="grid aspect-square cursor-pointer place-items-center hover:ring-2 hover:ring-inset hover:ring-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink-800 focus-visible:outline-none"
                :style="{ backgroundColor: swatch, color: foreground(swatch) }"
                :disabled="disable"
                @click="update(swatch, opacity, true)"
              >
                <i v-if="swatch === rgb" class="bi bi-check-lg" aria-hidden="true" />
              </button>
            </div>
          </div>
          <label class="flex w-7 shrink-0 flex-col items-center gap-1.5">
            <input
              type="range"
              min="0"
              max="360"
              step="1"
              :value="Math.round(hsv.h)"
              aria-orientation="vertical"
              :aria-label="label + ' hue'"
              :aria-valuetext="Math.round(hsv.h) + '°'"
              :disabled="disable"
              class="rv-color-bar h-0 w-5 flex-1 cursor-pointer appearance-none rounded-full focus-visible:outline-primary-500"
              style="background: linear-gradient(to top, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
              @input="changeHue"
              @change="emit('change', compose(fromHsv(hsv), opacity))"
            />
            <output class="text-[11px] tabular-nums">{{ Math.round(hsv.h) }}°</output>
          </label>
          <label v-if="alpha" class="flex w-7 shrink-0 flex-col items-center gap-1.5">
            <span class="relative w-5 flex-1 rounded-full" :style="checker">
              <input
                type="range"
                min="0"
                max="100"
                :value="percent"
                :disabled="disable"
                :aria-label="label + ' opacity'"
                :aria-valuetext="percent + '%'"
                aria-orientation="vertical"
                class="rv-color-bar absolute inset-0 size-full cursor-pointer appearance-none rounded-full focus-visible:outline-primary-500"
                :style="{ background: 'linear-gradient(to top, transparent, ' + rgb + ')' }"
                @input="update(rgb, alphaByte($event))"
                @change="emit('change', compose(rgb, alphaByte($event)))"
              />
            </span>
            <output class="text-[11px] tabular-nums">{{ percent }}%</output>
          </label>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <label
            v-for="(channel, i) in ['R', 'G', 'B']"
            :key="channel"
            class="flex min-w-0 items-center gap-1 rounded border border-ink-200 pl-2 text-ink-500 focus-within:border-primary-500"
            >{{ channel }}
            <input
              type="number"
              min="0"
              max="255"
              step="1"
              :value="rgbChannels[i]"
              :disabled="disable"
              :aria-label="label + ' ' + channel"
              class="h-8 min-w-0 flex-1 text-center text-ink-800 tabular-nums outline-none"
              @change="changeChannel(i, $event)"
              @keydown.enter.prevent="($event.target as HTMLInputElement).blur()"
            />
          </label>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, nextTick, ref, useId, watch } from 'vue'
import { channels, defaultPalette, fromHsv, toHex, toHsv } from '../color'
import { foreground } from '../theme'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvColor' })
const props = withDefaults(
  defineProps<{
    label?: string
    dense?: boolean
    disable?: boolean
    hideValue?: boolean
    alpha?: boolean
    inline?: boolean
    palette?: readonly string[]
  }>(),
  { label: 'Color', alpha: true },
)
const model = defineModel<string>({ default: '#096edb' })

// Emits
const emit = defineEmits<{ change: [value: string] }>()
// Constants
const id = useId()
type Picker = new () => { open(): Promise<{ sRGBHex: string }> }
const eyeDropper =
  typeof window === 'undefined'
    ? undefined
    : (window as Window & { EyeDropper?: Picker }).EyeDropper
const checker = {
  background: 'repeating-conic-gradient(#d9dfe8 0 25%, #fff 0 50%) 0 0 / 12px 12px',
}
// Stores
// Refs
const trigger = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
const field = ref<HTMLInputElement>()
const open = ref(false)

// Functions
//==============================================================================
// Helpers
function compose(color: string, byte: number) {
  return color + (props.alpha && byte < 255 ? byte.toString(16).padStart(2, '0') : '')
}
// Computed
const parsed = computed(() => toHex(model.value || '') || '#096edb')
const rgb = computed(() => parsed.value.slice(0, 7))
const rgbChannels = computed(() => channels(rgb.value))
const hsv = ref(toHsv(rgb.value))
const opacity = computed(() => (props.alpha ? parseInt(parsed.value.slice(7) || 'ff', 16) : 255))
const percent = computed(() => Math.round((opacity.value * 100) / 255))
const value = computed(() => compose(rgb.value, opacity.value))
const swatches = computed(() =>
  props.palette
    ? props.palette
        .map(toHex)
        .filter(Boolean)
        .map((c) => c.slice(0, 7))
    : defaultPalette,
)
const active = computed(() => Math.max(0, swatches.value.indexOf(rgb.value)))
// Methods
function focus() {
  const target = trigger.value ?? field.value
  target?.focus()
}
function showPopup() {
  if (!props.disable && !props.inline) panel.value?.showPopover()
}
function hidePopup() {
  if (!props.inline) panel.value?.hidePopover()
}
defineExpose({ focus, showPopup, hidePopup })
// Event Handlers
function update(color: string, byte: number, commit = false) {
  const next = compose(color, byte)
  model.value = next
  if (commit) emit('change', next)
}
function alphaByte(event: Event) {
  return Math.round(((event.target as HTMLInputElement).valueAsNumber * 255) / 100)
}
function changeChannel(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const channel = input.valueAsNumber
  if (!Number.isFinite(channel)) {
    input.value = String(rgbChannels.value[index])
    return
  }
  const byte = Math.max(0, Math.min(255, Math.round(channel)))
  const start = 1 + index * 2
  input.value = String(byte)
  update(
    rgb.value.slice(0, start) + byte.toString(16).padStart(2, '0') + rgb.value.slice(start + 2),
    opacity.value,
    true,
  )
}
async function sample() {
  if (!eyeDropper) return
  try {
    const { sRGBHex } = await new eyeDropper().open()
    if (!props.disable) update(sRGBHex, opacity.value, true)
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError')) throw error
  }
}
function changeHue(event: Event) {
  hsv.value.h = (event.target as HTMLInputElement).valueAsNumber
  update(fromHsv(hsv.value), opacity.value)
}
function setField(s: number, v: number, commit: boolean) {
  hsv.value.s = Math.max(0, Math.min(1, s))
  hsv.value.v = Math.max(0, Math.min(1, v))
  update(fromHsv(hsv.value), opacity.value, commit)
}
function startPicking(event: PointerEvent) {
  if (props.disable || event.button !== 0 || !event.isPrimary) return
  const field = event.currentTarget as HTMLElement
  field.setPointerCapture(event.pointerId)
  drag(event)
}
function drag(event: PointerEvent) {
  const field = event.currentTarget as HTMLElement
  if (props.disable || !field.hasPointerCapture(event.pointerId)) return
  const rect = field.getBoundingClientRect()
  setField(
    (event.clientX - rect.left) / rect.width,
    1 - (event.clientY - rect.top) / rect.height,
    event.type === 'pointerup',
  )
}
function adjustField(event: KeyboardEvent) {
  if (props.disable) return
  const step = event.shiftKey ? 0.1 : 0.01
  const { s, v } = hsv.value
  switch (event.key) {
    case 'ArrowRight':
      setField(s + step, v, true)
      break
    case 'ArrowLeft':
      setField(s - step, v, true)
      break
    case 'ArrowUp':
      setField(s, v + step, true)
      break
    case 'ArrowDown':
      setField(s, v - step, true)
      break
    default:
      return
  }
  event.preventDefault()
}
function enterHex(event: Event) {
  const input = event.target as HTMLInputElement
  const hex = toHex(input.value.trim())
  if (hex) update(hex.slice(0, 7), hex.length === 9 ? parseInt(hex.slice(7), 16) : 255, true)
  input.value = value.value.toUpperCase()
}
function move(event: KeyboardEvent) {
  const delta: Record<string, number> = {
    ArrowUp: -10,
    ArrowDown: 10,
    ArrowLeft: -1,
    ArrowRight: 1,
  }
  const step = delta[event.key]
  if (!step) return
  event.preventDefault()
  const buttons = Array.from((event.currentTarget as HTMLElement).querySelectorAll('button'))
  buttons[buttons.indexOf(event.target as HTMLButtonElement) + step]?.focus()
}
async function onToggle() {
  open.value = !!panel.value?.matches(':popover-open')
  if (!open.value) return
  await nextTick()
  position()
}
function position() {
  if (!open.value || !trigger.value || !panel.value) return
  const rect = trigger.value.getBoundingClientRect()
  const el = panel.value
  const { clientWidth: width, clientHeight: height } = document.documentElement
  const below = height - rect.bottom - 14
  const above = rect.top - 14
  const fitsBelow = below >= el.offsetHeight
  const fitsAbove = above >= el.offsetHeight
  let left = rect.left
  let top = fitsBelow ? rect.bottom + 6 : rect.top - el.offsetHeight - 6
  if (!fitsBelow && !fitsAbove) {
    left =
      rect.right + el.offsetWidth + 14 <= width ? rect.right + 6 : rect.left - el.offsetWidth - 6
    top = rect.top - el.offsetHeight / 2
  }
  el.style.left = Math.max(8, Math.min(left, width - el.offsetWidth - 8)) + 'px'
  el.style.top = Math.max(8, Math.min(top, height - el.offsetHeight - 8)) + 'px'
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
// Avoid quantizing the drag position on every RGB round trip, especially near black.
watch(rgb, (color) => {
  if (fromHsv(hsv.value) !== color) hsv.value = toHsv(color, hsv.value.h)
})
watch(open, (visible, _, cleanup) => {
  if (!visible) return
  window.addEventListener('resize', position)
  window.addEventListener('scroll', position, true)
  cleanup(() => {
    window.removeEventListener('resize', position)
    window.removeEventListener('scroll', position, true)
  })
})
watch(
  () => props.disable,
  (disabled) => {
    if (disabled) hidePopup()
  },
)
</script>
<style lang="css"></style>
<style lang="css" scoped>
.rv-color-bar {
  writing-mode: vertical-lr;
  direction: rtl;
}
.rv-color-bar::-webkit-slider-thumb {
  appearance: none;
  width: 1.5rem;
  height: 0.875rem;
  border-radius: 0.25rem;
  border: 2px solid white;
  box-shadow:
    0 0 0 1px #0008,
    0 1px 3px #0004;
  background: transparent;
}
.rv-color-bar::-moz-range-thumb {
  width: 1.5rem;
  height: 0.875rem;
  border-radius: 0.25rem;
  border: 2px solid white;
  box-shadow:
    0 0 0 1px #0008,
    0 1px 3px #0004;
  background: transparent;
}
</style>
