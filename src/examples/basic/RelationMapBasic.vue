<template>
  <RvRelationMap
    dense
    :focus="nodes[current]"
    :incoming="nodes.slice(0, current)"
    :outgoing="nodes.slice(current + 1)"
    @select="current = Number($event.id)"
  />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { RvRelationMap } from '@/lib/reflection.visual.web'
const nodes = ['A', 'B', 'C'].map((label, id) => ({ label, id: String(id) }))
const current = ref(1)
</script>
