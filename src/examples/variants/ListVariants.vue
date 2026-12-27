<template>
  <div class="mb-3 flex gap-4">
    <RvSwitch v-model="dense" label="Dense" /><RvSwitch v-model="divider" label="Separator" />
  </div>
  <RvList :dense="dense" :separator="divider" bordered
    ><RvListItem
      v-for="(name, i) in people"
      :key="name"
      :label="name"
      :caption="i ? 'Member' : 'Owner'"
      :active="selected === name"
      clickable
      @click="selected = name"
      ><template #avatar
        ><RvAvatar :size="dense ? 'sm' : 'md'">{{ name[0] }}</RvAvatar></template
      ><template #side
        ><RvBadge v-if="selected === name" rounded>Active</RvBadge
        ><RvIcon v-else name="chevron-right" /></template></RvListItem
  ></RvList>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import {
  RvSwitch,
  RvList,
  RvListItem,
  RvAvatar,
  RvBadge,
  RvIcon,
} from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const dense = ref(false),
  divider = ref(true),
  selected = ref('Alex')
const people = ['Alex', 'Sam', 'Taylor']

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
