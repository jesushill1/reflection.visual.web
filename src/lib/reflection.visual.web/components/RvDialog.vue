<template>
  <Teleport to="body"
    ><dialog
      ref="dialog"
      :aria-label="label"
      class="fixed inset-0 m-auto max-h-[85dvh] w-[min(92vw,480px)] overflow-y-auto rounded-2xl border border-ink-200 bg-white p-6 text-ink-800 shadow-2xl backdrop:bg-ink-900/30 backdrop:backdrop-blur-[2px]"
      @cancel.prevent="dismiss"
      @click.self="outside"
      @close="closed"
    >
      <div class="mb-5 flex items-center justify-between gap-4">
        <h2 class="text-xl font-bold">{{ label }}</h2>
        <button
          v-if="!persistent"
          type="button"
          class="size-8 rounded-md text-ink-500 hover:bg-ink-100"
          :aria-label="closeLabel"
          @click="hide"
        >
          <i class="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>
      <slot :hide="hide" /></dialog
  ></Teleport>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, onMounted, watch } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvDialog' })
const props = withDefaults(
  defineProps<{ label: string; persistent?: boolean; closeLabel?: string }>(),
  { closeLabel: 'Close' },
)
const model = defineModel<boolean>({ default: false })

// Emits
const emit = defineEmits<{ show: []; hide: [] }>()

// Constants
// Stores
// Refs
const dialog = ref<HTMLDialogElement>()

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
function show() {
  model.value = true
}
function hide() {
  model.value = false
}
function dismiss() {
  if (!props.persistent) hide()
}
function outside(event: MouseEvent) {
  const box = dialog.value!.getBoundingClientRect()
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
    dismiss()
}
function closed() {
  if (!dialog.value?.open) {
    hide()
    emit('hide')
  }
}
function sync() {
  if (!dialog.value) return
  if (model.value && !dialog.value.open) {
    dialog.value.showModal()
    emit('show')
  } else if (!model.value) dialog.value.close()
}
defineExpose({ show, hide, toggle: () => (model.value = !model.value) })

// Event Handlers

// Lifecycle Hooks
//==============================================================================
onMounted(sync)

// Watchers
//==============================================================================
watch(model, sync, { flush: 'post' })
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
