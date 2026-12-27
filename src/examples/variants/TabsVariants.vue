<template>
  <RvSwitch v-model="compact" label="Dense" /><RvTabs
    v-model="current"
    :dense="compact"
    :items="[
      { label: 'Design', value: 'A' },
      { label: 'Code', value: 'B' },
      { label: 'Test', value: 'C', disabled: true },
    ]"
    variant="segmented"
    ><template #default="{ item }"
      ><RvIcon :name="item.value === 'A' ? 'palette' : 'code-slash'" /> {{ item.label }}</template
    ></RvTabs
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSwitch, RvTabs, RvIcon } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const current = ref('A'),
  compact = ref(true)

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
