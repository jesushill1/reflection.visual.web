<template>
  <RvSelect
    dense
    aria-label="Locale"
    v-model="language"
    :options="[
      { label: '简体中文', value: 'zh' },
      { label: 'English', value: 'en' },
      { label: '日本語', value: 'ja', disable: true },
    ]"
  /><output class="mt-2 block font-mono text-sm">{{ language }}</output>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvSelect } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const language = ref('zh')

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
