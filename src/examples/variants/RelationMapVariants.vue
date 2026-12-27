<template>
  <RvRelationMap
    :focus="nodes[index]"
    :incoming="nodes.filter((n) => n.to.includes(index))"
    :outgoing="nodes.filter((_, i) => nodes[index]?.to.includes(i))"
    @select="index = Number($event.id)"
  />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { RvRelationMap } from '@/lib/reflection.visual.web'
const nodes = [
  { id: '0', label: 'Source A', caption: 'CSV', to: [2] },
  { id: '1', label: 'Source B', caption: 'JSON', to: [2] },
  { id: '2', label: 'Transform', caption: 'SQL', to: [3, 4] },
  { id: '3', label: 'Export', caption: 'PDF', to: [] },
  { id: '4', label: 'Report', caption: 'HTML', to: [] },
]
const index = ref(2)
</script>
