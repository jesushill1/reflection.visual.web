<template>
  <div class="flex flex-wrap gap-4">
    <RvSwitch dense v-model="icons" label="Icons" /><RvSwitch
      dense
      v-model="lines"
      label="Connect lines"
    /><RvSwitch dense v-model="check" label="Checkbox" /><RvSwitch
      dense
      v-model="dense"
      label="Dense"
    />
  </div>
  <RvTree
    class="my-3 rounded-lg border border-ink-200 bg-white p-3"
    v-model:expanded="expanded"
    v-model:selected="selected"
    v-model:ticked="ticked"
    :nodes="nodes"
    :dense="dense"
    :no-connectors="!lines"
    :tick-strategy="check ? 'leaf' : 'none'"
  />
  <output class="text-sm"
    >Selected · {{ selected }}<br />Checked · {{ ticked.join(', ') || '—' }}</output
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref, computed } from 'vue'
import { RvSwitch, RvTree } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const lines = ref(true),
  icons = ref(true),
  check = ref(true),
  dense = ref(false)
const expanded = ref(['root', 'ui']),
  selected = ref('Button'),
  ticked = ref(['Button'])
const nodes = computed(() => [
  {
    id: 'root',
    label: 'src',
    icon: icons.value ? 'folder2-open' : undefined,
    children: [
      {
        id: 'ui',
        label: 'components',
        icon: icons.value ? 'folder' : undefined,
        children: ['Button', 'Table', 'Tree'].map((id) => ({
          id,
          label: id + '.vue',
          icon: icons.value ? 'file-code' : undefined,
        })),
      },
      { id: 'index', label: 'index.ts', icon: icons.value ? 'filetype-tsx' : undefined },
    ],
  },
])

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
