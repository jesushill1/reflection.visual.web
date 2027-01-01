<template>
  <div ref="root" class="relative w-full min-w-0 text-sm" @focusout="onBlur">
    <input
      ref="field"
      role="combobox"
      :aria-label="label"
      :aria-controls="id"
      aria-autocomplete="list"
      :aria-expanded="open"
      :aria-activedescendant="open && index >= 0 ? id + '-' + index : undefined"
      class="w-full rounded-md border border-ink-300 border-b-ink-400 bg-white pr-9 pl-3 focus:border-b-2 focus:border-b-primary-600 focus:outline-none disabled:opacity-50"
      :class="dense ? 'h-8' : 'h-10'"
      :placeholder="placeholder"
      :disabled="disable"
      v-model="model"
      @focus="showPopup"
      @click="showPopup"
      @input="typing"
      @keydown="onKey"
    />
    <button
      type="button"
      :disabled="disable"
      class="absolute inset-y-0 right-0 w-9 text-ink-500"
      :aria-label="label"
      tabindex="-1"
      @mousedown.prevent
      @click="toggle"
    >
      <i class="bi bi-chevron-down text-xs" aria-hidden="true" />
    </button>
    <ul
      v-show="open"
      :id="id"
      role="listbox"
      class="absolute inset-x-0 top-full z-20 mt-1 max-h-52 overflow-auto rounded-lg border border-ink-200 bg-white p-1 shadow-soft"
    >
      <li
        v-for="(option, i) in filtered"
        :id="id + '-' + i"
        :key="option"
        role="option"
        :aria-selected="model === option"
        class="cursor-pointer rounded px-2 py-1.5"
        :class="i === index ? 'bg-primary-50 text-primary-700' : 'hover:bg-ink-100'"
        @mousedown.prevent
        @click="select(option)"
      >
        {{ option }}
      </li>
      <li v-if="!filtered.length" class="p-2 text-ink-500">{{ noResults }}</li>
    </ul>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, useId, nextTick } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvCombobox' })
const props = withDefaults(
  defineProps<{
    options: string[]
    label?: string
    placeholder?: string
    dense?: boolean
    disable?: boolean
    noResults?: string
  }>(),
  { label: 'Combobox', noResults: 'No matches' },
)
const model = defineModel<string>({ default: '' })

// Emits
const emit = defineEmits<{ select: [value: string] }>()

// Constants
// Stores
// Refs
const field = ref<HTMLInputElement>(),
  root = ref<HTMLElement>(),
  id = useId()
const open = ref(false),
  index = ref(-1),
  filtering = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
const filtered = computed(() =>
  filtering.value
    ? props.options.filter((o) => o.toLowerCase().includes(model.value.toLowerCase()))
    : props.options,
)

// Methods
function showPopup() {
  if (props.disable) return
  open.value = true
  filtering.value = false
  index.value = props.options.indexOf(model.value)
}
function hidePopup() {
  open.value = false
}
function select(value: string) {
  model.value = value
  hidePopup()
  emit('select', value)
}
function toggle() {
  if (open.value) hidePopup()
  else {
    field.value?.focus()
    showPopup()
  }
}
defineExpose({ showPopup, hidePopup, focus: () => field.value?.focus() })

// Event Handlers
function onBlur(e: FocusEvent) {
  if (!root.value?.contains(e.relatedTarget as Node)) hidePopup()
}
function typing() {
  open.value = true
  filtering.value = true
  index.value = -1
}
function onKey(e: KeyboardEvent) {
  if (e.isComposing) return
  if (e.key === 'Escape' && open.value) {
    e.preventDefault()
    hidePopup()
  } else if (e.key === 'Enter' && open.value) {
    e.preventDefault()
    const option = filtered.value[index.value]
    if (option !== undefined) select(option)
    else hidePopup()
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault()
    if (!open.value) showPopup()
    const n = filtered.value.length
    if (n) {
      index.value =
        e.key === 'ArrowUp' ? (index.value <= 0 ? n - 1 : index.value - 1) : (index.value + 1) % n
      nextTick(() =>
        document.getElementById(id + '-' + index.value)?.scrollIntoView({ block: 'nearest' }),
      )
    }
  }
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
