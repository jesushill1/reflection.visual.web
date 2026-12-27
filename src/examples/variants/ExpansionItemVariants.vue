<template>
  <RvExpansionItem
    v-for="item in ['Layout', 'Spacing', 'Typography']"
    :key="item"
    class="mb-2"
    dense
    :model-value="current === item"
    @update:model-value="current = $event ? item : ''"
    ><template #header><RvIcon name="sliders" />{{ item }}</template
    >Settings · {{ item }}</RvExpansionItem
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvExpansionItem, RvIcon } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const current = ref('Layout')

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
