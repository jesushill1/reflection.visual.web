<template>
  <RvList bordered separator
    ><RvListItem
      ><template #avatar><RvAvatar>RV</RvAvatar></template
      >Reflection<template #caption><span class="text-positive">Online</span></template
      ><template #side><RvSwitch v-model="active" aria-label="Active" /></template></RvListItem
    ><RvListItem dense label="Notifications" icon="bell" :caption="active ? 'Enabled' : 'Muted'"
      ><template #side><RvBadge rounded color="info">12</RvBadge></template></RvListItem
    ></RvList
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { RvList, RvListItem, RvAvatar, RvSwitch, RvBadge } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
// Refs
const active = ref(true)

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
