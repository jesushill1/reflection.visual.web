<template>
  <div class="flex flex-wrap items-center gap-3">
    <RvButton dense variant="outline" label="First" @click="pagination?.set(1)" /><RvPagination
      ref="pagination"
      v-model="page"
      dense
      :max="20"
      :max-pages="5"
    /><RvButton dense label="+5" @click="pagination?.setBy(5)" /><output>{{ page }} / 20</output>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvButton, RvPagination } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const page = ref(6)
const pagination = ref<InstanceType<typeof RvPagination>>()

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
