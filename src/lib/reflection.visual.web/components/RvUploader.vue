<template>
  <div class="w-full min-w-0 text-sm">
    <input
      ref="input"
      class="hidden"
      type="file"
      :accept="accept"
      :multiple="multiple"
      :disabled="disable || busy"
      @change="pick"
    />
    <button
      type="button"
      class="flex w-full flex-wrap items-center justify-center gap-2 rounded-lg border border-dashed border-ink-300 hover:border-primary-500 hover:bg-primary-50 disabled:opacity-50"
      :class="[dense ? 'p-2' : 'p-6', drag ? 'bg-primary-100' : 'bg-white']"
      :disabled="disable || busy"
      @click="pickFiles"
      @dragover.prevent="drag = true"
      @dragleave="drag = false"
      @drop.prevent="drop"
    >
      <i class="bi bi-cloud-arrow-up text-lg text-primary-600" aria-hidden="true" />{{ label }}
    </button>
    <ul class="divide-y divide-ink-200">
      <li v-for="(file, i) in files" :key="i" class="flex items-center gap-2 py-1">
        <span class="truncate">{{ file.name }}</span><small class="ml-auto shrink-0 text-ink-500"
          >{{ Math.ceil(file.size / 1024) }} KB</small
        ><button
          type="button"
          class="p-1 hover:text-negative"
          :disabled="disable || busy"
          :aria-label="'Remove ' + file.name"
          @click="remove(i)"
        >
          <i class="bi bi-x-lg" aria-hidden="true" />
        </button>
      </li>
    </ul>
    <RvButton
      v-if="files.length && uploadFn"
      class="mt-2"
      size="sm"
      :loading="busy"
      :disable="disable"
      icon="upload"
      :label="uploadLabel"
      @click="upload"
    />
    <p
      v-if="status"
      role="status"
      class="mt-2 text-xs"
      :class="status === 'uploaded' ? 'text-positive' : 'text-negative'"
    >
      {{ messages?.[status] || status }}
    </p>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import RvButton from './RvButton.vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvUploader' })
const props = withDefaults(
  defineProps<{
    accept?: string
    multiple?: boolean
    maxFileSize?: number
    label?: string
    dense?: boolean
    disable?: boolean
    uploadLabel?: string
    uploadFn?: (files: File[]) => Promise<void>
    messages?: Partial<Record<'rejected' | 'uploaded' | 'failed', string>>
  }>(),
  { label: 'Choose or drop files', uploadLabel: 'Upload' },
)
const files = defineModel<File[]>({ default: () => [] })

// Emits
const emit = defineEmits<{
  uploaded: [items: File[]]
  failed: [error: unknown]
  rejected: [items: File[]]
}>()

// Constants
// Stores
// Refs
const input = ref<HTMLInputElement>()
const drag = ref(false),
  busy = ref(false)
const status = ref<'rejected' | 'uploaded' | 'failed' | ''>('')

// Functions
//==============================================================================
// Helpers
function accepts(file: File) {
  if (props.maxFileSize !== undefined && file.size > props.maxFileSize) return false
  if (!props.accept) return true
  return props.accept.split(',').some((rule) => {
    const type = rule.trim().toLowerCase()
    if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type)
    return type.endsWith('/*') ? file.type.startsWith(type.slice(0, -1)) : file.type === type
  })
}

// Computed
// Methods
function add(list: FileList | null) {
  if (props.disable || busy.value || !list?.length) return
  const all = Array.from(list),
    valid = all.filter(accepts)
  const kept = props.multiple ? valid : valid.slice(0, 1)
  const rejected = all.filter((f) => !kept.includes(f))
  status.value = rejected.length ? 'rejected' : ''
  if (rejected.length) emit('rejected', rejected)
  if (kept.length) files.value = props.multiple ? [...files.value, ...kept] : kept
}
function remove(i: number) {
  files.value = files.value.filter((_, index) => i !== index)
  status.value = ''
}
function reset() {
  if (!busy.value) {
    files.value = []
    status.value = ''
  }
}
function pickFiles() {
  input.value?.click()
}
async function upload() {
  if (!props.uploadFn || !files.value.length || busy.value || props.disable) return
  busy.value = true
  status.value = ''
  const batch = [...files.value]
  try {
    await props.uploadFn(batch)
    status.value = 'uploaded'
    emit('uploaded', batch)
  } catch (error) {
    status.value = 'failed'
    emit('failed', error)
  } finally {
    busy.value = false
  }
}
defineExpose({ pickFiles, reset, upload })

// Event Handlers
function pick() {
  if (input.value) {
    add(input.value.files)
    input.value.value = ''
  }
}
function drop(e: DragEvent) {
  drag.value = false
  add(e.dataTransfer?.files ?? null)
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
