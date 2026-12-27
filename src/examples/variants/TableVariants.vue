<template>
  <div class="mb-3 flex gap-6">
    <RvSwitch v-model="dense" label="Dense" /><RvSwitch v-model="striped" label="Striped" />
  </div>
  <RvTable
    :dense="dense"
    :striped="striped"
    :columns="[
      { name: 'name', label: 'Name', sortable: true },
      { name: 'count', label: 'Count', sortable: true },
      { name: 'status', label: 'Status' },
    ]"
    :rows="rows"
    ><template #body-cell="{ value, col }"
      ><RvBadge v-if="col.name === 'status'" :color="value === 'Ready' ? 'positive' : 'warning'">{{
        value
      }}</RvBadge
      ><template v-else>{{ value }}</template></template
    ></RvTable
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvTable, RvBadge } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const dense = ref(true),
  striped = ref(true)
const rows = ['Button', 'Editor', 'Upload', 'List', 'Table'].map((name, i) => ({
  name,
  id: i,
  count: i * 3 + 1,
  status: i % 2 ? 'Draft' : 'Ready',
}))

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
